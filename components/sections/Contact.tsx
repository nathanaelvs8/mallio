"use client";

import { motion } from "motion/react";
import { contactIcons, IconHouse } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { RouteAnchor } from "@/components/ui/RouteAnchor";
import { useReducedMotionSafe } from "@/lib/motion";
import { getContactLinks } from "@/site.config";

const CURTAIN = {
  times: [0, 0.38, 0.55, 1],
  duration: 1.6,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function Contact() {
  const reduced = useReducedMotionSafe();
  const links = getContactLinks();

  return (
    <section id="kontak" data-tone="dark" className="relative bg-plum-900 pb-28 pt-24 text-white md:pb-36 md:pt-28">
      <div className="container-site relative z-[2] flex flex-col items-center text-center">
        {/* akhir jalur: rumah */}
        <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-plum-900 text-lilac ring-2 ring-lilac">
          <RouteAnchor className="left-1/2 top-0" />
          <IconHouse size={30} />
        </span>

        {/* judul dengan tirai kecil yang menutup lalu membuka */}
        <div className="relative mt-12 px-2 pt-5 md:px-6">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[4px] rounded-full bg-lilac" />
          {!reduced && (
            <>
              <motion.span
                aria-hidden="true"
                className="curtain-fabric absolute bottom-0 left-0 top-[4px] w-1/2 origin-left"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: [0, 1, 1, 0] }}
                viewport={{ once: true, amount: 0.8 }}
                transition={CURTAIN}
              />
              <motion.span
                aria-hidden="true"
                className="curtain-fabric absolute bottom-0 right-0 top-[4px] w-1/2 origin-right"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: [0, 1, 1, 0] }}
                viewport={{ once: true, amount: 0.8 }}
                transition={CURTAIN}
              />
            </>
          )}
          <h2 className="h-section max-w-[16ch] py-4 text-white md:text-[clamp(40px,6vw,80px)]">
            Bawa ruang ganti mall ke rumahmu.
          </h2>
        </div>

        <Reveal className="mt-8">
          <p className="text-body mx-auto text-[19px] text-white/80 md:text-[21px]">
            Mau ikut uji coba pertama atau tanya-tanya dulu? Hubungi kami.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          {links.length > 0 ? (
            <ul className="flex flex-wrap justify-center gap-3">
              {links.map((l) => {
                const Icon = contactIcons[l.kind];
                return (
                  <li key={l.kind}>
                    <a
                      href={l.href}
                      {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`inline-flex min-h-13 items-center gap-3 rounded-full px-6 text-[17px] font-bold transition-colors ${
                        l.kind === "whatsapp"
                          ? "bg-cream text-plum-900 hover:bg-white"
                          : "text-white ring-1 ring-white/30 ring-inset hover:bg-white/10"
                      }`}
                    >
                      <Icon size={22} />
                      {l.label}
                      {l.detail && <span className="font-semibold opacity-75">{l.detail}</span>}
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="rounded-full px-6 py-3 text-[17px] font-semibold text-lilac ring-1 ring-lilac/40 ring-inset">
              Kontak akan segera tersedia.
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
