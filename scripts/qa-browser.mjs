// Browser QA harness: drives headless Chrome over the DevTools protocol against `vite preview`.
// Usage: node scripts/qa-browser.mjs   (start `npm run preview -- --port 4173` first)
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { mkdtemp } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const baseUrl = process.env.QA_BASE_URL ?? "http://localhost:4173";
const debugPort = Number(process.env.QA_CDP_PORT ?? 9333);
const shotDir = path.join(root, ".qa");
const profileDir = path.join(root, ".qa", `chrome-profile-${process.pid}`);

const routes = JSON.parse(readFileSync(path.join(root, "src/data/routes.json"), "utf8"));
const routePaths = new Set(routes.map((route) => route.path));

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  const found = candidates.find((candidate) => existsSync(candidate));
  if (!found) throw new Error("Chrome/Edge executable not found. Set CHROME_PATH.");
  return found;
}

const chrome = spawn(
  findChrome(),
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--disable-background-networking",
    "--disable-component-update",
    "--disable-sync",
    "--metrics-recording-only",
    "--mute-audio",
    "--disable-web-security",
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${profileDir}`,
    "--window-size=1440,900",
    "about:blank",
  ],
  { stdio: "ignore" },
);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getDebuggerUrl() {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      const response = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
      const targets = await response.json();
      const page = targets.find((target) => target.type === "page");
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {
      // Wait for Chrome to open the debugging port.
    }
    await sleep(250);
  }
  throw new Error("Could not connect to Chrome DevTools");
}

class Cdp {
  constructor(ws) {
    this.ws = ws;
    this.nextId = 1;
    this.pending = new Map();
    this.handlers = new Map();
    ws.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (message.id) {
        const entry = this.pending.get(message.id);
        if (!entry) return;
        this.pending.delete(message.id);
        if (message.error) entry.reject(new Error(`${message.error.message} (${entry.method})`));
        else entry.resolve(message.result ?? {});
      } else if (message.method) {
        for (const handler of this.handlers.get(message.method) ?? []) {
          handler(message.params ?? {});
        }
      }
    });
  }

  on(method, handler) {
    if (!this.handlers.has(method)) this.handlers.set(method, []);
    this.handlers.get(method).push(handler);
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject, method });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
}

const failures = [];
const notes = [];
function check(condition, message) {
  if (!condition) failures.push(message);
  return Boolean(condition);
}

let cdp;
const pageErrors = [];
let formMode = "success";
const formRequests = [];

async function evaluate(expression) {
  const result = await cdp.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
    userGesture: true,
  });
  if (result.exceptionDetails) {
    throw new Error(
      `Page evaluation failed: ${result.exceptionDetails.exception?.description ?? result.exceptionDetails.text}\n${expression.slice(0, 200)}`,
    );
  }
  return result.result.value;
}

async function waitFor(expression, { timeout = 8000, label = expression.slice(0, 80), interval = 100 } = {}) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    try {
      if (await evaluate(`Boolean(${expression})`)) return true;
    } catch {
      // Page may be mid-navigation.
    }
    await sleep(interval);
  }
  throw new Error(`Timed out waiting for: ${label}`);
}

async function setViewport(width, height = 900) {
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 768,
  });
}

async function navigate(routePath, { waitForPath = true } = {}) {
  const url = `${baseUrl}${routePath}`;
  await cdp.send("Page.navigate", { url });
  await waitFor(`document.readyState === 'complete'`, { label: `load ${routePath}` });
  if (waitForPath) {
    await waitFor(`location.pathname === ${JSON.stringify(routePath)}`, {
      label: `pathname ${routePath}`,
    });
  }
  await waitFor(`document.querySelector('main#main-content h1') !== null`, {
    label: `main h1 on ${routePath}`,
  });
  await sleep(350);
  // Scroll through the page so lazy-loaded images are fetched, wait for them, then return to the top.
  await evaluate(`(async () => {
    const step = Math.max(500, window.innerHeight * 0.85);
    const height = document.documentElement.scrollHeight;
    for (let y = 0; y <= height; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    await Promise.all([...document.images].map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise((resolve) => {
        img.addEventListener('load', resolve, { once: true });
        img.addEventListener('error', resolve, { once: true });
        setTimeout(resolve, 2000);
      });
    }));
    return true;
  })()`);
  await sleep(150);
}

async function screenshot(name, { fullPage = false } = {}) {
  mkdirSync(shotDir, { recursive: true });
  let clip;
  if (fullPage) {
    const metrics = await cdp.send("Page.getLayoutMetrics");
    const size = metrics.cssContentSize;
    clip = { x: 0, y: 0, width: size.width, height: Math.min(size.height, 6000), scale: 1 };
  }
  const result = await cdp.send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: fullPage,
    ...(clip ? { clip } : {}),
  });
  const file = path.join(shotDir, `${name}.png`);
  writeFileSync(file, Buffer.from(result.data, "base64"));
  return file;
}

async function screenshotElement(name, selector, offset = 80) {
  const found = await evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) return false;
    const y = el.getBoundingClientRect().top + window.scrollY - ${offset};
    window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
    return true;
  })()`);
  if (!found) {
    failures.push(`Screenshot selector not found: ${selector} (${name})`);
    return;
  }
  await sleep(300);
  await screenshot(name);
  await evaluate(`window.scrollTo({ top: 0, behavior: 'instant' }); true`);
}

