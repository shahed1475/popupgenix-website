import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Rocket, FileText, Building2, ArrowRight, CheckCircle2, Phone, MessageSquareReply, CalendarCheck, Star, Repeat, Globe } from "lucide-react";

const tiers = [
  {
    icon: Rocket,
    name: "Starter",
    price: "$500",
    period: "per month",
    summary: "A fixed monthly plan. Scope agreed in writing.",
  },
  {
    icon: FileText,
    name: "Project",
    price: "Custom quote",
    period: "one project",
    summary: "One project, one written scope, one agreed price.",
  },
  {
    icon: Building2,
    name: "Enterprise",
    price: "Custom",
    period: "shaped with you",
    summary: "We shape the plan with you and put it in writing.",
  },
];

const included = [
  "Written scope before work starts",
  "Weekly updates",
  "You own the code",
];

const addons = [
  {
    icon: Phone,
    name: "Voice line",
    summary: "Your assistant answers the phone with the same answers as your website chat and emails each request to your team.",
    demo: "/demo/voice",
  },
  {
    icon: MessageSquareReply,
    name: "Missed-call text-back",
    summary: "When nobody can pick up, the caller gets a text within a minute with a link to your chat or request form.",
  },
  {
    icon: CalendarCheck,
    name: "Calendar and software links",
    summary: "Requests go straight into your calendar or booking tool, where that tool allows it.",
  },
  {
    icon: Star,
    name: "Review requests",
    summary: "Every finished customer gets one polite request for a Google review. No gating, no incentives.",
  },
  {
    icon: Repeat,
    name: "Follow-ups",
    summary: "Gentle, timed follow-ups to quotes, viewings or bookings that went quiet, sent from your own address.",
  },
  {
    icon: Globe,
    name: "Website refresh and local SEO",
    summary: "A clearer contact or services page, a tidy Google Business Profile and local search markup.",
  },
];

const steps = ["Discover", "Design", "Build", "Launch", "Support"];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-background">
      <main id="main-content">

        <section className="pt-32 pb-20 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 left-20 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '6s' }}></div>
            <div className="absolute bottom-20 right-20 w-80 h-80 bg-accent/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '8s', animationDelay: '2s' }}></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-foreground">
                Simple, Honest Pricing
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Three ways to work with us. Every scope is agreed in writing before work starts,
                you get weekly updates, and you own the code.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
              {tiers.map(({ icon: Icon, name, price, period, summary }) => (
                <div
                  key={name}
                  className="rounded-3xl border border-border bg-card p-8 text-center dark:border-white/5 dark:bg-white/[0.02]"
                >
                  <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4">
                    <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold mb-2 text-foreground">{name}</h2>
                  <div className="text-4xl font-black tracking-tight text-foreground mb-1">{price}</div>
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">{period}</div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-8">{summary}</p>
                  <Link to="/contact">
                    <Button variant="hero" className="group w-full">
                      Talk To Us
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              ))}
            </div>

            <div className="max-w-6xl mx-auto mb-16">
              <div className="max-w-3xl mx-auto text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">Add-ons for Your AI Front Desk</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Add any of these to the Starter plan. Each one is quoted with your plan and agreed in writing.
                  Phone and text charges are billed by your own provider, on your account.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {addons.map(({ icon: Icon, name, summary, demo }) => (
                  <div
                    key={name}
                    className="rounded-3xl border border-border bg-card p-6 dark:border-white/5 dark:bg-white/[0.02]"
                  >
                    <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4">
                      <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-foreground">{name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{summary}</p>
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      {demo ? (
                        <a href={demo} className="text-primary hover:underline">Try the demo</a>
                      ) : (
                        "Built for you on request"
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="max-w-4xl mx-auto rounded-3xl border border-border bg-card p-8 md:p-10 mb-16 dark:border-white/5 dark:bg-white/[0.02]">
              <h2 className="text-2xl font-bold mb-6 text-center text-foreground">Why the Starter Price Is Low</h2>
              <p className="text-muted-foreground leading-relaxed text-center max-w-2xl mx-auto">
                $500 per month is a deliberate model, not a discount. You work directly with the founder
                and a small team across our US and Bangladesh offices, on a fixed, written scope each month.
                What is included is agreed in writing before the month starts. When you outgrow the plan,
                the next step is a project with a written scope or an enterprise plan.
              </p>
            </div>

            <div className="max-w-4xl mx-auto rounded-3xl border border-border bg-card p-8 md:p-10 mb-16 dark:border-white/5 dark:bg-white/[0.02]">
              <h2 className="text-2xl font-bold mb-6 text-center text-foreground">Every Plan Includes</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-left max-w-3xl mx-auto">
                {included.map((item) => (
                  <li key={item} className="flex items-center text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="max-w-4xl mx-auto text-center mb-24">
              <h2 className="text-2xl font-bold mb-8 text-foreground">How We Work</h2>
              <ol className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-sm font-bold text-primary">
                      {index + 1}
                    </span>
                    <span className="text-muted-foreground font-medium">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Pricing;
