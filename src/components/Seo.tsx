import { useEffect } from "react";

type SeoProps = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article" | "product";
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

const DEFAULT_IMAGE = "/calorieTracker.png";
const SITE_NAME = "Calorie Tracker";

function setMeta(selector: string, key: string, value: string) {
  let tag = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement("meta");
    if (selector.startsWith('meta[property="')) {
      tag.setAttribute("property", key);
    } else {
      tag.setAttribute("name", key);
    }
    document.head.appendChild(tag);
  }
  tag.setAttribute(selector.startsWith('meta[property="') ? "property" : "name", key);
  tag.setAttribute("content", value);
}

function setLink(selector: string, rel: string, href: string) {
  let tag = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", rel);
    document.head.appendChild(tag);
  }
  tag.setAttribute("rel", rel);
  tag.setAttribute("href", href);
}

export function Seo({ title, description, path, image = DEFAULT_IMAGE, type = "website", jsonLd }: SeoProps) {
  useEffect(() => {
    const url = `${window.location.origin}${path.startsWith("/") ? path : `/${path}`}`;
    const imageUrl = image.startsWith("http") ? image : `${window.location.origin}${image.startsWith("/") ? image : `/${image}`}`;
    document.title = title;

    setMeta('meta[name="description"]', "description", description);
    setMeta('meta[name="author"]', "author", SITE_NAME);
    setMeta('meta[property="og:title"]', "og:title", title);
    setMeta('meta[property="og:description"]', "og:description", description);
    setMeta('meta[property="og:type"]', "og:type", type);
    setMeta('meta[property="og:url"]', "og:url", url);
    setMeta('meta[property="og:image"]', "og:image", imageUrl);
    setMeta('meta[property="og:site_name"]', "og:site_name", SITE_NAME);
    setMeta('meta[name="twitter:card"]', "twitter:card", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "twitter:description", description);
    setMeta('meta[name="twitter:image"]', "twitter:image", imageUrl);
    setMeta('meta[name="twitter:site"]', "twitter:site", "@obn_james");

    setLink('link[rel="canonical"]', "canonical", url);

    const existing = document.head.querySelectorAll('script[data-seo-jsonld="true"]');
    existing.forEach((node) => node.remove());

    if (jsonLd) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.seoJsonld = "true";
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, path, image, type, jsonLd]);

  return null;
}