const pageAuditScript = `(() => {
  const title = document.title;
  const description = document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
  const robots = document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '';
  const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '';
  const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content') ?? '';
  const ogUrl = document.querySelector('meta[property="og:url"]')?.getAttribute('content') ?? '';
  const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content') ?? '';
  const twitterCard = document.querySelector('meta[name="twitter:card"]')?.getAttribute('content') ?? '';
  const jsonLd = [...document.querySelectorAll('script[type="application/ld+json"]')].map((script) => {
    try { return JSON.parse(script.textContent); } catch (error) { return { error: String(error) }; }
  });
  const ldTypes = jsonLd.flatMap((item) => (item['@graph'] ?? [item]).map((node) => node['@type']));
  const h1s = [...document.querySelectorAll('h1')].map((el) => el.textContent.replace(/\\s+/g, ' ').trim());
  const h2s = [...document.querySelectorAll('h2')].map((el) => el.textContent.replace(/\\s+/g, ' ').trim());
  const images = [...document.images].map((img) => ({
    src: img.currentSrc || img.src, alt: img.getAttribute('alt'), ok: img.complete && img.naturalWidth > 0,
  }));
  const links = [...document.querySelectorAll('a[href]')].map((a) => ({
    href: a.getAttribute('href'), text: (a.textContent || '').replace(/\\s+/g, ' ').trim(), aria: a.getAttribute('aria-label'),
  }));
  const buttons = [...document.querySelectorAll('button')].map((b) => ({
    text: (b.textContent || '').replace(/\\s+/g, ' ').trim(), aria: b.getAttribute('aria-label'), type: b.getAttribute('type'),
    controls: b.getAttribute('aria-controls'), expanded: b.getAttribute('aria-expanded'), disabled: b.disabled,
  }));
  const unlabeledFields = [...document.querySelectorAll('input:not([type=hidden]), select, textarea')].filter((field) => {
    if (field.closest('[aria-hidden="true"]')) return false;
    const id = field.getAttribute('id');
    return !(id && document.querySelector('label[for="' + CSS.escape(id) + '"]')) && !field.getAttribute('aria-label') && !field.getAttribute('aria-labelledby');
  }).map((field) => field.getAttribute('name') || field.getAttribute('id'));
  return {
    title, description, robots, canonical, ogTitle, ogUrl, ogImage, twitterCard, ldTypes, h1s, h2s,
    images, links, buttons, unlabeledFields,
    hasMain: Boolean(document.querySelector('main#main-content')),
    hasHeader: Boolean(document.querySelector('header')),
    hasFooter: Boolean(document.querySelector('footer')),
    hasSkipLink: Boolean(document.querySelector('a.skip-link')),
    lang: document.documentElement.getAttribute('lang'),
    scrollY: window.scrollY,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    bodyTextLength: document.body.innerText.length,
    primaryNavDisplay: document.querySelector('nav[aria-label="Primary"]') ? getComputedStyle(document.querySelector('nav[aria-label="Primary"]')).display : 'missing',
  };
})()`;

