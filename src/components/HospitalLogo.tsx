import Image from "next/image";

interface HospitalLogoProps {
  hospitalName?: string;
  locality?: string;
  logoUrl?: string;
  variant?: "dark" | "light";
  compact?: boolean;
}

export function HospitalLogo({
  hospitalName = "BBT Healthcare",
  locality = "Hebbagodi, Bengaluru",
  logoUrl,
  variant = "dark",
  compact = false,
}: HospitalLogoProps) {
  const src = logoUrl?.trim() || "/images/bbt-logo.png";

  if (variant === "light") {
    return (
      <div className="inline-flex items-center gap-3 select-none">
        <div className="inline-flex items-center rounded-2xl bg-white px-3.5 py-2 shadow-sm ring-1 ring-white/20">
          <Image
            src={src}
            alt={`${hospitalName} — Care. Compassion. Commitment.`}
            width={168}
            height={72}
            className={compact ? "h-9 w-auto object-contain" : "h-11 w-auto object-contain"}
            priority
          />
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <Image
        src={src}
        alt={`${hospitalName} — ${locality} — Care. Compassion. Commitment.`}
        width={168}
        height={72}
        className={compact ? "h-10 w-auto object-contain" : "h-11 w-auto object-contain sm:h-12"}
        priority
      />
    </div>
  );
}
