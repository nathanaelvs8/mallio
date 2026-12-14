"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneMockup, type Screen } from "@/components/ui/PhoneMockup";
import { Reveal } from "@/components/ui/Reveal";
import { GutterAnchor, RouteAnchor } from "@/components/ui/RouteAnchor";

const SCREENS: Record<string, Screen> = {
  katalog: {
    file: "katalog",
    label: "Katalog",
    alt: "Layar katalog toko Urbanwear di aplikasi Mallio: jaket, kaos, kemeja, dan celana",
  },
  "detail-produk": {
    file: "detail-produk",
    label: "Detail produk",
    alt: "Layar detail Oxford Shirt Regular Fit dengan ukuran M dan L dipilih sekaligus",
  },
  "lacak-petugas": {
    file: "lacak-petugas",
    label: "Lacak petugas",
    alt: "Layar lacak pesanan: petugas Mallio menuju lokasi, lengkap dengan tombol chat dan telepon",
  },
  "sesi-coba": {
    file: "sesi-coba",
    label: "Sesi coba",
    alt: "Layar sesi coba dengan sisa waktu 28 menit: ukuran M diambil, ukuran L dikembalikan",
  },
  pembayaran: {
    file: "pembayaran",
    label: "Pembayaran",
    alt: "Layar pembayaran: hanya barang yang diambil dibayar, satu barang dikembalikan ke toko",
  },
  selesai: {
    file: "selesai",
    label: "Pesanan selesai",
    alt: "Layar pesanan selesai dengan ringkasan barang dibeli dan barang dikembalikan",
  },
};

const STEPS = [
  {
    title: "Pilih",
    text: "Pilih baju atau sepatu dari toko brand di mall. Boleh ambil beberapa ukuran sekaligus.",
    screens: ["katalog", "detail-produk"],
  },
  {
    title: "Diantar",
    text: "Petugas Mallio mengambil barangnya langsung di toko, membayarnya dulu, lalu mengantar ke rumahmu. Kamu bisa lacak posisinya dan chat langsung dari aplikasi.",
    screens: ["lacak-petugas"],
  },
  {
    title: "Coba ±30 menit",
    text: "Coba dengan santai. Petugas menunggu sampai kamu selesai.",
    screens: ["sesi-coba"],
  },
  {
    title: "Bayar yang pas",
    text: "Bayar hanya barang yang cocok. Sisanya langsung dibawa balik ke toko.",
    screens: ["pembayaran", "selesai"],
  },
];

/** urutan semua layar untuk HP sticky (desktop) */
const FRAMES = STEPS.flatMap((s, step) => s.screens.map((key) => ({ step, key })));
const ALL_SCREENS = FRAMES.map((f) => SCREENS[f.key]);
/** indeks frame pertama tiap langkah */
const FIRST_FRAME = STEPS.map((_, i) => FRAMES.findIndex((f) => f.step === i));

export function HowItWorks() {
  const [frame, setFrame] = useState(0);
  const triggers = useRef<(HTMLDivElement | null)[]>([]);
  const activeStep = FRAMES[frame].step;

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.frame);
            setFrame(idx);
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    triggers.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="cara-kerja" className="relative bg-cream py-28 md:py-36">
      <GutterAnchor top="4.5rem" stop />
      <div className="container-site relative z-[2]">
        <Reveal as="h2" className="h-section max-w-[17ch] text-plum-900">
          Dari toko di mall, sampai ke kamar pasmu.
        </Reveal>

        {/* ---------- Desktop: langkah di kiri, HP menempel di kanan ---------- */}
        <div className="mt-8 hidden grid-cols-[1fr_340px] gap-16 lg:grid xl:gap-24">
          <ol className="relative">
            {/* jalur ungu utama lewat sini dan menjadi indikator langkah */}
            <RouteAnchor style={{ left: 16.5, top: "calc(39vh - 16px)" }} />
            <RouteAnchor style={{ left: 16.5, top: "calc(100% - 39vh + 16px)" }} />
            {STEPS.map((s, i) => {
              const firstFrame = FIRST_FRAME[i];
              const on = i <= activeStep;
              return (
                <li key={s.title} className="relative flex min-h-[78vh] items-center pl-16">
                  {/* pemicu ganti layar (dibagi rata sepanjang langkah) */}
                  <div className="absolute inset-0 flex flex-col" aria-hidden="true">
                    {s.screens.map((key, j) => (
                      <div
                        key={key}
                        data-frame={firstFrame + j}
                        ref={(el) => {
                          triggers.current[firstFrame + j] = el;
                        }}
                        className="flex-1"
                      />
                    ))}
                  </div>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1/2 flex h-[33px] w-[33px] -translate-y-1/2 items-center justify-center rounded-full text-[14px] font-extrabold transition-colors duration-500 ${
                      on ? "bg-primary text-white" : "bg-cream text-primary ring-2 ring-primary/25 ring-inset"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div
                    className={`max-w-md transition-opacity duration-500 ${i === activeStep ? "opacity-100" : "opacity-45"}`}
                  >
                    <h3 className="text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em] text-plum-900 xl:text-[48px]">
                      {s.title}
                    </h3>
                    <p className="text-body mt-5 text-[19px] text-ink-60">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="relative">
            <div className="sticky top-[calc(50vh-330px)] py-6">
              <PhoneMockup
                screens={ALL_SCREENS}
                active={frame}
                sizes="340px"
                className="mx-auto w-[300px] rotate-[-2deg] xl:w-[320px]"
              />
            </div>
          </div>
        </div>

        {/* ---------- HP & tablet: kartu per langkah ---------- */}
        <ol className="mt-14 flex flex-col gap-6 lg:hidden">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} className="overflow-hidden rounded-[28px] bg-white ring-1 ring-primary/10">
              <div className="px-6 pb-2 pt-7 sm:px-8">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[14px] font-extrabold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-[30px] font-extrabold leading-[1.05] tracking-[-0.03em] text-plum-900">
                  {s.title}
                </h3>
                <p className="mt-3 text-ink-60">{s.text}</p>
              </div>
              <div className="relative mt-6 flex h-[340px] items-start justify-center gap-4 overflow-hidden bg-lilac-100 px-6 pt-8 sm:h-[400px]">
                {s.screens.map((key, j) => (
                  <PhoneMockup
                    key={key}
                    screens={[SCREENS[key]]}
                    sizes="(min-width: 640px) 220px, 45vw"
                    className={`shrink-0 ${
                      s.screens.length > 1 ? "w-[min(42vw,200px)]" : "w-[min(58vw,230px)]"
                    } ${j === 1 ? "mt-10" : ""}`}
                  />
                ))}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
