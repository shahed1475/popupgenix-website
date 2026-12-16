import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import faq from "@/seo/homeFaq.json";

// Plain answers to the questions buyers ask first. The same file feeds the
// FAQPage structured data in scripts/prerender.mjs, so what search and AI
// engines read always matches what visitors see.
const HomeFaq = () => (
  <section id="faq" className="py-24 md:py-28">
    <div className="max-w-3xl mx-auto px-6 lg:px-12">
      <div className="text-center mb-12">
        <div className="eyebrow inline-flex items-center gap-2 mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Questions
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-foreground">Common questions</h2>
      </div>
      <Accordion type="single" collapsible className="w-full">
        {(faq as [string, string][]).map(([q, a], i) => (
          <AccordionItem key={q} value={`q${i}`} className="border-border">
            <AccordionTrigger className="text-left text-base md:text-lg font-semibold text-foreground">{q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default HomeFaq;