async function auditRoute(route) {
  await setViewport(1440, 900);
  await navigate(route.path);
  const audit = await evaluate(pageAuditScript);
  const label = route.path;
  check(audit.title === route.title, `${label}: title "${audit.title}"`);
  check(audit.description === route.description, `${label}: description mismatch`);
  check(audit.canonical === `https://synergionix.com${route.path}`, `${label}: canonical "${audit.canonical}"`);
  check(audit.ogTitle === route.title, `${label}: og:title mismatch`);
  check(audit.ogUrl === audit.canonical, `${label}: og:url mismatch`);
  check(audit.robots === "index, follow", `${label}: robots "${audit.robots}"`);
  check(audit.ogImage === "https://synergionix.com/og-image.png", `${label}: og:image "${audit.ogImage}"`);
  check(audit.twitterCard === "summary_large_image", `${label}: twitter card`);
  check(audit.h1s.length === 1, `${label}: expected exactly one h1, found ${audit.h1s.length}`);
  check(audit.h2s.length >= 2, `${label}: expected at least two h2s, found ${audit.h2s.length}`);
  check(audit.hasMain && audit.hasHeader && audit.hasFooter, `${label}: landmark missing`);
  check(audit.hasSkipLink, `${label}: skip link missing`);
  check(audit.lang === "en", `${label}: html lang`);
  check(audit.ldTypes.includes("Organization"), `${label}: Organization schema missing in JSON-LD`);
  check(audit.ldTypes.includes("WebSite"), `${label}: WebSite schema missing in JSON-LD`);
  check(!audit.ldTypes.includes(undefined), `${label}: JSON-LD node without @type`);
  check(!audit.ldTypes.includes("error"), `${label}: JSON-LD parse error`);
  check(audit.unlabeledFields.length === 0, `${label}: unlabeled form fields ${audit.unlabeledFields.join(", ")}`);
  check(audit.images.every((image) => image.ok), `${label}: broken images ${audit.images.filter((i) => !i.ok).map((i) => i.src).join(", ")}`);
  check(audit.images.every((image) => image.alt !== null && image.alt !== undefined), `${label}: image missing alt attribute`);
  check(audit.buttons.every((b) => b.text || b.aria), `${label}: button without accessible name`);
  check(audit.links.every((l) => l.text || l.aria), `${label}: link without accessible name`);
  check(audit.scrollY === 0, `${label}: expected scroll reset to 0, got ${audit.scrollY}`);

  const hashOnly = audit.links.filter((link) => link.href.startsWith("#"));
  if (hashOnly.length) {
    const missingTargets = await evaluate(
      `(() => ${JSON.stringify(hashOnly.map((l) => l.href))}.filter((href) => !document.getElementById(href.slice(1))))()`,
    );
    check(missingTargets.length === 0, `${label}: hash links without targets ${missingTargets.join(", ")}`);
  }

  for (const link of audit.links) {
    const href = link.href;
    if (href.startsWith("#")) continue;
    if (href.startsWith("/")) {
      const pathname = href.split("#")[0];
      check(
        routePaths.has(pathname) || /^\/[\w./-]+\.(png|svg|ico|xml|txt|webmanifest)$/.test(pathname),
        `${label}: internal link to unknown route ${href}`,
      );
    } else if (!href.startsWith("mailto:") && !href.startsWith("tel:")) {
      check(false, `${label}: unexpected external link ${href}`);
    }
  }

  // Responsive overflow sweep
  for (const width of [360, 390, 768, 1024, 1280, 1440]) {
    await setViewport(width, 900);
    await sleep(120);
    const overflow = await evaluate(`(() => {
      const doc = document.documentElement;
      const offenders = [];
      if (doc.scrollWidth > window.innerWidth + 1) {
        for (const el of document.querySelectorAll('body *')) {
          const rect = el.getBoundingClientRect();
          if (rect.width > 0 && rect.right > window.innerWidth + 1.5 && rect.height > 0) {
            const style = getComputedStyle(el);
            if (style.position === 'fixed') continue;
            let clipped = false;
            for (let parent = el.parentElement; parent; parent = parent.parentElement) {
              const ps = getComputedStyle(parent);
              if (ps.overflowX === 'hidden' || ps.overflowX === 'clip' || ps.overflow === 'hidden') { clipped = true; break; }
            }
            if (!clipped) offenders.push(el.tagName + '.' + String(el.className).slice(0, 60) + ' right=' + Math.round(rect.right));
            if (offenders.length > 5) break;
          }
        }
      }
      return { scrollWidth: doc.scrollWidth, innerWidth: window.innerWidth, offenders };
    })()`);
    check(
      overflow.scrollWidth <= overflow.innerWidth + 1,
      `${label}: horizontal overflow at ${width}px (${overflow.scrollWidth} > ${overflow.innerWidth}) ${overflow.offenders.join(" | ")}`,
    );
    if (width >= 1024) {
      const navDisplay = await evaluate(
        `getComputedStyle(document.querySelector('nav[aria-label="Primary"]')).display`,
      );
      check(navDisplay !== "none", `${label}: desktop nav hidden at ${width}px`);
    } else {
      const buttonVisible = await evaluate(
        `(() => { const b = document.querySelector('button[aria-label="Open navigation menu"]'); return Boolean(b) && getComputedStyle(b).display !== 'none'; })()`,
      );
      check(buttonVisible, `${label}: mobile menu trigger hidden at ${width}px`);
    }
  }
  return audit;
}

