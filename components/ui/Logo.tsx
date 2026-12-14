type Tone = "onDark" | "onLight";

/**
 * Tanda Mallio: gantungan baju yang sekaligus membentuk tas belanja.
 * Digambar ulang dari vektor logo di aplikasi Mallio (res/drawable/logo_mallio.xml).
 */
export function LogoMark({
  tone = "onLight",
  className,
}: {
  tone?: Tone;
  className?: string;
}) {
  const main = tone === "onDark" ? "#FFFFFF" : "var(--color-primary)";
  return (
    <svg
      viewBox="-7 -7 114 116"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      strokeWidth={11}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        stroke={main}
        d="M34 21a16 16 0 1 1 23 8L13 54c-4.7 2.7-7 6.7-7 12v36"
      />
      <path stroke={main} d="M47 35l41 24c4 2.7 6 6.3 6 11v32" />
      <path stroke="var(--color-lilac)" d="M24 72l26 16 26-16" />
    </svg>
  );
}

/** Wordmark "Mallio" (Plus Jakarta Sans 800) dengan titik huruf i berwarna aksen. */
export function Wordmark({
  tone = "onLight",
  className = "",
}: {
  tone?: Tone;
  className?: string;
}) {
  const color = tone === "onDark" ? "text-white" : "text-plum-900";
  return (
    <span
      aria-hidden="true"
      className={`font-extrabold tracking-[-0.03em] leading-none ${color} ${className}`}
    >
      Mall
      <span className="relative inline-block">
        ı
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[0.06em] h-[0.2em] w-[0.2em] -translate-x-1/2 rounded-full bg-lilac"
        />
      </span>
      o
    </span>
  );
}

export function Logo({
  tone = "onLight",
  className = "",
  size = "md",
}: {
  tone?: Tone;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const s = {
    sm: { mark: "h-6 w-6", text: "text-[19px]" },
    md: { mark: "h-7 w-7", text: "text-[22px]" },
    lg: { mark: "h-9 w-9", text: "text-[28px]" },
  }[size];
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark tone={tone} className={s.mark} />
      <Wordmark tone={tone} className={s.text} />
      <span className="sr-only">Mallio</span>
    </span>
  );
}
