import { useEffect, useState } from "react";
import { BrandMark } from "@/components/BrandMark";

// A scripted conversation that plays in the hero, so a visitor sees the AI
// front desk at work before reading a word. It calls no AI and sends nothing:
// every line is fixed below. The clinic is fictional and the card says so.
type Line = { from: "bot" | "visitor"; text: string };

const SCRIPT: Line[] = [
  { from: "bot", text: "Hi, I'm the AI assistant for Maple Street Dental. How can I help?" },
  { from: "visitor", text: "Do you take new patients? I have a chipped tooth." },
  { from: "bot", text: "Yes, we do. Is it painful or swollen right now?" },
  { from: "visitor", text: "A bit sore, not swollen." },
  { from: "bot", text: "Thanks. Can I take your name, phone number and the best time for a visit?" },
  { from: "visitor", text: "Sam Lee, 555 0142, tomorrow morning." },
  { from: "bot", text: "Got it, Sam. The team will call you by 9 AM to confirm a time." },
];

const STEP_MS = 1700;

export function HeroChatDemo() {
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [shown, setShown] = useState(reduce ? SCRIPT.length : 1);

  useEffect(() => {
    if (reduce) return;
    const t = window.setTimeout(() => setShown((n) => (n >= SCRIPT.length + 2 ? 1 : n + 1)), STEP_MS);
    return () => window.clearTimeout(t);
  }, [shown, reduce]);

  const done = shown >= SCRIPT.length;

  return (
    <figure
      className="w-full max-w-md mx-auto rounded-3xl border border-border bg-card shadow-elegant overflow-hidden"
      aria-label="Example conversation with a PopupGenix AI front desk for a fictional dental clinic"
    >
      <div className="flex items-center gap-3 border-b border-border px-5 py-4">
        <BrandMark className="h-8 w-8" title="" />
        <div className="min-w-0">
          <div className="text-sm font-semibold text-foreground">Maple Street Dental</div>
          <div className="text-xs text-muted-foreground">AI front desk · replies in seconds</div>
        </div>
        <span className="ml-auto rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
          Demo
        </span>
      </div>

      <div className="flex h-[22rem] flex-col justify-end gap-2.5 px-5 py-5" aria-live="off">
        {SCRIPT.slice(0, Math.min(shown, SCRIPT.length)).map((line, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-snug route-fade ${
              line.from === "bot"
                ? "self-start rounded-bl-md bg-secondary text-foreground"
                : "self-end rounded-br-md bg-primary text-primary-foreground"
            }`}
          >
            {line.text}
          </div>
        ))}
      </div>

      <div className="border-t border-border px-5 py-3 text-xs text-muted-foreground">
        {done ? (
          <span>
            <span className="font-semibold text-foreground">New enquiry sent to the clinic:</span> Sam Lee · new patient ·
            chipped tooth · tomorrow AM
          </span>
        ) : (
          <span>Fictional clinic. Every answer comes from information the clinic approves.</span>
        )}
      </div>
    </figure>
  );
}

export default HeroChatDemo;