async function configureInterception() {
  cdp.on("Fetch.requestPaused", async (params) => {
    const { requestId, request } = params;
    try {
      if (!request.url.includes("formspree.io")) {
        await cdp.send("Fetch.continueRequest", { requestId });
        return;
      }
      formRequests.push({ url: request.url, method: request.method, body: request.postData ?? "" });
      const ok = formMode === "success";
      const responseBody = ok
        ? JSON.stringify({ ok: true, next: "/thanks" })
        : JSON.stringify({ errors: [{ message: "Simulated Formspree outage for QA." }] });
      await cdp.send("Fetch.fulfillRequest", {
        requestId,
        responseCode: ok ? 200 : 500,
        responseHeaders: [
          { name: "Content-Type", value: "application/json" },
          { name: "Access-Control-Allow-Origin", value: "*" },
        ],
        body: Buffer.from(responseBody, "utf8").toString("base64"),
      });
    } catch (error) {
      failures.push(`Fetch interception error: ${error.message}`);
    }
  });
  await cdp.send("Fetch.enable", {
    patterns: [{ urlPattern: "*formspree.io*", requestStage: "Request" }],
  });
}

const fillFormScript = (values) => `(() => {
  const setValue = (name, value) => {
    const el = document.querySelector('[name="' + name + '"]');
    if (!el) throw new Error('Field missing: ' + name);
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : el instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
    setter.call(el, value);
    el.dispatchEvent(new Event(el instanceof HTMLSelectElement ? 'change' : 'input', { bubbles: true }));
  };
  const values = ${JSON.stringify(values)};
  for (const [name, value] of Object.entries(values)) setValue(name, value);
  return true;
})()`;

