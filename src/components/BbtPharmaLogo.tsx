export function BbtPharmaLogo({
  variant = "light-bg",
}: {
  variant?: "light-bg" | "dark-bg";
}) {
  const pillBorder =
    variant === "dark-bg"
      ? "border-white/25 text-white/90"
      : "border-brand-900/30 bg-brand-50/70 text-[#0D2B4A]";
  const taglineColor =
    variant === "dark-bg" ? "text-emerald-300" : "text-[#15803D]";
  const bbtColor = variant === "dark-bg" ? "text-white" : "text-[#1E5F9A]";

  return (
    <div className="inline-flex flex-col items-start gap-2 select-none">
      <div className="flex items-center gap-3.5">
        {/* Official BBT Pharma Green Rounded Cross */}
        <svg
          width="52"
          height="52"
          viewBox="0 0 56 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect x="20" y="4" width="16" height="48" rx="4" fill="#189A4B" />
          <rect x="4" y="20" width="48" height="16" rx="4" fill="#189A4B" />
        </svg>

        <div className="leading-none">
          <div
            className={`font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${bbtColor}`}
          >
            BBT
          </div>
          <div className="font-display text-lg font-extrabold tracking-wide text-[#00AFEF] sm:text-xl">
            PHARMA
          </div>
        </div>
      </div>

      <div
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-bold tracking-widest uppercase ${pillBorder}`}
      >
        <span>Chemist</span>
        <span aria-hidden="true">|</span>
        <span>Cosmetics</span>
        <span aria-hidden="true">|</span>
        <span>Drugs</span>
      </div>

      <p
        className={`text-[11px] font-bold tracking-wider uppercase ${taglineColor}`}
      >
        Quality Medicines, Trusted Care
      </p>
    </div>
  );
}
