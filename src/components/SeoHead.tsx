import { useEffect } from "react";

const DEFAULT_TITLE = "WenLice - IT Solutions & Development Services";
const DEFAULT_DESCRIPTION =
  "WenLice delivers end-to-end IT solutions — web development, iOS apps, DevOps, and more from Noida, India.";
const SITE_URL = typeof window !== "undefined" ? window.location.origin : "";

function setMeta(name: string, content: string, property = false) {
  const attr = property ? "property" : "name";
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

interface SeoHeadProps {
  title?: string;
  description?: string;
  ogImage?: string;
  path?: string;
}

export const SeoHead = ({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  ogImage = "/favicon.png",
  path = "",
}: SeoHeadProps) => {
  const canonical = path ? `${SITE_URL}${path}` : SITE_URL;
  const imageUrl = ogImage.startsWith("http") ? ogImage : `${SITE_URL}${ogImage.startsWith("/") ? ogImage : "/" + ogImage}`;

  useEffect(() => {
    document.title = title;
    setMeta("description", description);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:type", "website", true);
    setMeta("og:image", imageUrl, true);
    setMeta("og:url", canonical, true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", imageUrl);

    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonical);
  }, [title, description, imageUrl, canonical]);

  return null;
};
