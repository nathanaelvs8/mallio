"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { GutterAnchor } from "@/components/ui/RouteAnchor";
import { useReducedMotionSafe } from "@/lib/motion";

const BOXES = [
  { x: 34, y: 152, w: 118, h: 66, r: -2 },
  { x: 162, y: 160, w: 104, h: 58, r: 1.5 },
  { x: 62, y: 98, w: 100, h: 54, r: 3 },
  { x: 168, y: 112, w: 84, h: 48, r: -4 },
  { x: 108, y: 56, w: 86, h: 44, r: 6 },
];

function Box({
  b,
  i,
  progress,
  reduced,
}: {
  b: (typeof BOXES)[number];
  i: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const start = i * 0.15;
  const y = useTransform(progress, [start, start + 0.22], [-240, 0], { clamp: true });
  const opacity = useTransform(progress, [start, start + 0.06], [0, 1], { clamp: true });
  const cx = b.x + b.w / 2;
  const cy = b.y + b.h / 2;
  return (
    <motion.g style={reduced ? undefined : { y, opacity }}>
      <g transform={`rotate(${b.r} ${cx} ${cy})`}>
        <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={4} fill="#F1ECFB" stroke="var(--color-primary)" strokeWidth={2} />
        {/* lakban */}
        <path d={`M${cx - 9} ${b.y} V${b.y + b.h * 0.42} M${cx + 9} ${b.y} V${b.y + b.h * 0.42}`} stroke="var(--color-lilac)" strokeWidth={2} strokeLinecap="round" />
        <path d={`M${b.x} ${b.y + 10} H${b.x + b.w}`} stroke="var(--color-primary)" strokeOpacity={0.35} strokeWidth={1.5} />
        {/* label retur */}
        <rect x={b.x + 10} y={b.y + b.h - 22} width={40} height={13} rx={2} fill="white" stroke="var(--color-primary)" strokeWidth={1.25} />
        <text x={b.x + 30} y={b.y + b.h - 12.5} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="var(--color-primary)">
          Retur
        </text>
      </g>
    </motion.g>
  );
}

function ReturnBoxes() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.5"] });
  return (
    <div ref={ref}>
    <svg
      viewBox="0 0 300 230"
      className="h-auto w-full max-w-[340px]"
      role="img"
      aria-label="Ilustrasi tumpukan kardus retur yang terus bertambah"
    >
      <path d="M10 220 H290" stroke="var(--color-ink-60)" strokeOpacity={0.35} strokeWidth={2} strokeLinecap="round" strokeDasharray="2 8" />
      {BOXES.map((b, i) => (
        <Box key={i} b={b} i={i} progress={scrollYProgress} reduced={reduced} />
      ))}
    </svg>
    </div>
  );
}

function MallClock() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const spin = inView ? "" : "paused";
  const hand = {
    transformBox: "view-box" as const,
    transformOrigin: "150px 82px",
  };
  return (
    <svg
      ref={ref}
      viewBox="0 0 300 230"
      className="h-auto w-full max-w-[340px]"
      role="img"
      aria-label="Ilustrasi jam yang berputar cepat di atas gedung mall"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* gedung mall */}
      <path d="M30 220 V150 H270 V220" stroke="var(--color-primary)" strokeWidth={2} fill="#F1ECFB" />
      <path d="M22 150 H278" stroke="var(--color-primary)" strokeWidth={2} />
      <path d="M60 150 V220 M100 150 V220 M200 150 V220 M240 150 V220" stroke="var(--color-primary)" strokeOpacity={0.3} strokeWidth={1.5} />
      <path d="M128 220 V184 H172 V220" stroke="var(--color-primary)" strokeWidth={2} fill="white" />
      <path d="M150 184 V220" stroke="var(--color-primary)" strokeWidth={1.5} />
      <path d="M10 220 H290" stroke="var(--color-ink-60)" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="2 8" />
      {/* tiang jam */}
      <path d="M150 128 V150" stroke="var(--color-primary)" strokeWidth={2} />
      {/* jam */}
      <circle cx={150} cy={82} r={48} fill="white" stroke="var(--color-primary)" strokeWidth={2.5} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const r1 = i % 3 === 0 ? 36 : 39;
        const p = (r: number) => `${(150 + Math.sin(a) * r).toFixed(2)} ${(82 - Math.cos(a) * r).toFixed(2)}`;
        return (
          <path
            key={i}
            d={`M${p(r1)} L${p(42)}`}
            stroke="var(--color-primary)"
            strokeWidth={i % 3 === 0 ? 2.5 : 1.5}
          />
        );
      })}
      <g className={`spin-slow ${spin}`} style={hand}>
        <path d="M150 82 V58" stroke="var(--color-plum-900)" strokeWidth={3.5} />
      </g>
      <g className={`spin-fast ${spin}`} style={hand}>
        <path d="M150 82 V46" stroke="var(--color-primary)" strokeWidth={2.5} />
      </g>
      <circle cx={150} cy={82} r={3.5} fill="var(--color-plum-900)" />
    </svg>
  );
}

function Counter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotionSafe();
  const value = useMotionValue(0);
  const text = useTransform(value, (v) => `${Math.round(v)}%`);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      value.set(58);
      return;
    }
    const controls = animate(value, 58, { duration: 1.6, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, reduced, value]);

  return (
    <div ref={ref} className="mx-auto mt-24 max-w-3xl text-center md:mt-32">
      <p className="num text-[clamp(96px,18vw,200px)] leading-[0.9] tracking-[-0.04em] text-primary">
        <span className="sr-only">58%</span>
        <motion.span aria-hidden="true">{text}</motion.span>
      </p>
      <p className="mx-auto mt-5 max-w-[34ch] text-[19px] font-semibold leading-snug text-plum-900 md:text-[22px]">
        pembeli yang mengembalikan barang beralasan ukurannya tidak sesuai.
      </p>
      <p className="mt-4 text-[13px] text-ink-60">Sumber: Akeneo, 2025 Consumer Returns Report</p>
    </div>
  );
}

export function Problem() {
  return (
    <section id="masalah" className="relative bg-cream py-28 md:py-36">
      <GutterAnchor top="4.5rem" stop />
      <div className="container-site relative z-[2]">
        <Reveal as="h2" className="h-section max-w-[17ch] text-plum-900">
          Dua pilihan, <span className="whitespace-nowrap">dua-duanya</span> bikin capek.
        </Reveal>

        <div className="relative mt-14 grid gap-16 md:mt-20 md:grid-cols-2 md:gap-0">
          {/* garis jahitan pemisah */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 top-0 hidden border-l-2 border-dashed border-lilac md:block"
          />
          <Reveal className="md:pr-16">
            <ReturnBoxes />
            <h3 className="mt-8 text-[26px] font-bold tracking-[-0.02em] text-plum-900 md:text-[30px]">
              Belanja online
            </h3>
            <p className="text-body mt-3 text-ink-60">
              Ukurannya nggak pas, terus harus ribet retur: bungkus ulang, kirim balik, nunggu
              uangnya kembali.
            </p>
          </Reveal>
          <Reveal className="md:pl-16" delay={0.12}>
            <MallClock />
            <h3 className="mt-8 text-[26px] font-bold tracking-[-0.02em] text-plum-900 md:text-[30px]">
              Datang ke mall
            </h3>
            <p className="text-body mt-3 text-ink-60">
              Setengah hari habis di jalan, cari parkir, dan keluar-masuk toko cuma buat cari
              satu ukuran.
            </p>
          </Reveal>
        </div>

        <Counter />
      </div>
    </section>
  );
}
