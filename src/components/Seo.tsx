import { useEffect } from "react";
import { site } from "@/content/site";

type SeoProps = {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
  image?: string;
  noindex?: boolean;
  schema?: object | object[];
};

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function normalizePath(path: string) {
  if (path === "/" || path === "") return "/";
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

export default function Seo({
  title,
  description,
  path,
  type = "website",
  image = "/og-image.png",
  noindex = false,
  schema,
}: SeoProps) {
  useEffect(() => {
    const resolvedPath = normalizePath(path ?? window.location.pathname);
    const canonical = `${site.url}${resolvedPath === "/" ? "/" : resolvedPath}`;
    const imageUrl = image.startsWith("http") ? image : `${site.url}${image}`;

    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:type", type);
    setMeta("property", "og:image", imageUrl);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", imageUrl);
    setMeta("name", "twitter:url", canonical);

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;

    const existing = document.getElementById("page-jsonld");
    if (existing) existing.remove();

    if (schema) {
      const graph = Array.isArray(schema) ? schema : [schema];
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "page-jsonld";
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": graph,
      });
      document.head.appendChild(script);
    }

    return () => {
      const script = document.getElementById("page-jsonld");
      if (script) script.remove();
    };
  }, [title, description, path, type, image, noindex, schema]);

  return null;
}

type Crumb = { name: string; href?: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      ...(crumb.href ? { item: `${site.url}${normalizePath(crumb.href)}` } : {}),
    })),
  };
}

export function organizationRef() {
  return { "@id": `${site.url}/#organization` };
}

export function webPageSchema(name: string, description: string, path: string) {
  const url = `${site.url}${normalizePath(path)}`;
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": `${site.url}/#website` },
    about: organizationRef(),
    inLanguage: "en",
  };
}
