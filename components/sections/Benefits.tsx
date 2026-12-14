"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { IconReturn } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { GutterAnchor } from "@/components/ui/RouteAnchor";
import { useMediaQuery, useReducedMotionSafe } from "@/lib/motion";

const ITEMS = [
  { title: "Barang asli dari toko", text: "Diambil langsung dari stok toko brand di mall terdekat.", size: "S", string: 44 },
  { title: "Harga sama dengan di toko", text: "Kami nggak menaikkan harga barang.", size: "M", string: 70 },
  { title: "Tanpa retur", text: "Yang nggak cocok langsung dibawa balik petugas, saat itu juga.", size: "L", string: 52 },
  { title: "Petugas menunggu", text: "Kamu coba dengan tenang, petugas menunggu sampai selesai.", size: "XL", string: 80 },
];

/** bentuk tag baju: sudut atas dipotong */
const TAG_CLIP = "polygon(22% 0, 78% 0, 100% 15%, 100% 100%, 0 100%, 0 15%)";

function Hole() {
  return (
    <span
      aria-hidden="true"
      className="absolute left-1/2 top-[7%] h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-plum-900 ring-2 ring-lilac/60"
    />
  );
}

function Stitch() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-[7px] border-2 border-dashed border-lilac/70"
      style={{ clipPath: TAG_CLIP }}
    />
  );
}

function HangTag({
  item,
  index,
  reduced,
  canHover,
}: {
  item: (typeof ITEMS)[number];
  index: number;
  reduced: boolean;
  canHover: boolean;
}) {
  const [flipped, setFlipped] = useState(false);
  const isLeft = index % 2 === 0;

  const railRound = [
    isLeft ? "rounded-l-full" : "rounded-r-full",
    index === 0 ? "lg:rounded-l-full" : "lg:rounded-l-none",
    index === ITEMS.length - 1 ? "lg:rounded-r-full" : "lg:rounded-r-none",
  ].join(" ");

  const stringPx = item.string;

  return (
    <li className="relative px-1.5 pt-0 sm:px-3 lg:px-4">
      {/* potongan rel */}
      <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-[7px] bg-lilac ${railRound}`} />

      <motion.div
        className="relative mx-auto w-full max-w-[250px] origin-top"
        initial={reduced ? false : { y: -90, rotate: isLeft ? -10 : 10, opacity: 0 }}
        whileInView={{ y: 0, rotate: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{
          y: { type: "spring", stiffness: 140, damping: 14, delay: index * 0.08 },
          rotate: { type: "spring", stiffness: 70, damping: 5, delay: index * 0.08 + 0.1 },
          opacity: { duration: 0.3, delay: index * 0.08 },
        }}
      >
        {/* tali */}
        <span
          aria-hidden="true"
          className="mx-auto block w-[2px] bg-lilac/70"
          style={{ height: `calc(${stringPx}px * var(--s, 0.6) + 18px)` }}
        />

        {reduced ? (
          <div className="relative aspect-[5/7] w-full">
            <div className="absolute inset-0 bg-cream px-[11%] pb-[12%] pt-[30%]" style={{ clipPath: TAG_CLIP }}>
              <Stitch />
              <Hole />
              <h3 className="text-[17px] font-extrabold leading-tight tracking-[-0.02em] text-plum-900 sm:text-[22px]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-snug text-ink-60 sm:text-[16px]">{item.text}</p>
            </div>
          </div>
        ) : (
          <button
            type="button"
            aria-pressed={flipped}
            onClick={() => setFlipped((v) => !v)}
            onMouseEnter={canHover ? () => setFlipped(true) : undefined}
            onMouseLeave={canHover ? () => setFlipped(false) : undefined}
            className="group relative block aspect-[5/7] w-full text-left [perspective:900px]"
          >
            <motion.span
              className="relative block h-full w-full [transform-style:preserve-3d]"
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* depan */}
              <span
                className="absolute inset-0 flex flex-col justify-between bg-cream px-[11%] pb-[12%] pt-[30%] [backface-visibility:hidden]"
                style={{ clipPath: TAG_CLIP }}
              >
                <Stitch />
                <Hole />
                <span className="text-[19px] font-extrabold leading-[1.1] tracking-[-0.02em] text-plum-900 sm:text-[24px]">
                  {item.title}
                </span>
                <span className="flex items-end justify-between">
                  <IconReturn size={20} className="text-ink-60 transition-transform duration-500 group-hover:-rotate-45" />
                  <span aria-hidden="true" className="text-[22px] font-extrabold leading-none text-primary sm:text-[28px]">
                    {item.size}
                  </span>
                </span>
              </span>
              {/* belakang */}
              <span
                className="absolute inset-0 flex flex-col justify-center bg-lilac px-[11%] pb-[10%] pt-[26%] [backface-visibility:hidden] [transform:rotateY(180deg)]"
                style={{ clipPath: TAG_CLIP }}
              >
                <Hole />
                <span className="text-[15px] font-semibold leading-snug text-plum-900 sm:text-[18px]">{item.text}</span>
              </span>
            </motion.span>
          </button>
        )}
      </motion.div>
    </li>
  );
}

export function Benefits() {
  const reduced = useReducedMotionSafe();
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  return (
    <section id="keunggulan" data-tone="dark" className="relative bg-plum-900 py-28 text-white md:py-36">
      <GutterAnchor top="4.5rem" stop />
      <div className="container-site relative z-[2]">
        <Reveal as="h2" className="h-section text-white">
          Kenapa Mallio?
        </Reveal>

        <ul className="mt-14 grid grid-cols-2 gap-y-12 md:mt-20 lg:grid-cols-4 lg:gap-y-0 [--s:0.45] lg:[--s:1]">
          {ITEMS.map((item, i) => (
            <HangTag key={item.title} item={item} index={i} reduced={reduced} canHover={canHover} />
          ))}
        </ul>
      </div>
    </section>
  );
}
