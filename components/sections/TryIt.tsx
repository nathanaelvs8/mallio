"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { GutterAnchor } from "@/components/ui/RouteAnchor";
import { EASE, useReducedMotionSafe } from "@/lib/motion";

const SIZES = ["S", "M", "L", "XL"] as const;
type Size = (typeof SIZES)[number];
type Phase = "idle" | "trying" | "result";
type Piece = { id: number; dx: number; dy: number; rot: number; kind: "square" | "tag"; delay: number };

function Shirt({ size }: { size: Size | null }) {
  return (
    <svg viewBox="0 0 240 260" className="h-auto w-full" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* gantungan */}
      <path d="M120 30 C120 22 112 20 112 12 C112 5 128 5 128 12" stroke="var(--color-plum-900)" strokeWidth={3} />
      <path d="M120 30 L58 56 M120 30 L182 56" stroke="var(--color-plum-900)" strokeWidth={3} />
      {/* badan kemeja */}
      <path
        d="M94 44 L60 56 L22 88 L42 128 L62 115 V240 Q62 247 69 247 H171 Q178 247 178 240 V115 L198 128 L218 88 L180 56 L146 44 L132 50 Q120 54 108 50 Z"
        fill="white"
        stroke="var(--color-primary)"
        strokeWidth={2.5}
      />
      {/* kerah */}
      <path d="M94 44 L108 72 L120 56 L132 72 L146 44" fill="#F1ECFB" stroke="var(--color-primary)" strokeWidth={2.5} />
      {/* kancing & plaket */}
      <path d="M120 58 V247" stroke="var(--color-primary)" strokeWidth={2} />
      {[96, 132, 168, 204].map((y) => (
        <circle key={y} cx={126} cy={y} r={2.6} fill="var(--color-primary)" />
      ))}
      {/* saku */}
      <path d="M140 100 H166 V124 Q153 130 140 124 Z" stroke="var(--color-primary)" strokeWidth={2} />
      {/* manset */}
      <path d="M30 104 L50 94 M206 104 L190 94" stroke="var(--color-primary)" strokeWidth={2} />
      {/* jahitan */}
      <path d="M70 236 H170" stroke="var(--color-lilac)" strokeWidth={2} strokeDasharray="3 5" />
      {/* tag ukuran di kerah */}
      {size && (
        <g>
          <path d="M108 72 L100 88" stroke="var(--color-plum-900)" strokeWidth={1.5} />
          <rect x={84} y={88} width={30} height={22} rx={3} fill="var(--color-lilac)" />
          <text x={99} y={104} textAnchor="middle" fontSize={13} fontWeight={800} fill="var(--color-plum-900)">
            {size}
          </text>
        </g>
      )}
    </svg>
  );
}

