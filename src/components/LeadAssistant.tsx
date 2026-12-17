import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { m } from "framer-motion";
import { ArrowRight, Clock, Inbox, MessageCircle, Wrench } from "lucide-react";
import { BOOKING_URL } from "@/lib/booking";

const benefits = [
  {
    icon: Clock,
    title: "Answers 24/7",
    description: "Your assistant replies to common questions about prices, opening hours and bookings, even at night.",
  },
  {
    icon: Inbox,
    title: "Every lead captured",
    description: "Name, phone and what they need, saved to a Google Sheet and sent to your email or WhatsApp.",
  },
  {
    icon: MessageCircle,
    title: "Trained on your business",
    description: "We set it up with your own services, prices and tone of voice, and you approve it before launch.",
  },
  {
    icon: Wrench,
    title: "No tech work for you",
    description: "We build it, test it and look after it, so you can focus on your customers.",
  },
];

const steps = [
  "A free 15-minute call to learn about your business.",
  "We build your assistant and show you a working demo within 3 days.",
  "You approve it, and we put it live on your website and pages.",
  "Each week you get a short report of the leads it caught.",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const LeadAssistant = () => {
  return (
    <section id="lead-assistant" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.35em] text-muted-foreground mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            AI Lead Assistant
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 text-foreground">
            Turn every message into a lead
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Customers message you on your website, Facebook and WhatsApp at all hours. A slow reply sends them to a competitor. Your PopupGenix assistant replies in seconds and makes sure no enquiry is lost.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {benefits.map((b, i) => (
            <m.div
              key={b.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "0px 0px 15% 0px" }}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <b.icon className="w-6 h-6 text-primary mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">{b.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.description}</p>
            </m.div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-black tracking-tight text-foreground mb-8 text-center">
            How it works
          </h3>
          <ol className="space-y-4 mb-12">
            {steps.map((step, i) => (
              <li key={step} className="flex items-start gap-4 rounded-xl border border-border bg-card p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                  {i + 1}
                </span>
                <span className="text-foreground pt-1">{step}</span>
              </li>
            ))}
          </ol>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button variant="hero" size="xl" className="group w-full sm:w-auto">
                Book a Free 15-Minute Call
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <Link to="/pricing" className="w-full sm:w-auto">
              <Button variant="outline" size="xl" className="w-full sm:w-auto">
                See Pricing
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadAssistant;
