"use client";

import Image from "next/image";
import { useState } from "react";

export type Screen = {
  /** nama file di public/app tanpa ekstensi, mis. "beranda" */
  file: string;
  /** nama layar untuk placeholder */
  label: string;
  alt: string;
};

/** ukuran asli screenshot di public/app (sudah di-crop tanpa status bar) */
const SHOT_W = 900;
const SHOT_H = 1742;

function ScreenImage({
  screen,
  eager,
  sizes,
  visible,
}: {
  screen: Screen;
  eager?: boolean;
  sizes: string;
  visible: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className="absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden={!visible}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-lilac-100 p-6 text-center">
          <span className="rounded-full border border-dashed border-primary/40 px-3 py-1 text-[13px] font-semibold text-primary">
            Screenshot
          </span>
          <span className="text-lg font-bold text-plum-900">{screen.label}</span>
          <span className="text-[13px] text-ink-60">public/app/{screen.file}.png</span>
        </div>
      ) : (
        <Image
          src={`/app/${screen.file}.png`}
          alt={screen.alt}
          width={SHOT_W}
          height={SHOT_H}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      )}
    </div>
  );
}

/**
 * Bingkai HP sederhana berisi screenshot asli aplikasi.
 * `screens` > 1 akan crossfade sesuai `active`.
 */
export function PhoneMockup({
  screens,
  active = 0,
  eager = false,
  sizes = "(min-width: 1024px) 320px, 70vw",
  className = "",
}: {
  screens: Screen[];
  active?: number;
  eager?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[13%/6.5%] bg-plum-950 p-[3.2%] shadow-[0_30px_60px_-30px_rgb(20_8_50/0.55)] ring-1 ring-white/10 ${className}`}
    >
      <div className="relative overflow-hidden rounded-[10.5%/5.2%] bg-white">
        {/* strip status bar + kamera (bingkai perangkat, bukan bagian app) */}
        <div className="relative bg-white" style={{ aspectRatio: "900 / 64" }}>
          <span className="absolute bottom-[22%] left-1/2 top-[22%] aspect-square -translate-x-1/2 rounded-full bg-plum-950" />
        </div>
        <div className="relative w-full" style={{ aspectRatio: `${SHOT_W} / ${SHOT_H}` }}>
          {screens.map((s, i) => (
            <ScreenImage
              key={s.file}
              screen={s}
              eager={eager && i === 0}
              sizes={sizes}
              visible={i === active}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