export function TryIt() {
  const [selected, setSelected] = useState<Size[]>(["M", "L"]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [pieces, setPieces] = useState<Piece[]>([]);
  const reduced = useReducedMotionSafe();
  const timer = useRef<number | undefined>(undefined);

  const ordered = SIZES.filter((s) => selected.includes(s));
  const winner: Size | null = ordered.includes("M") ? "M" : (ordered[0] ?? null);
  const n = ordered.length;
  const locked = phase !== "idle";

  const toggle = (s: Size) => {
    if (locked) return;
    setSelected((prev) => {
      if (prev.includes(s)) return prev.length === 1 ? prev : prev.filter((x) => x !== s);
      return [...prev, s];
    });
  };

  const tryOn = () => {
    if (!winner) return;
    if (reduced) {
      setPhase("result");
      return;
    }
    setPhase("trying");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setPhase("result");
      setPieces(
        Array.from({ length: 26 }, (_, i) => ({
          id: Date.now() + i,
          dx: (Math.random() - 0.5) * 300,
          dy: -70 - Math.random() * 150,
          rot: (Math.random() - 0.5) * 540,
          kind: i % 3 === 0 ? "tag" : "square",
          delay: Math.random() * 0.12,
        })),
      );
    }, 650);
  };

  const reset = () => {
    window.clearTimeout(timer.current);
    setPhase("idle");
    setPieces([]);
  };

  return (
    <section id="coba" className="relative bg-lilac-100 py-28 md:py-36">
      <GutterAnchor top="4.5rem" stop />
      <div className="container-site relative z-[2]">
        <Reveal as="h2" className="h-section max-w-[15ch] text-plum-900">
          Coba sendiri, nggak perlu ke mall.
        </Reveal>

        <Reveal className="mx-auto mt-12 flex max-w-xl flex-col items-center md:mt-16" delay={0.1}>
          {/* rel gantungan */}
          <div className="relative w-full">
            <span aria-hidden="true" className="absolute inset-x-[6%] top-[3px] h-[6px] rounded-full bg-plum-900" />
            <motion.div
              className="relative mx-auto w-[min(72vw,320px)] origin-top pt-1"
              animate={
                phase === "trying"
                  ? { scale: [1, 1.07, 1.05], rotate: [0, -2, 1.5, 0] }
                  : { scale: 1, rotate: 0 }
              }
              transition={{ duration: 0.65, ease: EASE }}
            >
              <Shirt size={phase === "result" ? winner : null} />
            </motion.div>
          </div>

          {/* pilihan ukuran */}
          <div className="relative mt-10 w-full">
            <p id="label-ukuran" className="mb-4 text-center text-[14px] font-semibold text-ink-60">
              Pilih ukuran (boleh lebih dari satu)
            </p>
            <div role="group" aria-labelledby="label-ukuran" className="relative mx-auto flex w-fit gap-3 sm:gap-4">
              {SIZES.map((s) => {
                const on = selected.includes(s);
                const isWinner = phase === "result" && s === winner;
                const goesBack = phase === "result" && on && s !== winner;
                const dimmed = phase === "result" && !on;
                return (
                  <div key={s} className="relative">
                    <motion.button
                      type="button"
                      aria-pressed={on}
                      aria-disabled={locked || undefined}
                      onClick={() => toggle(s)}
                      animate={
                        goesBack
                          ? { x: 18, y: 10, opacity: 0.4, rotate: 8 }
                          : { x: 0, y: 0, opacity: dimmed ? 0.35 : 1, rotate: 0 }
                      }
                      transition={{ duration: 0.6, ease: EASE, delay: goesBack ? 0.15 : 0 }}
                      className={`flex h-14 w-15 items-center justify-center rounded-2xl text-[18px] font-extrabold transition-colors sm:w-17 ${
                        on
                          ? "bg-primary text-white"
                          : "bg-white text-plum-900 ring-1 ring-primary/25 ring-inset hover:ring-primary/60"
                      } ${locked ? "cursor-default" : "cursor-pointer"}`}
                    >
                      <span className="sr-only">Ukuran </span>
                      {s}
                    </motion.button>

                    <AnimatePresence>
                      {isWinner && (
                        <motion.span
                          key="pas"
                          initial={{ opacity: 0, y: 10, rotate: -12, scale: 0.6 }}
                          animate={{ opacity: 1, y: 0, rotate: -8, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ type: "spring", stiffness: 420, damping: 16 }}
                          className="absolute -right-5 -top-6 rounded-r-md bg-tag py-1 pl-3.5 pr-2.5 text-[15px] font-extrabold leading-tight text-plum-900"
                          style={{ clipPath: "polygon(8px 0,100% 0,100% 100%,8px 100%,0 50%)" }}
                        >
                          Pas!
                        </motion.span>
                      )}
                      {goesBack && (
                        <motion.span
                          key="balik"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.4, delay: 0.35 }}
                          className="absolute left-1/2 top-full mt-4 w-max -translate-x-1/2 text-center text-[12px] font-semibold leading-tight text-ink-60"
                        >
                          Dibawa
                          <br />
                          balik
                        </motion.span>
                      )}
                    </AnimatePresence>

                    {/* konfeti kecil dari ukuran yang pas (maks 26 partikel) */}
                    {isWinner && pieces.length > 0 && (
                      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2">
                        {pieces.map((p) => (
                          <motion.span
                            key={p.id}
                            className={`absolute block ${p.kind === "tag" ? "h-[8px] w-[12px] bg-tag" : "h-[7px] w-[7px] bg-primary"}`}
                            style={p.kind === "tag" ? { clipPath: "polygon(3px 0,100% 0,100% 100%,3px 100%,0 50%)" } : undefined}
                            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                            animate={{
                              x: [0, p.dx * 0.8, p.dx],
                              y: [0, p.dy, p.dy + 170],
                              opacity: [1, 1, 0],
                              rotate: p.rot,
                            }}
                            transition={{ duration: 1.5, ease: "easeOut", delay: p.delay, times: [0, 0.4, 1] }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center">
            {phase === "result" ? (
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-13 items-center rounded-full bg-white px-7 text-[17px] font-bold text-plum-900 ring-1 ring-primary/25 ring-inset transition-colors hover:ring-primary"
              >
                Ulangi
              </button>
            ) : (
              <button
                type="button"
                onClick={tryOn}
                disabled={phase === "trying"}
                className="inline-flex min-h-13 items-center rounded-full bg-primary px-7 text-[17px] font-bold text-white transition-colors hover:bg-plum-900 disabled:opacity-70"
              >
                Coba sekarang
              </button>
            )}

            <div aria-live="polite" className="mt-6 min-h-[3.5em] text-center">
              <AnimatePresence mode="wait">
                {phase === "result" && (
                  <motion.p
                    key={n}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.3 }}
                    className="max-w-[30ch] text-[20px] font-bold leading-snug text-plum-900 md:text-[22px]"
                  >
                    {n === 1
                      ? "Kalau pas, bayar. Kalau nggak, kami bawa balik."
                      : `Coba ${n} ukuran, bayar 1. Sisanya kami bawa balik ke toko.`}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
