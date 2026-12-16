// Shared helpers for the WordPress.com blog feed.
export const WP_SITE = "shahedalfahad19-xvmtl.wordpress.com";
export const WP_API = `https://public-api.wordpress.com/wp/v2/sites/${WP_SITE}`;

export type WPTerm = { id: number; name: string; slug: string; taxonomy: string };

export type WPPost = {
  id: number;
  slug: string;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content?: { rendered: string };
  date: string;
  featured_media: number;
  jetpack_featured_media_url?: string;
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url: string; alt_text: string }>;
    "wp:term"?: WPTerm[][];
  };
};

export function postImage(post: WPPost): { url: string | null; alt: string } {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  return {
    url: media?.source_url || post.jetpack_featured_media_url || null,
    alt: media?.alt_text || stripHtml(post.title.rendered),
  };
}

// WordPress.com resizes images on request.
export function sizedImage(url: string, width: number): string {
  return /wordpress\.com\//.test(url) && !url.includes("?") ? `${url}?w=${width}` : url;
}

export function stripHtml(html: string): string {
  if (typeof document === "undefined") return html.replace(/<[^>]*>/g, "");
  const el = document.createElement("div");
  el.innerHTML = html;
  return (el.textContent || "").trim();
}

export function postCategory(post: WPPost): string | null {
  const cats = post._embedded?.["wp:term"]?.find((group) => group.some((t) => t.taxonomy === "category"));
  const first = cats?.find((t) => t.slug !== "uncategorized");
  return first ? stripHtml(first.name) : null;
}

export function readingMinutes(post: WPPost): number | null {
  const html = post.content?.rendered;
  if (!html) return null;
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

// The build writes each blog page's posts into the HTML (see scripts/prerender.mjs),
// so the page shows the article without calling the WordPress API first.
// Search engines may not be allowed to call that API, so this is what they read.
export function embeddedPosts(id: "pgx-wp-post" | "pgx-wp-list"): WPPost[] {
  if (typeof document === "undefined") return [];
  try {
    const raw = document.getElementById(id)?.textContent;
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
