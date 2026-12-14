"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { GutterAnchor, RouteAnchor } from "@/components/ui/RouteAnchor";
import { useReducedMotionSafe } from "@/lib/motion";

const W = 520;
const H = 460;
const ENTRY = { x: 0, y: 96 };
const PIN = { x: 312, y: 214 };
const EXIT = { x: 260, y: H };
const ROUTE = `M${ENTRY.x} ${ENTRY.y} H150 C180 96 190 110 196 140 L210 196 C214 210 226 214 240 214 H${PIN.x} M${PIN.x} ${PIN.y} V300 C312 330 300 340 280 350 C262 360 260 380 ${EXIT.x} 410 V${EXIT.y}`;

const BLOCKS = [
  [40, 20, 90, 54], [150, 20, 120, 50], [300, 20, 90, 70], [410, 30, 90, 60],
  [30, 130, 110, 70], [240, 120, 120, 66], [390, 120, 110, 70],
  [40, 230, 120, 80], [340, 240, 160, 70],
  [30, 340, 130, 90], [180, 380, 60, 60], [330, 360, 170, 76],
];

function Pin({
  x,
  y,
  label,
  muted = false,
  side = "right",
}: {
  x: number;
  y: number;
  label: string;
  muted?: boolean;
  side?: "top" | "right";
}) {
  const color = muted ? "#B9B4C4" : "var(--color-primary)";
  const lw = label.length * 9.6 + 26;
  const gap = muted ? 16 : 22;
  const lx = side === "right" ? x + gap : x - lw / 2 + 24;
  const ly = side === "right" ? y - 17 : y - 62;
  return (
    <g>
      {!muted && (
        <circle cx={x} cy={y} r={14} fill="var(--color-primary)" className="pulse-ring" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
      )}
      <circle cx={x} cy={y} r={muted ? 9 : 13} fill={color} stroke="white" strokeWidth={4} />
      <g transform={`translate(${lx} ${ly})`}>
        <rect width={lw} height={34} rx={17} fill="white" stroke={muted ? "#DAD6E0" : "var(--color-primary)"} strokeWidth={1.5} />
        <text x={lw / 2} y={22.5} textAnchor="middle" fontSize={16} fontWeight={700} fill={muted ? "#6B6577" : "var(--color-plum-900)"}>
          {label}
        </text>
      </g>
    </g>
  );
}

function CityMap() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.62", "end 0.62"] });
  const pathLength = useTransform(scrollYProgress, (v) => (reduced ? 1 : v));

  return (
    <div ref={ref} className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full"
        role="img"
        aria-label="Peta ilustrasi Kota Tangerang dengan titik Tangerang City Mall dan dua titik rencana berikutnya"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width={W} height={H} rx={32} fill="var(--color-lilac-100)" />
        {/* sungai */}
        <path d="M110 0 C90 80 150 140 120 220 C95 290 40 330 70 460" stroke="#DCCFF5" strokeWidth={30} />
        {/* blok bangunan */}
        {BLOCKS.map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx={10} fill="white" fillOpacity={0.75} />
        ))}
        {/* jalan */}
        <g stroke="white" strokeWidth={14}>
          <path d="M0 96 H520" />
          <path d="M0 214 H520" />
          <path d="M0 330 H520" />
          <path d="M196 0 V460" />
          <path d="M312 0 V460" />
          <path d="M430 96 L520 40" />
        </g>
        <g stroke="var(--color-lilac)" strokeOpacity={0.55} strokeWidth={1.5} strokeDasharray="6 8">
          <path d="M0 214 H520" />
          <path d="M312 0 V460" />
        </g>
        {/* rute */}
        <path d={ROUTE} stroke="var(--color-primary)" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="1 9" />
        <motion.path
          d={ROUTE}
          stroke="var(--color-primary)"
          strokeWidth={4}
          style={{ pathLength }}
        />
        <Pin x={110} y={400} label="Segera" muted />
        <Pin x={404} y={58} label="Segera" muted />
        <Pin x={PIN.x} y={PIN.y} label="Tangerang City Mall" side="top" />
      </svg>
      {/* sambungan ke jalur utama halaman */}
      <RouteAnchor gap style={{ left: 0, top: `${(ENTRY.y / H) * 100}%` }} />
      <RouteAnchor style={{ left: `${(EXIT.x / W) * 100}%`, top: "100%" }} />
    </div>
  );
}

export function Area() {
  return (
    <section id="area" className="relative bg-cream pb-20 pt-28 md:pb-28 md:pt-36">
      <GutterAnchor top="4.5rem" stop />
      <div className="container-site relative z-[2]">
        <Reveal as="h2" className="h-section text-plum-900">
          Mulai dari sini.
        </Reveal>
        <div className="mt-12 grid items-end gap-12 md:mt-16 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <Reveal className="lg:order-2 lg:pb-24">
            <p className="text-body text-[19px] text-ink-60 md:text-[21px]">
              Kami mulai dari area sekitar <strong className="font-bold text-plum-900">Tangerang City Mall</strong>, Kota
              Tangerang. Setelah berjalan baik, kami lanjut ke mall berikutnya.
            </p>
          </Reveal>
          <Reveal className="lg:order-1" delay={0.1}>
            <CityMap />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
