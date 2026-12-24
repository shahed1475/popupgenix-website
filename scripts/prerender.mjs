// Runs after `vite build`. Writes one static HTML file per route so search
// engines and AI crawlers (which often do not run JavaScript) get the right
// title, description, canonical URL, structured data and real text.
// React replaces the fallback text as soon as the app loads.
import fs from "node:fs";
import path from "node:path";

const SITE = "https://popupgenix.com";
const dist = path.resolve("dist");
const pages = JSON.parse(fs.readFileSync("src/seo/pages.json", "utf8"));
// The home page FAQ is shown on the page (HomeFaq) and sent as FAQPage data from one file.
pages["/"].faq = JSON.parse(fs.readFileSync("src/seo/homeFaq.json", "utf8"));
const base = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const today = new Date().toISOString().slice(0, 10);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

const ORG = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${SITE}/#organization`,
  name: "PopupGenix",
  url: `${SITE}/`,
  logo: `${SITE}/logo-512.png`,
  image: `${SITE}/og-image.png`,
  description: "PopupGenix builds AI front desks for clinics and small businesses: assistants that answer customers, collect booking requests and send every lead to the business.",
  founder: { "@id": `${SITE}/#founder` },
  email: "hello@popupgenix.com",
  telephone: "+8801838580258",
  address: { "@type": "PostalAddress", streetAddress: "1209 Mountain Road PL NE, Ste R", addressLocality: "Albuquerque", addressRegion: "NM", postalCode: "87110", addressCountry: "US" },
  areaServed: "Worldwide",
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" }],
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", telephone: "+8801838580258", email: "hello@popupgenix.com", availableLanguage: ["English"] }],
  sameAs: ["https://www.linkedin.com/company/popupgenix", "https://x.com/popupgenix7", "https://www.facebook.com/profile.php?id=61577242150254", "https://github.com/shahed1475"],
};
// The founder, named as the author of every blog post so readers and AI engines see a real person behind the content.
const FOUNDER = { "@type": "Person", "@id": `${SITE}/#founder`, name: "Abdullah Al Fahad Sarkar", alternateName: "Fahad", jobTitle: "Founder, AI and full-stack engineer", url: `${SITE}/#about`, worksFor: { "@id": `${SITE}/#organization` }, alumniOf: "Binjiang College of Nanjing University of Information Science and Technology", sameAs: ["https://github.com/shahed1475"] };
const WEBSITE = { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "PopupGenix", publisher: { "@id": `${SITE}/#organization` }, inLanguage: "en" };