async function testContactForm() {
  await setViewport(1440, 1000);
  await navigate("/contact/");

  // Empty submit must be blocked by native validation.
  const blocked = await evaluate(`(() => {
    const form = document.querySelector('form');
    form.requestSubmit();
    return { invalid: form.querySelectorAll(':invalid').length, alert: Boolean(document.querySelector('[role="alert"]')) };
  })()`);
  check(blocked.invalid >= 3, `/contact/: expected required-field validation, found ${blocked.invalid} invalid fields`);
  check(!blocked.alert, "/contact/: empty submit should not hit the network");
  check(formRequests.length === 0, "/contact/: form network call happened on invalid submit");

  formMode = "success";
  await evaluate(
    fillFormScript({
      name: "QA Tester",
      email: "qa.tester@example.com",
      company: "Example Industries",
      phone: "+91 99999 00000",
      service: "SAP ECC to S/4HANA Migration",
      message: "We are planning an ECC to S/4HANA assessment next quarter.",
    }),
  );
  await evaluate(`document.querySelector('form').requestSubmit()`);
  await waitFor(`Boolean(document.querySelector('[role="status"]'))`, { label: "contact success state" });
  const success = await evaluate(
    `({ text: document.querySelector('[role="status"]').innerText, focused: document.activeElement?.getAttribute('role') })`,
  );
  check(success.text.includes("Message sent successfully."), "/contact/: success message missing");
  check(success.text.includes("within 24 hours"), "/contact/: success follow-up copy missing");
  check(success.focused === "status", "/contact/: success panel should receive focus");
  check(formRequests.length === 1, `/contact/: expected 1 network request, got ${formRequests.length}`);
  const contactRequest = formRequests[0];
  check(contactRequest.url === "https://formspree.io/f/xkgbaqlb", `/contact/: wrong endpoint ${contactRequest.url}`);
  const payload = JSON.parse(contactRequest.body);
  check(payload.name === "QA Tester" && payload.email === "qa.tester@example.com", "/contact/: payload identity fields wrong");
  check(payload.service === "SAP ECC to S/4HANA Migration", "/contact/: payload service wrong");
  check(payload._replyto === "qa.tester@example.com", "/contact/: _replyto wrong");
  check(payload._subject === "New inquiry from QA Tester - SAP ECC to S/4HANA Migration", `/contact/: _subject "${payload._subject}"`);
  check(payload._gotcha === "" && !("preferredDate" in payload), "/contact/: unexpected extra fields in payload");

  // Error path: reopen form, switch mock to 500.
  await evaluate(`document.querySelector('[role="status"] button').click()`);
  await waitFor(`Boolean(document.querySelector('form'))`, { label: "contact form returns" });
  formMode = "error";
  await evaluate(fillFormScript({ name: "QA Tester", email: "qa.tester@example.com", service: "General Inquiry", message: "Retry path check." }));
  await evaluate(`document.querySelector('form').requestSubmit()`);
  await waitFor(`Boolean(document.querySelector('[role="alert"]'))`, { label: "contact error state" });
  const errorState = await evaluate(
    `({ text: document.querySelector('[role="alert"]').innerText, focused: document.activeElement?.getAttribute('role'), link: document.querySelector('[role="alert"] a')?.getAttribute('href') })`,
  );
  check(errorState.text.includes("Simulated Formspree outage for QA."), "/contact/: error detail missing");
  check(errorState.link === "mailto:info@synergionix.com", "/contact/: error fallback email link missing");
  check(errorState.focused === "alert", "/contact/: error alert should receive focus");
  formMode = "success";
  return formRequests.length;
}

async function testConsultationForm() {
  formRequests.length = 0;
  await setViewport(1440, 1000);
  await navigate("/consultation/");
  const bodyText = await evaluate(`document.querySelector('main').innerText`);
  check(bodyText.includes("No-obligation assessment"), "/consultation/: benefits list missing");
  check(bodyText.includes("Senior consultants with 30+ years of experience"), "/consultation/: who you'll meet copy missing");
  check(bodyText.includes("Monday – Friday: 9:00 AM – 6:00 PM"), "/consultation/: hours missing");
  check(bodyText.includes("Online Meeting"), "/consultation/: format missing");

  formMode = "success";
  await evaluate(
    fillFormScript({
      name: "QA Consultant Booking",
      email: "booking@example.com",
      company: "Example Industries",
      service: "Google Cloud Migration",
      preferredDate: "2027-01-15",
      preferredTime: "2:00 PM",
      message: "Assess our AWS and on-prem estate for Google Cloud.",
    }),
  );
  await evaluate(`document.querySelector('form').requestSubmit()`);
  await waitFor(`Boolean(document.querySelector('[role="status"]'))`, { label: "consultation success state" });
  const successText = await evaluate(`document.querySelector('[role="status"]').innerText`);
  check(successText.includes("Consultation request received."), "/consultation/: success message missing");
  check(formRequests.length === 1, `/consultation/: expected 1 request, got ${formRequests.length}`);
  const request = formRequests[0];
  check(request.url === "https://formspree.io/f/xvgrnvpa", `/consultation/: wrong endpoint ${request.url}`);
  const payload = JSON.parse(request.body);
  check(payload.preferredDate === "2027-01-15" && payload.preferredTime === "2:00 PM", "/consultation/: date/time fields missing");
  check(payload._subject === "Consultation request from QA Consultant Booking - Google Cloud Migration", `/consultation/: _subject "${payload._subject}"`);
  check(payload.message.includes("Google Cloud"), "/consultation/: message missing");
}

