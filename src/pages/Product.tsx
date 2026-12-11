import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Github, ExternalLink, ArrowRight, CheckCircle2 } from "lucide-react";

type Product = {
  name: string;
  tagline: string;
  problem: string;
  built: string[];
  status: string;
  note?: string;
  repo?: string;
  live?: string;
};

const UTM = "?utm_source=popupgenix&utm_medium=product";

const products: Record<string, Product> = {
  fluxpos: {
    name: "FluxPOS",
    tagline: "Point of sale for restaurants and multi-vendor food markets",
    problem:
      "A food business runs on many moving parts: orders, tables, menus, stock, staff and, for markets, the payouts owed to every vendor. Doing this across separate tools is slow and error prone.",
    built: [
      "Multi-tenant structure: tenants, branches, vendors, staff and shifts",
      "Orders, carts, tables and open tabs with real-time updates",
      "Menu management with categories, variants and recipes linked to ingredients",
      "Inventory: stock checks, purchases, waste tracking and logs",
      "Multi-vendor settlement: commission rules, rent agreements, ledger entries and payouts",
      "A guest ordering flow with a public menu and order endpoints",
    ],
    status: "Source public. Live demo coming.",
    repo: "https://github.com/shahed1475/Pos-software" + UTM + "&utm_campaign=fluxpos",
  },
  "inno-ai": {
    name: "Inno AI",
    tagline: "Ingredient compliance checks for EU and US food additive rules",
    problem:
      "A food brand selling in both the EU and the US has to know which additives are allowed in which market, and what to use instead when one is restricted. Checking by hand is slow and easy to get wrong.",
    built: [
      "Checks free-text ingredient lists against EU and US additive rules, side by side",
      "Reads labels from a photo in your browser; the image never leaves your device",
      "Suggests vetted substitutions for restricted or banned additives",
      "Batch mode for whole product lists, with CSV export",
      "A regulatory assistant and a searchable ingredient database",
      "Runs entirely on Cloudflare's free tier: one Worker, D1 and Workers AI",
    ],
    status: "Live now.",
    note: "The bundled dataset is a demonstration set of 65 additives. It is not legal or regulatory advice; verify every decision against official EU and FDA sources.",
    repo: "https://github.com/shahed1475/Inno-AI" + UTM + "&utm_campaign=inno-ai",
    live: "https://inno-ai.abdullah-al-fahad.workers.dev",
  },
  "autolead-manager": {
    name: "AutoLead Manager",
    tagline: "Lead research and outreach, also known as HOM",
    problem:
      "Cold outreach fails when it is generic. Finding the right businesses, understanding who actually makes the decisions, and writing something personal takes hours most teams do not have.",
    built: [
      "Finds the right businesses for your offer",
      "Researches who makes the decisions at each one",
      "Writes personal first emails for you to approve before anything sends",
    ],
    status: "Live now. The source is private.",
    live: "https://hom.popupgenix.com",
  },
};

const ProductPage = ({ slug }: { slug: string }) => {
  const product = products[slug];
  return (
    <div className="min-h-screen bg-background">
      <main id="main-content">

        <section className="pt-32 pb-24 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 left-20 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '6s' }}></div>
            <div className="absolute bottom-20 right-20 w-80 h-80 bg-accent/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '8s', animationDelay: '2s' }}></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl mx-auto">
              <div className="text-[11px] font-bold uppercase tracking-[0.35em] text-muted-foreground mb-4">
                Product
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-foreground">
                {product.name}
              </h1>
              <p className="text-lg md:text-xl text-accent font-semibold mb-8">{product.tagline}</p>

              <div className="rounded-3xl border border-border bg-card p-8 md:p-10 mb-8 dark:border-white/5 dark:bg-white/[0.02]">
                <h2 className="text-xl font-bold mb-4 text-foreground">The Problem</h2>
                <p className="text-muted-foreground leading-relaxed">{product.problem}</p>
              </div>

              <div className="rounded-3xl border border-border bg-card p-8 md:p-10 mb-8 dark:border-white/5 dark:bg-white/[0.02]">
                <h2 className="text-xl font-bold mb-6 text-foreground">What Was Built</h2>
                <ul className="space-y-3">
                  {product.built.map((item) => (
                    <li key={item} className="flex items-start text-muted-foreground leading-relaxed">
                      <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0 mt-0.5" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {product.note && (
                <div className="rounded-3xl border border-border bg-secondary/40 p-6 mb-8">
                  <p className="text-sm text-muted-foreground leading-relaxed">{product.note}</p>
                </div>
              )}

              <div className="rounded-3xl border border-border bg-card p-8 dark:border-white/5 dark:bg-white/[0.02] mb-10">
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  Status
                </div>
                <p className="text-foreground font-semibold mb-6">{product.status}</p>
                <div className="flex flex-wrap gap-4">
                  {product.live && (
                    <a
                      href={product.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      Open live
                    </a>
                  )}
                  {product.repo && (
                    <a
                      href={product.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-foreground hover:text-primary transition-colors"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      View source
                    </a>
                  )}
                </div>
              </div>

              <div className="text-center">
                <p className="text-muted-foreground mb-6">
                  Want something like this for your business?
                </p>
                <Link to="/contact">
                  <Button variant="hero" size="lg" className="group">
                    Talk To Us
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProductPage;
