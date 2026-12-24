import { BOOKING_URL } from "@/lib/booking";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Link2 } from "lucide-react";

import BlogCover from "@/components/BlogCover";
import Footer from "@/components/Footer";
import { useBlogTheme } from "@/hooks/useBlogTheme";
import "@/components/BlogContent.css";
import {
  WP_API,
  type WPPost,
  embeddedPosts,
  formatDate,
  postCategory,
  readingMinutes,
  stripHtml,
} from "@/lib/blog";
import TAKEAWAYS from "@/lib/blogTakeaways.json";

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const BUBBLE_SVG =
  '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 6h20a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H15l-7 6v-6a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" fill="#2B4EFF"/><rect x="9" y="14" width="16" height="3" rx="1.5" fill="#fff"/><rect x="9" y="20" width="10" height="3" rx="1.5" fill="#fff"/><circle cx="33" cy="7" r="5.5" fill="#FF5A3C"/></svg>';

// The "Key takeaways" pictures inside older posts were drawn with the old green
// logo. For posts we know, swap the picture for the same three points as real
// text in the brand style (readable, searchable and always on brand).
function takeawaysBox(points: string[]): string {
  const items = points.map((point, i) => `<li><span class="pgx-takeaways-num">${i + 1}</span><span>${escapeHtml(point)}</span></li>`).join("");
  return `<aside class="pgx-takeaways" aria-label="Key takeaways"><p class="pgx-takeaways-kicker">Key takeaways</p><p class="pgx-takeaways-title">What to remember</p><ol>${items}</ol><p class="pgx-takeaways-brand">${BUBBLE_SVG}<span>popupgenix</span></p></aside>`;
}

// Tidy WordPress block markup so the article styles apply cleanly.
function cleanContent(html: string, slug?: string): string {
  const points = slug ? (TAKEAWAYS as Record<string, string[]>)[slug] : undefined;
  let out = html;
  if (points?.length) {
    out = out.replace(/<figure[^>]*>\s*<img[^>]*-takeaways\.png[^>]*>\s*(?:<figcaption[\s\S]*?<\/figcaption>\s*)?<\/figure>/i, () => takeawaysBox(points));
  }
  return out
    .replace(/class="wp-block-heading"/g, "")
    .replace(/class="wp-block-list"/g, "")
    .replace(/&nbsp;/g, " ");
}

