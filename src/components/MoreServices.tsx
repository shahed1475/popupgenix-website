import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Kept small on purpose: the home page sells the AI front desk, and these
// links keep the older service pages (and /#services links) working.
const items = [
  { name: "AI & Machine Learning", href: "/services/ai-machine-learning" },
  { name: "Custom Software", href: "/services/custom-software" },
  { name: "Web Development", href: "/services/web-development" },
  { name: "Mobile Apps", href: "/services/mobile-apps" },
  { name: "CRM & SaaS Tools", href: "/services/crm-saas" },
  { name: "Cloud & DevOps", href: "/services/cloud-devops" },
];

const MoreServices = () => (
  <section id="services" className="py-20 border-t border-border">
    <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
      <h2 className="text-2xl md:text-3xl font-black tracking-tight text-foreground mb-3">Need something bigger?</h2>
      <p className="text-muted-foreground mb-8">
        PopupGenix also builds custom software and AI projects. Ask on your call.
      </p>
      <ul className="flex flex-wrap justify-center gap-3">
        {items.map((it) => (
          <li key={it.href}>
            <Link
              to={it.href}
              className="group inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm text-foreground hover:bg-secondary transition-colors"
            >
              {it.name}
              <ArrowRight className="h-3.5 w-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default MoreServices;
