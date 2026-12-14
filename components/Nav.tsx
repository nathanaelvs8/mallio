"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { IconClose, IconMenu } from "@/components/ui/Icons";
import { EASE } from "@/lib/motion";

const LINKS = [
  { href: "#cara-kerja", label: "Cara kerja" },
  { href: "#harga", label: "Harga" },
  { href: "#video", label: "Video" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const btn = menuBtn.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      btn?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        scrolled || open
          ? "bg-plum-900/95 shadow-[0_1px_0_rgb(179_157_224/0.18)]"
          : "bg-transparent"
      }`}
    >
      <nav aria-label="Navigasi utama" className="container-site flex h-14 items-center justify-between md:h-16">
        <a href="#beranda" className="-ml-1 flex min-h-11 items-center rounded-md px-1" aria-label="Mallio, ke atas">
          <Logo tone="onDark" size="sm" />
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="flex min-h-11 items-center rounded-full px-4 text-[15px] font-semibold text-white/80 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#kontak"
            className="ml-2 flex min-h-11 items-center rounded-full bg-cream px-5 text-[15px] font-bold text-plum-900 transition-colors hover:bg-lilac-100"
          >
            Hubungi kami
          </a>
        </div>

        <button
          ref={menuBtn}
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-white md:hidden"
          aria-expanded={open}
          aria-controls="menu-hp"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <IconClose size={26} /> : <IconMenu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-hp"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-x-0 bottom-0 top-14 flex flex-col justify-between bg-plum-900 px-[var(--pad-x)] pb-10 pt-8 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <ul className="flex flex-col gap-1">
              {[...LINKS, { href: "#kontak", label: "Kontak" }].map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.12 + i * 0.05 }}
                >
                  <a
                    ref={i === 0 ? firstLink : undefined}
                    href={l.href}
                    onClick={close}
                    className="flex min-h-14 items-center text-[40px] font-extrabold tracking-[-0.03em] text-white"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              href="#kontak"
              onClick={close}
              className="flex min-h-13 items-center justify-center rounded-full bg-cream text-[17px] font-bold text-plum-900"
            >
              Hubungi kami
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
