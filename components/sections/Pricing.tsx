"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { IconCheck } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { GutterAnchor } from "@/components/ui/RouteAnchor";
import { useReducedMotionSafe } from "@/lib/motion";

function Row({ left, right, className = "" }: { left: React.ReactNode; right: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 ${className}`}>
      <span>{left}</span>
      <span className="num shrink-0 text-right">{right}</span>
    </div>
  );
}

function Receipt() {
  const reduced = useReducedMotionSafe();
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true, amount: 0.3 });
  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      {/* mulut mesin kasir */}
      <div aria-hidden="true" className="relative z-[3] mx-[-14px] h-5 rounded-full bg-plum-900 shadow-[inset_0_-4px_0_rgb(0_0_0/0.35)]" />
      <div ref={box} className="relative -mt-2.5 overflow-hidden px-1 pb-6">
        <motion.div
          initial={reduced ? false : { y: "-102%" }}
          animate={inView || reduced ? { y: "0%" } : undefined}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="drop-shadow-[0_14px_22px_rgb(30_18_64/0.14)]"
        >
          <div aria-hidden="true" className="receipt-teeth mt-3 rotate-180" />
          <div className="bg-white px-7 pb-6 pt-7 text-[15px] text-ink sm:px-8 sm:text-[16px]">
            <div className="flex flex-col items-center gap-1 text-center">
              <Logo size="sm" />
              <span className="text-[13px] font-semibold text-ink-60">Tangerang City Mall</span>
            </div>

            <div aria-hidden="true" className="my-5 border-t-2 border-dashed border-ink/15" />

            <div className="flex flex-col gap-3">
              <Row left="Kemeja Oxford · M" right="Rp349.000" />
              <Row
                left={
                  <span className="flex flex-wrap items-center gap-2">
                    Ongkos antar
                    <span
                      className="bg-tag py-0.5 pl-2.5 pr-2 text-[11px] font-bold leading-tight text-plum-900"
                      style={{ clipPath: "polygon(5px 0,100% 0,100% 100%,5px 100%,0 50%)" }}
                    >
                      Pesanan pertama
                    </span>
                  </span>
                }
                right={
                  <span className="flex items-baseline gap-2">
                    <s className="font-semibold text-ink-60">Rp15.000</s>
                    <span className="font-extrabold text-primary">Rp0</span>
                  </span>
                }
              />
            </div>

            <div aria-hidden="true" className="my-5 border-t-2 border-dashed border-ink/15" />

            <Row
              className="text-[19px] font-extrabold text-plum-900 sm:text-[21px]"
              left="Total"
              right="Rp349.000"
            />

            <p className="mt-6 text-center text-[12.5px] leading-snug text-ink-60">
              Harga barang sama dengan di toko · Ongkir berikutnya Rp15.000
            </p>
          </div>
          <div aria-hidden="true" className="receipt-teeth" />
        </motion.div>
      </div>
      <p className="text-center text-[13px] text-ink-60">Contoh harga untuk ilustrasi.</p>
    </div>
  );
}

const POINTS = ["Harga barang = harga di toko.", "Ongkos antar Rp15.000 per pesanan.", "Pesanan pertama gratis ongkir."];

export function Pricing() {
  return (
    <section id="harga" className="relative bg-cream py-28 md:py-36">
      <GutterAnchor top="4.5rem" stop />
      <div className="container-site relative z-[2]">
        <Reveal as="h2" className="h-section max-w-[16ch] text-plum-900">
          Harganya jelas, nggak ada biaya aneh.
        </Reveal>

        <div className="mt-14 grid items-center gap-14 md:mt-20 lg:grid-cols-2 lg:gap-20">
          <Receipt />
          <ul className="flex flex-col gap-7">
            {POINTS.map((p, i) => (
              <Reveal as="li" key={p} delay={0.1 + i * 0.08} className="flex items-start gap-4">
                <IconCheck size={28} className="mt-1 shrink-0 text-primary md:mt-1.5" />
                <span className="text-[22px] font-bold leading-snug tracking-[-0.015em] text-plum-900 md:text-[28px]">{p}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
