import { Bot, Database, FileSignature, LogOut } from "lucide-react";

// What we promise about the messages your customers send. Plain words, and
// only what PopupGenix actually does: every line here is a commitment.
const items = [
  {
    icon: Bot,
    title: "It says it's an AI",
    body: "Every conversation starts by telling the visitor they are talking to your AI assistant. It never pretends to be a person.",
  },
  {
    icon: Database,
    title: "It collects only what you need",
    body: "A name, a way to reach them, a preferred time and a short reason. No medical history, card details or ID numbers in chat.",
  },
  {
    icon: FileSignature,
    title: "It's covered in writing",
    body: "UK and EU clients get a data processing agreement. US healthcare projects are scoped around HIPAA before anything goes live.",
  },
  {
    icon: LogOut,
    title: "You keep your data",
    body: "Enquiries go to your inbox, sheet or CRM. If you leave, you export everything and we delete our copies.",
  },
];

const DataPromise = () => (
  <section id="data" className="py-24 md:py-28 bg-secondary/30">
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <div className="eyebrow inline-flex items-center gap-2 mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Your customers' data
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-5 text-foreground">
          How we handle what your customers type
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Your customers trust you with their details. Here is exactly how your assistant looks after them.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((it) => (
          <div key={it.title} className="rounded-2xl border border-border bg-card p-6">
            <it.icon className="w-6 h-6 text-primary mb-4" aria-hidden="true" />
            <h3 className="text-lg font-bold text-foreground mb-2">{it.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{it.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default DataPromise;