function setMeta(attr: { name?: string; property?: string }, content: string) {
  const selector = attr.name ? `meta[name="${attr.name}"]` : `meta[property="${attr.property}"]`;
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    if (attr.name) el.setAttribute("name", attr.name);
    if (attr.property) el.setAttribute("property", attr.property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

const BLOG_SHARE_IMAGE = "https://popupgenix.com/og-blog.png";

const BlogPost = () => {
  useBlogTheme();
  const { slug } = useParams<{ slug: string }>();
  // Use the copy of this post that the build wrote into the page, if any.
  const [post, setPost] = useState<WPPost | null>(() => embeddedPosts("pgx-wp-post").find((p) => p.slug === slug) ?? null);
  const [loading, setLoading] = useState(() => !embeddedPosts("pgx-wp-post").some((p) => p.slug === slug));
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let alive = true;
    const built = embeddedPosts("pgx-wp-post").find((p) => p.slug === slug) ?? null;
    if (built) {
      setPost(built);
      setError(null);
      setLoading(false);
    } else {
      setPost(null);
      setLoading(true);
    }
    // Refresh from WordPress for edits made after the last build. If that call
    // fails, keep the built copy instead of showing "not found".
    fetch(`${WP_API}/posts?slug=${encodeURIComponent(slug)}&_embed=1`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load post");
        return res.json();
      })
      .then((data: WPPost[]) => {
        if (!alive) return;
        if (data.length === 0) throw new Error("Post not found");
        const p = data[0];
        setPost(p);
        const title = stripHtml(p.title.rendered);
        const excerpt = stripHtml(p.excerpt.rendered).slice(0, 160);
        document.title = `${title} - PopupGenix Blog`;
        setMeta({ name: "description" }, excerpt);
        setMeta({ property: "og:title" }, title);
        setMeta({ property: "og:description" }, excerpt);
        setMeta({ property: "og:type" }, "article");
        // Old WordPress featured images still carry the old logo, so shares use the brand image.
        setMeta({ property: "og:image" }, BLOG_SHARE_IMAGE);
        setMeta({ name: "twitter:image" }, BLOG_SHARE_IMAGE);
        setError(null);
      })
      .catch((e: unknown) => {
        if (alive && !built) setError(e instanceof Error ? e.message : "Failed to load post");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [slug]);

  // A missing article must not be indexed as a normal page (Google calls that a soft 404).
  const missing = !loading && (!!error || !post);
  useEffect(() => {
    setMeta({ name: "robots" }, missing ? "noindex, follow" : "index, follow, max-image-preview:large");
  }, [missing]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <main id="main-content" className="pt-24">
          <div className="mx-auto max-w-3xl animate-pulse px-5 py-16" aria-label="Loading article">
            <div className="h-4 w-32 rounded bg-secondary" />
            <div className="mt-6 h-10 w-full rounded bg-secondary" />
            <div className="mt-3 h-10 w-2/3 rounded bg-secondary" />
            <div className="mt-10 aspect-[16/9] rounded-2xl bg-secondary" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-background">
        <main id="main-content" className="pt-24">
          <div className="mx-auto max-w-3xl px-5 py-24 text-center">
            <h1 className="text-3xl font-bold">Article not found</h1>
            <p className="mt-3 text-muted-foreground">Sorry, we could not find that article.</p>
            <Link to="/blog" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary">
              <ArrowLeft className="h-4 w-4" />
              Back to the blog
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const category = postCategory(post);
  const minutes = readingMinutes(post);

  return (
    <div className="min-h-screen bg-background">
      <main id="main-content" className="pt-24">
        <article>
          <header className="mx-auto max-w-3xl px-5 pt-10 md:pt-14">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              All articles
            </Link>
            {category && <p className="mt-8 text-sm font-semibold text-primary">{category}</p>}
            <h1
              className="mt-3 text-3xl font-bold leading-[1.1] md:text-5xl"
              dangerouslySetInnerHTML={{ __html: post.title.rendered }}
            />
            <p className="mt-5 text-lg text-muted-foreground">{stripHtml(post.excerpt.rendered)}</p>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-secondary font-bold text-primary">F</div>
                <div className="text-sm">
                  <p className="font-semibold">Fahad, PopupGenix</p>
                  <p className="text-muted-foreground">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    {minutes ? ` · ${minutes} min read` : ""}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium hover:border-foreground/40"
              >
                {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                {copied ? "Link copied" : "Copy link"}
              </button>
            </div>
          </header>

          <div className="mx-auto mt-10 max-w-5xl px-5">
            <BlogCover
              slug={post.slug}
              category={category}
              size="lg"
              className="aspect-[16/9] w-full rounded-3xl border border-border md:aspect-[21/8]"
            />
          </div>

          <div
            className="article-content mx-auto max-w-3xl px-5 py-12"
            dangerouslySetInnerHTML={{ __html: cleanContent(post.content?.rendered || post.excerpt.rendered, post.slug) }}
          />

          <aside className="mx-auto max-w-3xl px-5 pb-16">
            <div className="rounded-3xl bg-secondary p-8 md:p-10">
              <h2 className="text-2xl font-bold">Never miss a customer message again</h2>
              <p className="mt-2 text-muted-foreground">
                PopupGenix builds AI assistants that answer your customers on your website and WhatsApp, day and night,
                and send every enquiry straight to you.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-pop px-6 font-semibold text-pop-foreground hover:bg-pop/90"
                >
                  Book a free call
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/blog"
                  className="inline-flex min-h-12 items-center rounded-full border border-border px-6 font-semibold hover:border-foreground/40"
                >
                  More articles
                </Link>
              </div>
            </div>
          </aside>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
