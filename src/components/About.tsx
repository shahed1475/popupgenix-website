import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Github, MapPin } from "lucide-react";

// Founder-led About. Only facts Fahad can stand behind: no client counts,
// no team size, no awards. Photo: Fahad's own, cropped and resized only
// (public/founder.webp and founder.jpg), no retouching.
const promises = [
  { title: "You talk to the builder", body: "The person on your call is the person responsible for building and looking after your assistant." },
  { title: "Demo before money", body: "You test a free working version built from your own website. No card, no contract." },
  { title: "Month to month", body: "No long contract. Cancel any time with 30 days' notice, and you keep your data." },
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-14">
          <div className="eyebrow inline-flex items-center gap-2 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Who's behind PopupGenix
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-foreground">A founder you can look up</h2>
        </div>

        <div className="grid lg:grid-cols-[18rem_1fr] gap-10 items-start rounded-3xl border border-border bg-card p-8 md:p-12">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <picture>
              <source srcSet="/founder.webp" type="image/webp" />
              <img
                src="/founder.jpg"
                alt="Abdullah Al Fahad Sarkar, founder of PopupGenix"
                width={576}
                height={720}
                loading="lazy"
                decoding="async"
                className="w-56 lg:w-full aspect-[4/5] rounded-3xl object-cover border border-border"
              />
            </picture>
            <div className="mt-5 text-xl font-bold text-foreground">Abdullah Al Fahad Sarkar</div>
            <div className="text-sm text-muted-foreground">Founder · AI and full-stack engineer</div>
            <div className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Rajshahi, Bangladesh
            </div>
            <a
              href="https://github.com/shahed1475?utm_source=popupgenix&utm_medium=about"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-primary/40 hover:decoration-primary"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          </div>

          <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
            <p>
              I'm Fahad. I started PopupGenix in 2024 after earning a Bachelor of Engineering in Computer Science and
              Technology at Binjiang College of Nanjing University of Information Science and Technology. I build multi-agent AI systems and
              business automation with TypeScript, Python, n8n and the Claude API.
            </p>
            <p>
              PopupGenix exists for one job: making sure small businesses answer every customer, even after hours. I work
              with clinics in the UK and Europe and small businesses in the US, and I lead every project myself.
            </p>
            <p>
              The products I've built for PopupGenix are public on GitHub, so you can read the code before you talk to me.
            </p>
          </div>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {promises.map((p) => (
            <div key={p.title} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-lg font-bold text-foreground mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <a href="/demo/">
            <Button size="lg" className="group">
              Try the live demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
          <a href="/demo/voice/">
            <Button variant="outline" size="lg" className="group">
              Hear it answer a call
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
          <Link to="/contact">
            <Button variant="outline" size="lg" className="group">
              Talk to Fahad
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