async function testNavigation() {
  // Desktop mega menu
  await setViewport(1440, 900);
  await navigate("/");
  // Scroll down then use SPA navigation; ScrollManager should reset to top.
  await evaluate(`window.scrollTo({ top: 1800, behavior: 'instant' }); true`);
  await sleep(150);
  check((await evaluate(`window.scrollY`)) > 0, "scroll setup failed");

  await evaluate(`document.querySelector('button[aria-controls="services-mega-menu"]').click()`);
  await waitFor(`Boolean(document.querySelector('#services-mega-menu'))`, { label: "mega menu open" });
  const expanded = await evaluate(`document.querySelector('button[aria-controls="services-mega-menu"]').getAttribute('aria-expanded')`);
  check(expanded === "true", "mega menu trigger aria-expanded should be true");
  const megaInfo = await evaluate(`(() => {
    const menu = document.querySelector('#services-mega-menu');
    return { links: menu.querySelectorAll('a').length, text: menu.innerText, visible: menu.getBoundingClientRect().height > 200 };
  })()`);
  check(megaInfo.links >= 7, `mega menu links: ${megaInfo.links}`);
  check(megaInfo.visible, "mega menu should be visible");
  check(megaInfo.text.includes("SAP ECC to S/4HANA") && megaInfo.text.includes("Google Cloud Migration") && megaInfo.text.includes("AIMS Compliance") && megaInfo.text.includes("ISMS Compliance"), "mega menu missing service entries");
  await screenshot("desktop-megamenu");

  // Escape closes and returns focus to trigger
  await cdp.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await waitFor(`!document.querySelector('#services-mega-menu')`, { label: "mega menu closes on Escape" });
  const focusReturned = await evaluate(`document.activeElement === document.querySelector('button[aria-controls="services-mega-menu"]')`);
  check(focusReturned, "Escape should return focus to the Services trigger");
  check(
    (await evaluate(`document.querySelector('button[aria-controls="services-mega-menu"]').getAttribute('aria-expanded')`)) === "false",
    "mega menu aria-expanded should be false after Escape",
  );

  // Navigate through the mega menu (SPA) and confirm scroll reset + metadata update.
  await evaluate(`document.querySelector('button[aria-controls="services-mega-menu"]').click()`);
  await waitFor(`Boolean(document.querySelector('#services-mega-menu'))`, { label: "mega menu reopen" });
  await evaluate(`document.querySelector('#services-mega-menu a[href="/services/google-cloud-migration/"]').click()`);
  await waitFor(`location.pathname === '/services/google-cloud-migration/' && document.querySelector('h1')?.textContent.includes('Google Cloud Migration')`, { label: "SPA navigation to GCP service" });
  await sleep(300);
  const spa = await evaluate(`({ path: location.pathname, title: document.title, scrollY: window.scrollY, canonical: document.querySelector('link[rel="canonical"]')?.href, ld: [...document.querySelectorAll('#page-jsonld')].length, headings: [...document.querySelectorAll('h1')].map(h => h.textContent.replace(/\\s+/g, ' ').trim()) })`);
  check(spa.path === "/services/google-cloud-migration/", "SPA path mismatch");
  check(spa.title === "Google Cloud Migration Services | Synergionix", `SPA title mismatch: ${spa.title}`);
  check(spa.canonical === "https://synergionix.com/services/google-cloud-migration/", `SPA canonical mismatch: ${spa.canonical}`);
  check(spa.scrollY === 0, `SPA navigation should reset scroll, got ${spa.scrollY}`);
  check(spa.ld === 1, `expected one dynamic JSON-LD block, got ${spa.ld}`);
  check(spa.headings.length === 1 && spa.headings[0] === "Google Cloud Migration", `SPA h1 mismatch: ${spa.headings.join(" / ")}`);
  const spaTypes = await evaluate(`JSON.parse(document.querySelector('#page-jsonld').textContent)['@graph'].map(n => n['@type']).sort().join(',')`);
  check(spaTypes.includes("Service") && spaTypes.includes("FAQPage") && spaTypes.includes("BreadcrumbList") && spaTypes.includes("WebPage"), `SPA JSON-LD types: ${spaTypes}`);

  // Back/forward through history
  await cdp.send("Page.navigate", { url: "about:blank" });
  await sleep(200);
  await navigate("/");
  await evaluate(`document.querySelector('a[href="/contact/"]').click()`);
  await waitFor(`location.pathname === '/contact/' && document.querySelector('h1')?.textContent.includes("Co-Build")`, { label: "nav to contact" });
  await evaluate(`history.back()`);
  await waitFor(`location.pathname === '/' && document.querySelector('h1')?.textContent.includes("Build with AI")`, { label: "history back home" });
  check(true, "history back navigation");

  // Mobile menu
  await setViewport(390, 844);
  await navigate("/");
  await evaluate(`document.querySelector('button[aria-label="Open navigation menu"]').click()`);
  await waitFor(`Boolean(document.querySelector('[role="dialog"]'))`, { label: "mobile menu open" });
  await sleep(350);
  const mobileMenu = await evaluate(`(() => {
    const dialog = document.querySelector('[role="dialog"]');
    return { text: dialog.innerText, links: dialog.querySelectorAll('a').length, labelledBy: dialog.getAttribute('aria-labelledby') };
  })()`);
  check(mobileMenu.links >= 8, `mobile menu links: ${mobileMenu.links}`);
  check(mobileMenu.text.includes("SAP ECC to S/4HANA") && mobileMenu.text.includes("Google Cloud Migration") && mobileMenu.text.includes("Consultation"), "mobile nav content missing");
  await screenshot("mobile-menu");
  await cdp.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await waitFor(`!document.querySelector('[role="dialog"]')`, { label: "mobile menu closes" });

  // Mobile accordion: Services is expanded by default; ensure SAP link visible and navigate.
  await evaluate(`document.querySelector('button[aria-label="Open navigation menu"]').click()`);
  await waitFor(`Boolean(document.querySelector('[role="dialog"]'))`, { label: "mobile menu reopen" });
  await sleep(350);
  const sapLinkVisible = await evaluate(`(() => { const link = [...document.querySelectorAll('[role="dialog"] a')].find((a) => a.getAttribute('href') === '/services/sap-s4hana-migration/'); return Boolean(link) && link.getBoundingClientRect().height > 0; })()`);
  if (!sapLinkVisible) {
    await evaluate(`(() => { const trigger = [...document.querySelectorAll('[role="dialog"] button')].find((b) => b.textContent.trim() === 'Services'); trigger.click(); })()`);
  }
  await waitFor(`[...document.querySelectorAll('[role="dialog"] a')].some((a) => a.getAttribute('href') === '/services/sap-s4hana-migration/') && [...document.querySelectorAll('[role="dialog"] a')].find((a) => a.getAttribute('href') === '/services/sap-s4hana-migration/').getBoundingClientRect().height > 0`, { label: "mobile services accordion" });
  await evaluate(`[...document.querySelectorAll('[role="dialog"] a')].find((a) => a.getAttribute('href') === '/services/sap-s4hana-migration/').click()`);
  await waitFor(`location.pathname === '/services/sap-s4hana-migration/' && document.querySelector('h1')?.textContent.includes('SAP ECC to S/4HANA')`, { label: "mobile nav to SAP service" });
  await waitFor(`!document.querySelector('[role="dialog"]')`, { label: "mobile menu closes after navigation" });
  check(true, "mobile navigation");
}

