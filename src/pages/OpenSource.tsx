import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Github, ExternalLink, ArrowRight } from "lucide-react";

type Repo = {
  name: string;
  what: string;
  status: string;
  repo: string;
  live?: string;
};

type Category = {
  title: string;
  repos: Repo[];
};

const UTM = "?utm_source=popupgenix&utm_medium=open-source";

const categories: Category[] = [
  {
    title: "AI Tools",
    repos: [
      {
        name: "Inno AI",
        what: "Checks food ingredients against EU and US additive rules, reads labels, and suggests safer swaps. Runs entirely on Cloudflare's free tier.",
        status: "Live now",
        repo: "https://github.com/shahed1475/Inno-AI" + UTM + "&utm_campaign=inno-ai",
        live: "https://inno-ai.abdullah-al-fahad.workers.dev",
      },
      {
        name: "AI Bot Visit Tracker",
        what: "Shows which AI crawlers read your website, why they came, and which pages they took. Edge sensor plus a dashboard with login-free demo.",
        status: "Live now",
        repo: "https://github.com/shahed1475/ai-bot-visit-tracker" + UTM + "&utm_campaign=ai-bot-tracker",
        live: "https://ai-bot-tracker.abdullah-al-fahad.workers.dev",
      },
      {
        name: "Studio",
        what: "An automated YouTube story channel pipeline: script, voice, footage, render, review and upload, run by a 24/7 Docker worker.",
        status: "Source public",
        repo: "https://github.com/shahed1475/Studio" + UTM + "&utm_campaign=studio",
      },
    ],
  },
  {
    title: "Lead Generation",
    repos: [
      {
        name: "Advance Lead Generation",
        what: "Finds public businesses by industry and city and identifies decision-maker contacts.",
        status: "Early tool, shared as is",
        repo: "https://github.com/shahed1475/Advance-lead-generation" + UTM + "&utm_campaign=lead-finder",
      },
      {
        name: "Lead Harvester",
        what: "A small Python toolkit for harvesting and organising business leads.",
        status: "Early tool, shared as is",
        repo: "https://github.com/shahed1475/LEAD_HARVESTER" + UTM + "&utm_campaign=lead-harvester",
      },
    ],
  },
  {
    title: "Business Software",
    repos: [
      {
        name: "FluxPOS",
        what: "A multi-tenant point-of-sale and operations platform for restaurants and multi-vendor food markets.",
        status: "Source public, demo coming",
        repo: "https://github.com/shahed1475/Pos-software" + UTM + "&utm_campaign=fluxpos",
      },
      {
        name: "ContentOps AI",
        what: "A content operations platform with a backend API, dashboard, scheduling and analytics, run with Docker Compose.",
        status: "Source public",
        repo: "https://github.com/shahed1475/ContentOps-AI" + UTM + "&utm_campaign=contentops",
      },
      {
        name: "Agency Portal",
        what: "An agency website with a client portal and admin panel, built with React, TypeScript and Supabase.",
        status: "Source public",
        repo: "https://github.com/shahed1475/software-agency-portal" + UTM + "&utm_campaign=agency-portal",
      },
    ],
  },
  {
    title: "Sites",
    repos: [
      {
        name: "This Website",
        what: "The site you are reading right now: React, TypeScript, a prerender layer for search engines, and an honest chat agent.",
        status: "Live, source public",
        repo: "https://github.com/shahed1475/popupgenix-website" + UTM + "&utm_campaign=website",
        live: "https://popupgenix.com",
      },
      {
        name: "Founder Portfolio",
        what: "A static portfolio site collecting our AI automation, lead-intelligence and full-stack projects in one place.",
        status: "Live, source public",
        repo: "https://github.com/shahed1475/Portfolio" + UTM + "&utm_campaign=portfolio",
        live: "https://shahed1475.github.io/Portfolio/",
      },
    ],
  },
];

const OpenSource = () => {
  return (
    <div className="min-h-screen bg-background">
      <main id="main-content">

        <section className="pt-32 pb-20 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 left-20 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '6s' }}></div>
            <div className="absolute bottom-20 right-20 w-80 h-80 bg-accent/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '8s', animationDelay: '2s' }}></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl mx-auto text-center mb-6">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-foreground">
                Our Work Is Public
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                The code behind our products is on GitHub. Read it, run it, and judge our work
                before you ever talk to us.
              </p>
            </div>

            <p className="text-sm text-muted-foreground max-w-2xl mx-auto text-center mb-16">
              Two honest notes. Client work stays in the clients' private repositories, so it is not
              listed here. And a few of our early experiments are left out because they are
              unfinished; we would rather show you work we stand behind.
            </p>

            {categories.map((category) => (
              <div key={category.title} className="mb-14">
                <h2 className="text-2xl font-bold mb-6 text-foreground">{category.title}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.repos.map((repo) => (
                    <div
                      key={repo.name}
                      className="rounded-3xl border border-border bg-card p-6 dark:border-white/5 dark:bg-white/[0.02]"
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h3 className="text-xl font-bold text-foreground">{repo.name}</h3>
                        <span className="shrink-0 rounded-full border border-border px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                          {repo.status}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-5">{repo.what}</p>
                      <div className="flex flex-wrap items-center gap-4">
                        <a
                          href={repo.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-foreground hover:text-primary transition-colors"
                        >
                          <Github className="w-4 h-4" aria-hidden="true" />
                          Source
                        </a>
                        {repo.live && (
                          <a
                            href={repo.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-foreground hover:text-primary transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" aria-hidden="true" />
                            Live demo
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="text-center rounded-3xl border border-border bg-card p-12 max-w-4xl mx-auto dark:border-white/5 dark:bg-white/[0.02]">
              <h2 className="text-2xl md:text-3xl font-black tracking-tighter mb-4 text-foreground">
                Want Work Like This?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Tell us what you need. We reply within one business day, and every scope is agreed
                in writing before work starts.
              </p>
              <Link to="/contact">
                <Button variant="hero" size="lg" className="group">
                  Start Your Project
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default OpenSource;
