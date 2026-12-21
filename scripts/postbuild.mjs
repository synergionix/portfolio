import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const site = "https://synergionix.com";
const buildDate = new Date().toISOString().slice(0, 10);

const routes = JSON.parse(await readFile(path.join(root, "src", "data", "routes.json"), "utf8"));
const template = await readFile(path.join(dist, "index.html"), "utf8");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeXml(value) {
  return escapeHtml(value).replace(/'/g, "&apos;");
}

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`postbuild: expected tag not found in dist/index.html: ${pattern}`);
  }
  return html.replace(pattern, () => replacement);
}

function applyMeta(html, { title, description, url, robots }) {
  let output = html;
  output = replaceTag(output, /<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
  output = replaceTag(
    output,
    /<meta\b[^>]*\bname="description"[^>]*>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  );
  output = replaceTag(
    output,
    /<meta\b[^>]*\bname="robots"[^>]*>/,
    `<meta name="robots" content="${escapeHtml(robots)}" />`,
  );
  output = replaceTag(
    output,
    /<link\b[^>]*\brel="canonical"[^>]*>/,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
  );

  const metas = [
    ["property", "og:title", title],
    ["property", "og:description", description],
    ["property", "og:url", url],
    ["name", "twitter:title", title],
    ["name", "twitter:description", description],
    ["name", "twitter:url", url],
  ];

  for (const [attribute, key, value] of metas) {
    const pattern = new RegExp(`<meta\\b[^>]*\\b${attribute}="${key}"[^>]*>`);
    output = replaceTag(
      output,
      pattern,
      `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`,
    );
  }

  return output;
}

function normalizePath(routePath) {
  if (routePath === "/") return "/";
  const withLeading = routePath.startsWith("/") ? routePath : `/${routePath}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

let written = 0;

for (const route of routes) {
  const routePath = normalizePath(route.path);
  const url = `${site}${routePath}`;
  const html = applyMeta(template, {
    title: route.title,
    description: route.description,
    url,
    robots: "index, follow",
  });

  const target = routePath === "/" ? path.join(dist, "index.html") : path.join(dist, routePath, "index.html");
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html, "utf8");
  written += 1;
}

// Static 404 for GitHub Pages. React renders the designed NotFound page client-side.
let notFoundHtml = applyMeta(template, {
  title: "Page not found | Synergionix Technologies",
  description:
    "The page you requested could not be found. Explore Synergionix services, case studies or contact the team.",
  url: `${site}/`,
  robots: "noindex, follow",
});
notFoundHtml = notFoundHtml.replace(/\s*<link\b[^>]*\brel="canonical"[^>]*>/, "");
await writeFile(path.join(dist, "404.html"), notFoundHtml, "utf8");

// sitemap.xml
const sitemapEntries = routes
  .map((route) => {
    const routePath = normalizePath(route.path);
    const priority = typeof route.priority === "number" ? route.priority.toFixed(1) : "0.5";
    return [
      "  <url>",
      `    <loc>${escapeXml(`${site}${routePath}`)}</loc>`,
      `    <lastmod>${route.lastmod ?? buildDate}</lastmod>`,
      `    <changefreq>${route.changefreq ?? "monthly"}</changefreq>`,
      `    <priority>${priority}</priority>`,
      "  </url>",
    ].join("\n");
  })
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`;
await writeFile(path.join(dist, "sitemap.xml"), sitemap, "utf8");

// robots.txt
const robots = `User-agent: *
Allow: /

Sitemap: ${site}/sitemap.xml
`;
await writeFile(path.join(dist, "robots.txt"), robots, "utf8");

// Ensure GitHub Pages serves the custom domain without Jekyll processing.
await writeFile(path.join(dist, ".nojekyll"), "", "utf8");

console.log(`postbuild: wrote ${written} route pages, 404.html, sitemap.xml and robots.txt`);