async function captureScreenshots() {
  await setViewport(1440, 900);
  for (const [name, route] of [
    ["desktop-home", "/"],
    ["desktop-sap", "/services/sap-s4hana-migration/"],
    ["desktop-case-study", "/case-studies/global-financial-aims/"],
    ["desktop-contact", "/contact/"],
    ["desktop-services", "/services/"],
    ["desktop-about", "/about/"],
    ["desktop-case-studies", "/case-studies/"],
    ["desktop-legal", "/privacy/"],
  ]) {
    await navigate(route);
    await screenshot(name);
  }
  await navigate("/not-a-real-page/");
  await screenshot("desktop-404");

  // Additional section captures for visual review
  await navigate("/");
  await screenshotElement("desktop-home-marquee", '[aria-labelledby="clients-heading"]', 80);
  await screenshotElement("desktop-home-capabilities", "#capabilities", 80);
  await screenshotElement("desktop-home-cases", "#selected-work", 80);
  await screenshotElement("desktop-home-leadership", "#leadership", 80);
  await screenshotElement("desktop-home-footer", "footer", 0);
  await navigate("/about/");
  await screenshotElement("desktop-about-team", "#team", 80);
  await navigate("/services/");
  await screenshotElement("desktop-services-list", "#ai-solutions", 100);
  await navigate("/case-studies/");
  await screenshotElement("desktop-case-study-card", "#global-financial-aims", 100);

  await setViewport(390, 844);
  for (const [name, route] of [
    ["mobile-home", "/"],
    ["mobile-sap", "/services/sap-s4hana-migration/"],
    ["mobile-contact", "/contact/"],
  ]) {
    await navigate(route);
    await screenshot(name);
  }
}

