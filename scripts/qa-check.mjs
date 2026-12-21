// Static SEO / route checks against the production build in dist/.
// Usage: node scripts/qa-check.mjs
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const site = "https://synergionix.com";
const routes = JSON.parse(readFileSync(path.join(root, "src/data/routes.json"), "utf8"));

const failures = [];
const check = (condition, message) => {
  if (!condition) failures.push(message);
};

const decode = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;/g, "'");

for (const route of routes) {
  const file = path.join(dist, route.path === "/" ? "index.html" : `${route.path}index.html`);
  if (!existsSync(file)) {
    failures.push(`Missing route file: ${route.path}`);
    continue;
  }
  const html = readFileSync(file, "utf8");
  const title = decode((html.match(/<title>([^<]*)<\/title>/) ?? [])[1] ?? "");
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) ?? [])[1] ?? "";
  const robots = decode((html.match(/<meta name="robots" content="([^"]+)"/) ?? [])[1] ?? "");
  const description = decode((html.match(/<meta name="description" content="([^"]+)"/) ?? [])[1] ?? "");
  const ogUrl = (html.match(/<meta property="og:url" content="([^"]+)"/) ?? [])[1] ?? "";
  const ogTitle = decode((html.match(/<meta property="og:title" content="([^"]+)"/) ?? [])[1] ?? "");

  check(title === route.title, `Title mismatch on ${route.path}: "${title}"`);
  check(description === route.description, `Description mismatch on ${route.path}`);
  check(canonical === `${site}${route.path}`, `Canonical mismatch on ${route.path}: "${canonical}"`);
  check(ogUrl === canonical, `og:url mismatch on ${route.path}`);
  check(ogTitle === route.title, `og:title mismatch on ${route.path}`);
  check(robots === "index, follow", `robots mismatch on ${route.path}: "${robots}"`);
  check(html.includes("https://synergionix.com/og-image.png"), `Missing OG image on ${route.path}`);
  check(html.includes('"@type": "Organization"'), `Missing Organization schema on ${route.path}`);
  check(html.includes("application/ld+json"), `Missing JSON-LD on ${route.path}`);
}

// 404 page
const notFoundFile = path.join(dist, "404.html");
if (!existsSync(notFoundFile)) {
  failures.push("Missing dist/404.html");
} else {
  const html = readFileSync(notFoundFile, "utf8");
  check(html.includes('name="robots" content="noindex, follow"'), "404 robots should be noindex, follow");
  check(!html.includes('rel="canonical"'), "404 should not declare a canonical URL");
  check(html.includes("<title>Page not found | Synergionix Technologies</title>"), "404 title mismatch");
}

// sitemap
const sitemapFile = path.join(dist, "sitemap.xml");
if (!existsSync(sitemapFile)) {
  failures.push("Missing dist/sitemap.xml");
} else {
  const xml = readFileSync(sitemapFile, "utf8");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  check(locs.length === routes.length, `Sitemap loc count ${locs.length} != ${routes.length}`);
  for (const route of routes) {
    check(locs.includes(`${site}${route.path}`), `Sitemap missing ${route.path}`);
  }
  check(!xml.includes("#"), "Sitemap must not contain hash fragment URLs");
}

// robots
const robotsFile = path.join(dist, "robots.txt");
if (!existsSync(robotsFile)) {
  failures.push("Missing dist/robots.txt");
} else {
  const txt = readFileSync(robotsFile, "utf8");
  check(txt.includes(`Sitemap: ${site}/sitemap.xml`), "robots.txt sitemap reference missing");
  check(txt.includes("Allow: /"), "robots.txt should allow crawling");
}

// Public assets referenced from pages / schema / manifest
const requiredAssets = [
  "favicon.ico",
  "favicon.svg",
  "favicon-16x16.png",
  "favicon-32x32.png",
  "favicon-48x48.png",
  "favicon-96x96.png",
  "favicon-192x192.png",
  "favicon-512x512.png",
  "maskable-512x512.png",
  "apple-touch-icon.png",
  "logo-mark.png",
  "og-image.png",
  "site.webmanifest",
  "CNAME",
  ".nojekyll",
];
for (const asset of requiredAssets) {
  check(existsSync(path.join(dist, asset)), `Missing dist asset: ${asset}`);
}

// Manifest icon references
try {
  const manifest = JSON.parse(readFileSync(path.join(dist, "site.webmanifest"), "utf8"));
  for (const icon of manifest.icons ?? []) {
    check(existsSync(path.join(dist, icon.src.replace(/^\//, ""))), `Manifest icon missing: ${icon.src}`);
  }
} catch (error) {
  failures.push(`Invalid site.webmanifest: ${error.message}`);
}

if (failures.length > 0) {
  console.error(`QA check failed (${failures.length}):`);
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}

console.log(`QA check passed: ${routes.length} routes, 404.html, sitemap.xml, robots.txt, manifest and assets.`);
