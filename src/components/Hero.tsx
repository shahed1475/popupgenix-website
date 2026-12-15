import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { scrollToSection } from "@/components/ScrollToHash";
import { HeroChatDemo } from "@/components/HeroChatDemo";

// Three promises a buyer can check, shown under the buttons.
const promises = [
  "Free demo built from your own website",
  "Tells visitors it's an AI",
  "You approve every answer before launch",
];

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[56rem] h-[56rem]"
          style={{ background: "radial-gradient(closest-side, hsl(var(--primary) / 0.10), transparent)" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="eyebrow inline-flex items-center gap-2 mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              AI front desk for clinics and small businesses
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-6 leading-[1.05]">
              <span className="text-foreground">Never miss a</span>
              <br />
              <span className="text-muted-foreground">customer message again.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              PopupGenix builds AI assistants that answer your customers on your website, Facebook and WhatsApp, collect
              their details and send every lead straight to you. Live in 5 days.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link to="/contact" className="w-full sm:w-auto">
                <Button variant="hero" size="xl" className="group w-full sm:w-auto">
                  Book a Free 15-Minute Call
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a
                href="#lead-assistant"
                onClick={(e) => {
                  e.preventDefault();
                  history.replaceState(null, "", "#lead-assistant");
                  scrollToSection("lead-assistant");
                }}
                className="w-full sm:w-auto"
              >
                <Button variant="outline" size="xl" className="w-full sm:w-auto">
                  See How It Works
                </Button>
              </a>
            </div>

            <ul className="mt-10 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start sm:gap-x-6">
              {promises.map((p) => (
                <li key={p} className="inline-flex items-center justify-center gap-2 lg:justify-start">
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div id="demo" className="scroll-mt-28">
            <HeroChatDemo />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