function graph(route, p) {
  const g = [];
  if (route === "/") g.push(ORG, WEBSITE, FOUNDER);
  else g.push({ "@type": "Organization", "@id": `${SITE}/#organization`, name: "PopupGenix", url: `${SITE}/` });
  // The live server 308 redirects bare routes to their trailing slash form, so
  // every public URL we emit must already be the final one.
  const u = route === "/" ? `${SITE}/` : `${SITE}${route}/`;
  const crumbs = [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` }];
  if (route !== "/") crumbs.push({ "@type": "ListItem", position: 2, name: p.service || p.h1, item: u });
  g.push({ "@type": "BreadcrumbList", itemListElement: crumbs });
  g.push({ "@type": "WebPage", "@id": `${SITE}${route}#webpage`, url: u, name: p.title, description: p.description, isPartOf: { "@id": `${SITE}/#website` }, inLanguage: "en" });
  if (p.kind === "service") g.push({ "@type": "Service", name: p.service, description: p.intro, serviceType: p.service, provider: { "@id": `${SITE}/#organization` }, areaServed: "Worldwide", url: SITE + route });
  if (p.faq) g.push({ "@type": "FAQPage", mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  return { "@context": "https://schema.org", "@graph": g };
}

const NAV = [["/", "Home"], ["/services/ai-machine-learning", "AI & Machine Learning"], ["/services/custom-software", "Custom Software"], ["/services/web-development", "Web Development"], ["/services/mobile-apps", "Mobile Apps"], ["/services/crm-saas", "CRM & SaaS"], ["/services/cloud-devops", "Cloud & DevOps"], ["/pricing", "Pricing"], ["/open-source", "Open Source"], ["/blog", "Blog"], ["/contact", "Contact"]];

function body(route, p) {
  const pts = (p.points || []).map((x) => `<li>${esc(x)}</li>`).join("");
  const faq = (p.faq || []).map(([q, a]) => `<h2>${esc(q)}</h2><p>${esc(a)}</p>`).join("");
  const nav = NAV.map(([h, n]) => `<a href="${h}">${esc(n)}</a>`).join(" · ");
  return `<main id="seo-fallback" style="max-width:760px;margin:0 auto;padding:96px 24px;background:#0D0F0E;color:#EDF2EF;font-family:Inter,Arial,sans-serif;line-height:1.6;min-height:100vh"><h1 style="font-size:2rem;margin:0 0 16px">${esc(p.h1)}</h1><p>${esc(p.intro)}</p>${pts ? `<ul>${pts}</ul>` : ""}${faq}<nav style="margin-top:32px;color:#5FB89A">${nav}</nav></main>`;
}

function render(route, p, extra = {}) {
  const url = SITE + (route === "/" ? "/" : route + "/");
  let h = base;
  const rep = (re, to) => { h = h.replace(re, () => to); };
  rep(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)}</title>`);
  rep(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(p.description)}">`);
  rep(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  rep(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(p.title)}" />`);
  rep(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(p.description)}" />`);
  rep(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  rep(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(p.title)}" />\n    <meta name="twitter:description" content="${esc(p.description)}" />\n    <meta name="robots" content="index, follow, max-image-preview:large" />`);
  // Blog pages: brand share image and the Ink palette from the first paint.
  if (route === "/blog" || route.startsWith("/blog/")) {
    rep(/<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${SITE}/og-blog.png"`);
    rep(/<meta name="twitter:image" content="[^"]*"/, `<meta name="twitter:image" content="${SITE}/og-blog.png"`);
    rep(/<html lang="en">/, `<html lang="en" class="blog-brand">`);
  }
  rep(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, ld(extra.graph || graph(route, p)));
  // Page data for React goes before #root, because React replaces what is inside #root.
  const data = extra.data ? `<script type="application/json" id="${extra.data.id}">${JSON.stringify(extra.data.posts).replace(/</g, "\\u003c")}</script>` : "";
  rep(/<div id="root"><\/div>/, `${data}<div id="root">${extra.body || body(route, p)}</div>`);
  const out = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.slice(1), "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, h);
}

const urls = [];
for (const [route, p] of Object.entries(pages)) {
  render(route, p);
  if (p.kind !== "legal" || true) urls.push({ loc: SITE + (route === "/" ? "/" : route + "/"), pri: route === "/" ? "1.0" : p.kind === "service" || route === "/contact" ? "0.8" : "0.5" });
}

// Static live demo page (public/demo/index.html).
urls.push({ loc: SITE + "/demo/", pri: "0.8" });

// Blog posts from WordPress (optional: skipped if the site cannot be reached).
try {
  const WP = process.env.WP_SITE || "shahedalfahad19-xvmtl.wordpress.com";
  const res = await fetch(`https://public-api.wordpress.com/wp/v2/sites/${WP}/posts?per_page=50&_embed=1`, { signal: AbortSignal.timeout(15000) });
  if (res.ok) {
    const posts = await res.json();
    // Only the fields the blog pages use (see src/lib/blog.ts WPPost).
    const slim = (post, withContent) => ({
      id: post.id, slug: post.slug, link: post.link, date: post.date,
      title: { rendered: post.title?.rendered || "" },
      excerpt: { rendered: post.excerpt?.rendered || "" },
      ...(withContent ? { content: { rendered: post.content?.rendered || "" } } : {}),
      featured_media: post.featured_media || 0,
      ...(post.jetpack_featured_media_url ? { jetpack_featured_media_url: post.jetpack_featured_media_url } : {}),
      _embedded: {
        "wp:featuredmedia": (post._embedded?.["wp:featuredmedia"] || []).filter((m) => m && m.source_url).map((m) => ({ source_url: m.source_url, alt_text: m.alt_text || "" })),
        "wp:term": (post._embedded?.["wp:term"] || []).map((group) => (Array.isArray(group) ? group : []).map((t) => ({ id: t.id, name: t.name, slug: t.slug, taxonomy: t.taxonomy }))),
      },
    });
    const fallbackStyle = "max-width:760px;margin:0 auto;padding:96px 24px;background:#14121C;color:#F3F4FB;font-family:Inter,Arial,sans-serif;line-height:1.6;min-height:100vh";
    const strip = (s) => String(s).replace(/<[^>]+>/g, " ").replace(/&#8217;/g, "'").replace(/&amp;/g, "&").replace(/&#\d+;/g, "").replace(/\s+/g, " ").trim();
    for (const post of posts) {
      const title = strip(post.title.rendered);
      const desc = strip(post.excerpt.rendered).slice(0, 155);
      const route = `/blog/${post.slug}`;
      const p = { title: `${title} | PopupGenix`, description: desc, h1: title, intro: desc, points: [], kind: "blog" };
      const g = graph(route, p);
      g["@graph"].push({ "@type": "BlogPosting", headline: title, description: desc, datePublished: post.date, dateModified: post.modified, author: { "@type": "Person", "@id": `${SITE}/#founder`, name: "Abdullah Al Fahad Sarkar", url: `${SITE}/#about` }, publisher: { "@id": `${SITE}/#organization` }, mainEntityOfPage: SITE + route + "/" });
      // The full article goes into the HTML, so search engines can read it
      // without running JavaScript or calling the WordPress API.
      const article = `<main id="seo-fallback" style="${fallbackStyle}"><article><h1 style="font-size:2rem;margin:0 0 16px">${esc(title)}</h1><p><time datetime="${esc(post.date)}">${esc(String(post.date).slice(0, 10))}</time> · Fahad, PopupGenix</p>${post.content?.rendered || `<p>${esc(desc)}</p>`}</article><nav style="margin-top:32px;color:#8FA2FF"><a href="/blog/">All articles</a> · <a href="/contact/">Contact</a></nav></main>`;
      render(route, p, { graph: g, body: article, data: { id: "pgx-wp-post", posts: [slim(post, true)] } });
      urls.push({ loc: SITE + route + "/", pri: "0.6", mod: String(post.modified).slice(0, 10) });
    }
    // The blog list page gets every post title and link in its HTML too.
    if (pages["/blog"] && posts.length) {
      const bp = pages["/blog"];
      const items = posts.map((post) => `<li><a href="/blog/${esc(post.slug)}/">${esc(strip(post.title.rendered))}</a> <span>${esc(strip(post.excerpt.rendered).slice(0, 155))}</span></li>`).join("");
      const list = `<main id="seo-fallback" style="${fallbackStyle}"><h1 style="font-size:2rem;margin:0 0 16px">${esc(bp.h1)}</h1><p>${esc(bp.intro)}</p><ul>${items}</ul></main>`;
      render("/blog", bp, { body: list, data: { id: "pgx-wp-list", posts: posts.map((post) => slim(post, false)) } });
    }
    console.log(`prerender: ${posts.length} blog posts`);
  }
} catch (e) { console.log("prerender: blog posts skipped:", e.message); }

fs.writeFileSync(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.mod || today}</lastmod><priority>${u.pri}</priority></url>`).join("\n")}\n</urlset>\n`);
console.log(`prerender: ${Object.keys(pages).length} pages, sitemap ${urls.length} urls`);