async function main() {
  const wsUrl = await getDebuggerUrl();
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });
  cdp = new Cdp(ws);

  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Network.enable");

  cdp.on("Runtime.exceptionThrown", (params) => {
    pageErrors.push(params.exceptionDetails?.exception?.description ?? params.exceptionDetails?.text ?? "Unknown exception");
  });
  cdp.on("Runtime.consoleAPICalled", (params) => {
    if (params.type === "error") {
      pageErrors.push(params.args.map((arg) => arg.value ?? arg.description ?? "").join(" "));
    }
  });

  // HTTP status checks for every static route file (Vite preview serves the pre-rendered files).
  for (const route of routes) {
    const response = await fetch(`${baseUrl}${route.path}`);
    check(response.status === 200, `HTTP ${response.status} for ${route.path}`);
    const html = await response.text();
    check(html.includes(`<title>${route.title.replace(/&/g, "&amp;")}</title>`), `Served HTML for ${route.path} has wrong title`);
  }
  const robotsResponse = await fetch(`${baseUrl}/robots.txt`);
  check(robotsResponse.status === 200 && (await robotsResponse.text()).includes("Sitemap: https://synergionix.com/sitemap.xml"), "robots.txt not served correctly");
  const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`);
  check(sitemapResponse.status === 200 && (await sitemapResponse.text()).includes("<loc>https://synergionix.com/services/sap-s4hana-migration/</loc>"), "sitemap.xml not served correctly");
  const manifestResponse = await fetch(`${baseUrl}/site.webmanifest`);
  check(manifestResponse.status === 200 && (await manifestResponse.json()).icons.length === 3, "manifest not served correctly");

  // Route audits
  for (const route of routes) {
    await auditRoute(route);
  }

  // 404 (SPA fallback)
  await setViewport(1440, 900);
  await navigate("/this-page-does-not-exist/", { waitForPath: true });
  const notFound = await evaluate(pageAuditScript);
  check(notFound.title === "Page not found | Synergionix Technologies", `404 title: ${notFound.title}`);
  check(notFound.robots.includes("noindex"), `404 robots: ${notFound.robots}`);
  check(notFound.h1s.some((heading) => heading.toLowerCase().includes("could not be found")), `404 h1: ${notFound.h1s.join(" / ")}`);
  check(notFound.links.some((link) => link.href === "/services/"), "404 should link to services");

  // Unknown service and case study fallbacks
  await navigate("/services/unknown-service/");
  check((await evaluate(`document.querySelector('main').innerText`)).includes("could not find that service"), "unknown service fallback missing");
  await navigate("/case-studies/unknown-case/");
  check((await evaluate(`document.querySelector('main').innerText`)).includes("could not find that case study"), "unknown case study fallback missing");

  await configureInterception();
  const contactRequests = await testContactForm();
  await testConsultationForm();
  await testNavigation();
  await captureScreenshots();

  check(contactRequests >= 2, "contact form should have exercised success and error paths");
  check(pageErrors.length === 0, `Console/runtime errors: ${pageErrors.join(" || ")}`);

  notes.push(`Formspree requests mocked: ${formRequests.length}`);
  notes.push(`Screenshots saved in ${shotDir}`);
}

let exitCode = 0;
try {
  await main();
  console.log(notes.join("\n"));
  if (failures.length) {
    exitCode = 1;
    console.error(`\nBrowser QA failed (${failures.length}):`);
    for (const failure of failures) console.error(` - ${failure}`);
  } else {
    console.log("Browser QA passed.");
  }
} catch (error) {
  exitCode = 1;
  console.error("Browser QA crashed:", error);
  if (pageErrors.length) console.error("Page errors:", pageErrors);
} finally {
  try {
    cdp?.ws.close();
  } catch {
    // ignore
  }
  chrome.kill();
  await sleep(300);
  try {
    rmSync(profileDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
  } catch {
    // Chrome may still be releasing files; not fatal.
  }
  process.exit(exitCode);
}
