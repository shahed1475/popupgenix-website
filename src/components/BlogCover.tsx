import { Bot, Briefcase, Code2, Globe, Search, Sparkles, type LucideIcon } from "lucide-react";

import { BrandMark } from "@/components/BrandMark";

// Brand cover for a blog post, drawn in code so every article (old and new)
// carries the current PopupGenix look: Ink background, a cobalt glow, the
// coral dot and the chat-bubble logo. It replaces the WordPress featured
// images, which still carry the old green logo.

const ICONS: Record<string, LucideIcon> = {
  "ai & automation": Bot,
  "business tips": Briefcase,
  "custom software": Code2,
  "web development": Globe,
  "seo & visibility": Search,
};

// Small stable hash so each post gets its own (but always on-brand) layout.
function hash(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0;
  return Math.abs(h);
}

const GLOWS = [
  "radial-gradient(60% 80% at 85% 15%, rgba(43,78,255,0.55) 0%, rgba(43,78,255,0) 70%)",
  "radial-gradient(60% 80% at 15% 90%, rgba(43,78,255,0.5) 0%, rgba(43,78,255,0) 70%)",
  "radial-gradient(55% 75% at 80% 85%, rgba(43,78,255,0.5) 0%, rgba(43,78,255,0) 70%)",
];

interface BlogCoverProps {
  slug: string;
  category: string | null;
  className?: string;
  /** "lg" for the featured card, "md" for the grid. */
  size?: "lg" | "md";
}

export function BlogCover({ slug, category, className = "", size = "md" }: BlogCoverProps) {
  const h = hash(slug);
  const Icon = (category && ICONS[category.toLowerCase()]) || Sparkles;
  const glow = GLOWS[h % GLOWS.length];
  const lg = size === "lg";

  return (
    <div
      className={`${className} relative isolate overflow-hidden`}
      style={{ backgroundColor: "#14121C" }}
      aria-hidden="true"
    >
      {/* Cobalt glow and a faint dot grid */}
      <div className="absolute inset-0 -z-10" style={{ backgroundImage: glow }} />
      <div
        className="absolute inset-0 -z-10 opacity-[0.18]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage: "linear-gradient(180deg, transparent 0%, #000 35%, #000 70%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 35%, #000 70%, transparent 100%)",
        }}
      />

      {/* Large chat bubble with the coral dot, the brand motif */}
      <div
        className={`absolute ${lg ? "right-[8%] top-1/2 h-40 w-40 md:h-52 md:w-52" : "right-[9%] top-1/2 h-24 w-24 md:h-28 md:w-28"} -translate-y-1/2 transition-transform duration-500 group-hover:-translate-y-[54%]`}
      >
        <svg viewBox="0 0 40 40" className="h-full w-full">
          <path
            d="M8 6h20a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H15l-7 6v-6a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z"
            fill="#2B4EFF"
          />
          <circle cx="33" cy="7" r="5.5" fill="#FF5A3C" />
        </svg>
        <Icon
          className="absolute left-[40%] top-[42%] h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 text-white"
          strokeWidth={1.75}
        />
      </div>

      {/* Category chip, top left */}
      {category && (
        <span
          className={`absolute left-5 top-5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-semibold uppercase tracking-wider text-white/90 backdrop-blur-sm ${
            lg ? "text-xs md:left-7 md:top-7" : "text-[11px]"
          }`}
        >
          {category}
        </span>
      )}

      {/* Logo, bottom left */}
      <div className={`absolute bottom-5 left-5 flex items-center gap-2 ${lg ? "md:bottom-7 md:left-7" : ""}`}>
        <BrandMark className={lg ? "h-7 w-7" : "h-6 w-6"} />
        <span
          className={`font-semibold text-white ${lg ? "text-base" : "text-sm"}`}
          style={{ fontFamily: "Sora, 'Inter Variable', Inter, system-ui, sans-serif", letterSpacing: "-0.02em" }}
        >
          popupgenix
        </span>
      </div>
    </div>
  );
}

export default BlogCover;
