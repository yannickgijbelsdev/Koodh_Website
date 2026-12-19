import "server-only";
import sanitizeHtml from "sanitize-html";

/**
 * Article bodies come from the Clara CMS as HTML. They are cleaned on the
 * server before rendering: no scripts, event handlers, styles or unknown
 * embeds can reach the visitor, even if a CMS account is ever misused.
 */
const EMBED_HOSTS = ["www.youtube-nocookie.com", "www.youtube.com", "player.vimeo.com"];

export function cleanArticleHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      "p", "br", "hr", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s", "sup", "sub",
      "ul", "ol", "li", "blockquote", "a", "img", "figure", "figcaption", "audio", "source",
      "iframe", "table", "thead", "tbody", "tr", "th", "td", "code", "pre", "span",
    ],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      audio: ["src", "controls", "preload"],
      source: ["src", "type"],
      iframe: ["data-src", "title", "allow", "allowfullscreen", "width", "height", "loading"],
      p: ["class"],
      span: ["class"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
    },
    allowedClasses: { p: ["clara-image-credit"], span: ["clara-image-credit"] },
    allowedSchemes: ["https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["https", "data"] },
    allowedIframeHostnames: EMBED_HOSTS,
    allowProtocolRelative: false,
    exclusiveFilter: (frame) => frame.tag === "iframe" && !frame.attribs["data-src"],
    transformTags: {
      a: (tag, attribs) => {
        const external = /^https:\/\//i.test(attribs.href ?? "");
        return {
          tagName: "a",
          attribs: external
            ? { ...attribs, target: "_blank", rel: "noopener noreferrer" }
            : { href: attribs.href ?? "#", ...(attribs.title ? { title: attribs.title } : {}) },
        };
      },
      img: (tag, attribs) => ({ tagName: "img", attribs: { ...attribs, loading: "lazy" } }),
      // Videos only load after consent (see components/Consent.tsx): the address moves to data-src
      iframe: (tag, attribs) => {
        // A data-src written in the article itself is dropped: only a checked src becomes data-src
        const { src = "", "data-src": _ignored, ...rest } = attribs;
        let host = "";
        let https = false;
        try { const u = new URL(src); host = u.hostname; https = u.protocol === "https:"; } catch {}
        const ok = https && EMBED_HOSTS.includes(host);
        const safe = ok ? src.replace("://www.youtube.com/", "://www.youtube-nocookie.com/") : "";
        return { tagName: "iframe", attribs: { ...rest, ...(safe ? { "data-src": safe } : {}), loading: "lazy" } };
      },
    },
  });
}
