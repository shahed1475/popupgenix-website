import { BOOKING_URL } from "@/lib/booking";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";

import Footer from "@/components/Footer";
import {
  WP_API,
  WP_SITE,
  type WPPost,
  embeddedPosts,
  formatDate,
  postCategory,
  postImage,
  readingMinutes,
  sizedImage,
  stripHtml,
} from "@/lib/blog";

const POSTS_URL = `${WP_API}/posts?per_page=30&_embed=1`;
const POSTS_CACHE_KEY = "pgx-blog-posts-v1";

// Show the list the build wrote into the page (or the last cached list)
// instantly, then refresh it from WordPress in the background.
function readCachedPosts(): WPPost[] {
  const built = embeddedPosts("pgx-wp-list");
  if (built.length > 0) return built;
  try {
    const raw = localStorage.getItem(POSTS_CACHE_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

interface WordPressBlogProps {
  adminLogin?: boolean;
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

function PostMeta({ post }: { post: WPPost }) {
  const minutes = readingMinutes(post);
  const category = postCategory(post);
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
      {category && <span className="font-medium text-primary">{category}</span>}
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      {minutes && <span>{minutes} min read</span>}
    </div>
  );
}

function Cover({ post, width, className }: { post: WPPost; width: number; className: string }) {
  const { url, alt } = postImage(post);
  if (!url) {
    return (
      <div className={`${className} grid place-items-center bg-secondary`} aria-hidden="true">
        <svg viewBox="0 0 40 40" className="h-14 w-14 opacity-80">
          <path d="M8 6h20a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H15l-7 6v-6a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" fill="#2B4EFF" />
          <circle cx="33" cy="7" r="5.5" fill="#FF5A3C" />
        </svg>
      </div>
    );
  }
  return (
    <div className={`${className} overflow-hidden bg-secondary`}>
      <img
        src={sizedImage(url, width)}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
  );
}

const WordPressBlog = ({ adminLogin = false }: WordPressBlogProps) => {
  const wordpressUrl = adminLogin ? `https://${WP_SITE}/wp-login.php` : `https://${WP_SITE}/`;

  const [posts, setPosts] = useState<WPPost[]>(() => readCachedPosts());
  const [loading, setLoading] = useState(() => readCachedPosts().length === 0);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  useEffect(() => {
    const title = adminLogin ? "Blog Admin - PopupGenix" : "Blog - PopupGenix | Guides for small businesses";
    const description = adminLogin
      ? "Admin login for PopupGenix blog management"
      : "Plain-English guides from PopupGenix on AI assistants, automation, websites and software for small businesses.";
    document.title = title;
    setMeta({ name: "description" }, description);
    setMeta({ property: "og:title" }, title);
    setMeta({ property: "og:description" }, description);
    setMeta({ property: "og:type" }, "website");
    setMeta({ name: "twitter:card" }, "summary_large_image");
    setMeta({ name: "twitter:title" }, title);
    setMeta({ name: "twitter:description" }, description);

    const canonHref = `https://popupgenix.com${adminLogin ? "/blog/admin-login/" : "/blog/"}`;
    let canon = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canon) {
      canon = document.createElement("link");
      canon.setAttribute("rel", "canonical");
      document.head.appendChild(canon);
    }
    canon.setAttribute("href", canonHref);
  }, [adminLogin]);

  // The WordPress login cannot be embedded, so send admins straight to it.
  useEffect(() => {
    if (adminLogin) window.location.href = wordpressUrl;
  }, [adminLogin, wordpressUrl]);

  useEffect(() => {
    if (adminLogin) return;
    fetch(POSTS_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load posts");
        return res.json();
      })
      .then((data: WPPost[]) => {
        setPosts(data);
        try {
          localStorage.setItem(POSTS_CACHE_KEY, JSON.stringify(data));
        } catch {
          /* storage full or blocked */
        }
        setError(null);
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "Unknown error"))
      .finally(() => setLoading(false));
  }, [adminLogin]);

  const categories = useMemo(() => {
    const seen = new Map<string, number>();
    posts.forEach((p) => {
      const c = postCategory(p);
      if (c) seen.set(c, (seen.get(c) || 0) + 1);
    });
    return [...seen.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name);
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (category && postCategory(p) !== category) return false;
      if (!q) return true;
      return (stripHtml(p.title.rendered) + " " + stripHtml(p.excerpt.rendered)).toLowerCase().includes(q);
    });
  }, [posts, query, category]);

  const browsing = !query.trim() && !category;
  const featured = browsing ? filtered[0] : undefined;
  const rest = browsing ? filtered.slice(1) : filtered;

  if (adminLogin) {
    return (
      <main id="main-content" className="min-h-screen bg-background">
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-3xl font-semibold">Redirecting to WordPress login…</h1>
          <p className="mt-4 text-muted-foreground">
            If you are not redirected,
            <a href={wordpressUrl} target="_blank" rel="noopener" className="ml-1 underline text-accent">
              click here
            </a>
            .
          </p>
        </section>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <main id="main-content" className="pt-24">
        <section className="mx-auto max-w-6xl px-5 pb-10 pt-10 md:pt-16">
          <p className="text-sm font-medium text-primary">The PopupGenix blog</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-[1.05] md:text-6xl">
            Practical guides for businesses that never want to miss a customer
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Plain-English articles on AI assistants, automation, websites and software, written for owners who want
            results, not jargon.
          </p>

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
              {[null, ...categories].map((c) => {
                const active = category === c;
                return (
                  <button
                    key={c ?? "all"}
                    type="button"
                    onClick={() => setCategory(c)}
                    aria-pressed={active}
                    className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-colors ${
                      active
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                    }`}
                  >
                    {c ?? "All articles"}
                  </button>
                );
              })}
            </div>
            <label className="relative block md:w-72">
              <span className="sr-only">Search articles</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles"
                className="h-11 w-full rounded-full border border-border bg-card pl-10 pr-4 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </label>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-20">
          {loading && (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading articles">
              {[0, 1, 2].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[16/9] rounded-2xl bg-secondary" />
                  <div className="mt-5 h-4 w-1/3 rounded bg-secondary" />
                  <div className="mt-3 h-6 w-5/6 rounded bg-secondary" />
                </div>
              ))}
            </div>
          )}

          {error && posts.length === 0 && (
            <p className="py-12 text-center text-lg text-destructive">
              We could not load the articles right now. Please try again in a moment.
            </p>
          )}

          {!loading && featured && (
            <Link
              to={`/blog/${featured.slug}`}
              className="group mb-14 grid overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-foreground/25 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
            >
              <Cover post={featured} width={1100} className="aspect-[16/9] md:self-center md:border-r md:border-border" />
              <div className="flex flex-col justify-center gap-4 p-7 md:p-10">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">Latest article</span>
                <h2
                  className="text-2xl font-bold leading-tight md:text-3xl"
                  dangerouslySetInnerHTML={{ __html: featured.title.rendered }}
                />
                <p className="line-clamp-3 text-muted-foreground">{stripHtml(featured.excerpt.rendered)}</p>
                <PostMeta post={featured} />
                <span className="inline-flex items-center gap-2 font-semibold text-primary">
                  Read the article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          )}

          {!loading && rest.length > 0 && (
            <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <Link key={post.id} to={`/blog/${post.slug}`} className="group flex flex-col">
                  <Cover post={post} width={720} className="aspect-[16/9] rounded-2xl border border-border" />
                  <div className="mt-5 flex flex-1 flex-col gap-3">
                    <PostMeta post={post} />
                    <h2
                      className="text-xl font-bold leading-snug transition-colors group-hover:text-primary"
                      dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                    />
                    <p className="line-clamp-3 text-[15px] text-muted-foreground">{stripHtml(post.excerpt.rendered)}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {!loading && posts.length > 0 && filtered.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-lg">No articles match that search.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory(null);
                }}
                className="mt-4 font-semibold text-primary underline-offset-4 hover:underline"
              >
                Show all articles
              </button>
            </div>
          )}

          {!loading && !error && posts.length === 0 && (
            <div className="py-16 text-center">
              <h2 className="text-2xl font-semibold">New articles are coming soon</h2>
              <p className="mx-auto mt-2 max-w-md text-muted-foreground">
                We are writing about AI assistants, automation and growing a business with technology.
              </p>
            </div>
          )}
        </section>

        <section className="border-t border-border bg-secondary/50">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">Want an assistant that answers your customers at night?</h2>
              <p className="mt-2 max-w-xl text-muted-foreground">
                Book a free 15-minute call and we will show you a working demo built on your own business.
              </p>
            </div>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-pop px-6 font-semibold text-pop-foreground transition-colors hover:bg-pop/90"
            >
              Book a free call
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default WordPressBlog;
