// PopupGenix mark: a cobalt chat bubble with a coral dot popping off its corner
// (a message arriving, answered). Colours are fixed brand colours, so the
// className only sets size; `text-*` classes no longer change it.
interface BrandMarkProps {
  className?: string;
  title?: string;
}

export function BrandMark({ className, title = "PopupGenix" }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label={title}>
      <path
        d="M8 6h20a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H15l-7 6v-6a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z"
        fill="#2B4EFF"
      />
      <rect x="9" y="14" width="16" height="3" rx="1.5" fill="#FFFFFF" />
      <rect x="9" y="20" width="10" height="3" rx="1.5" fill="#FFFFFF" />
      <circle cx="33" cy="7" r="5.5" fill="#FF5A3C" />
    </svg>
  );
}

// Lowercase wordmark in Sora, ink on light and white on dark.
export function BrandWordmark({ className }: { className?: string }) {
  return (
    <span className={className} style={{ fontFamily: "Sora, 'Inter Variable', Inter, system-ui, sans-serif", letterSpacing: "-0.02em" }}>
      <span className="text-[#14121C] dark:text-white">popupgenix</span>
    </span>
  );
}
