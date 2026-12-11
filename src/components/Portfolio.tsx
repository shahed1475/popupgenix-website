import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { m } from "framer-motion";
import { useEffect } from "react";
import { afterIdle } from "@/lib/capability";
import { ExternalLink, ArrowRight, Lock, Github } from "lucide-react";

/* Short link that matches the product name. */
const HOM_URL = "https://hom.popupgenix.com";

type Project = {
  title: string;
  category: string;
  description: string;
  image?: string; // when missing, a branded block renders in place of a picture
  tags: string[];
  link?: string;
  repo?: string; // public source code, shown as a second action
  status?: string; // when set, the project is locked (no link)
};

const GITHUB_URL = "https://github.com/shahed1475?utm_source=popupgenix&utm_medium=portfolio";

// Only work we can prove: live URLs checked 11 December 2026, source repos
// where they exist. Products without public proof stay off this list.
const projects: Project[] = [
  {
    title: "FluxPOS",
    category: "Point of Sale",
    description: "A point of sale web app for managing sales, products and checkout. The source code is public and a live demo is coming.",
    tags: ["POS", "TypeScript", "Web App"],
    repo: "https://github.com/shahed1475/Pos-software",
    status: "Demo coming",
  },
  {
    title: "Inno AI",
    category: "Compliance Platform",
    description: "Checks food ingredients against EU and US additive rules and suggests safer swaps. Live now.",
    image: "/portfolio/inno.webp",
    tags: ["TypeScript", "Cloudflare Workers", "D1", "SQLite"],
    link: "https://inno-ai.abdullah-al-fahad.workers.dev",
    repo: "https://github.com/shahed1475/Inno-AI",
  },
  {
    title: "AutoLead Manager",
    category: "Lead Generation",
    description: "Finds the right businesses, researches who makes the decisions, and writes personal emails for you to approve. Also known as HOM.",
    image: "/portfolio/hom.webp",
    tags: ["AI", "Lead Gen", "Outreach", "React"],
    link: HOM_URL,
  },
];

const Portfolio = () => {
  // Warm the (small) project pictures once the page is idle, so they are
  // already there when someone jumps straight to this section.
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    return afterIdle(() => projects.forEach((p) => { if (p.image) new Image().src = p.image; }));
  }, []);
  return (
    <section id="portfolio" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px 15% 0px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.35em] text-muted-foreground mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Our Work
          </div>

          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 text-foreground">
            Products We Have Built
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            A few of the AI and software products we have designed and built.
            Each one solves a real business problem.
          </p>
        </m.div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <m.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px 15% 0px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative rounded-3xl border border-border bg-card overflow-hidden dark:border-white/5 dark:bg-white/[0.02] ${
                index === projects.length - 1 && projects.length % 2 === 1 ? "md:col-span-2 md:w-[calc(50%-0.5rem)] md:justify-self-center" : ""
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} product screenshot`}
                  width={1600}
                  height={1000}
                  className={`w-full h-full object-cover transition-transform duration-700 ${project.link ? "group-hover:scale-105" : "opacity-80"}`}
                  loading="lazy"
                  decoding="async"
                />
                ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/30 via-secondary to-accent/20">
                  <span className="text-3xl font-black tracking-tighter text-foreground/70">{project.title}</span>
                </div>
                )}
                {project.status && (
                  <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-background/95 border border-border px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground">
                    <Lock className="w-3 h-3" aria-hidden="true" />
                    {project.status}
                  </span>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title}`}
                    className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-background/95 border border-border opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100"
                  >
                    <ExternalLink className="w-4 h-4 text-foreground" />
                  </a>
                )}
              </div>

              <div className="p-6">
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
                  {project.category}
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-5 leading-relaxed text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full border border-border text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-foreground group/btn"
                  >
                    View {project.title}
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground cursor-not-allowed"
                  >
                    <Lock className="w-4 h-4" aria-hidden="true" />
                    Coming soon
                  </span>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    View source
                  </a>
                )}
                </div>
              </div>
            </m.div>
          ))}
        </div>

        {/* Route buyers to the public code */}
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
          Our product work is public. Read the code and judge for yourself on{" "}
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-foreground hover:text-primary transition-colors">
            GitHub
          </a>
          .
        </p>

        {/* CTA */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px 15% 0px" }}
          transition={{ duration: 0.6 }}
          className="text-center rounded-3xl border border-border bg-card p-12 md:p-16 max-w-4xl mx-auto dark:border-white/5 dark:bg-white/[0.02]"
        >
          <h3 className="text-3xl md:text-4xl font-black tracking-tighter mb-4 text-foreground">
            Have an Idea? Let's Build It.
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Tell us what you need. We will reply with clear next steps and a fair quote.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact">
              <Button variant="hero" size="lg">
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">
                Talk to Our Team
              </Button>
            </Link>
          </div>
        </m.div>
      </div>
    </section>
  );
};

export default Portfolio;
