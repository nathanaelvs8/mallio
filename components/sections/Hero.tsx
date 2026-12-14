import { HeroPhone } from "@/components/sections/HeroPhone";
import { IconMall, IconPlay } from "@/components/ui/Icons";
import { RouteAnchor } from "@/components/ui/RouteAnchor";

/** Kata dalam bentuk tag baju (berlubang tali) yang berayun pelan. */
function TagWord({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="tag-swing relative inline-block">
        {/* tali */}
        <svg
          aria-hidden="true"
          viewBox="0 0 60 40"
          className="absolute -left-[0.42em] -top-[0.36em] h-[0.55em] w-[0.75em] overflow-visible"
          fill="none"
        >
          <path
            d="M58 37 C40 30, 22 8, 2 2"
            stroke="var(--color-lilac)"
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        </svg>
        <span
          className="relative inline-block bg-lilac py-[0.06em] pl-[0.62em] pr-[0.2em] text-plum-900"
          style={{
            clipPath:
              "polygon(0.34em 0, 100% 0, 100% 100%, 0.34em 100%, 0 50%)",
            borderRadius: "0 0.12em 0.12em 0",
          }}
        >
          {/* lubang tali */}
          <span
            aria-hidden="true"
            className="absolute left-[0.2em] top-1/2 h-[0.15em] w-[0.15em] -translate-y-1/2 rounded-full bg-plum-900"
          />
          {children}
        </span>
      </span>
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="beranda"
      data-tone="dark"
      className="relative overflow-hidden bg-plum-900 text-white"
    >
      {/* tirai ruang ganti: membuka sekali per kunjungan (lihat app/layout.tsx) */}
      <div className="curtain" aria-hidden="true">
        <span className="curtain-fabric" />
        <span className="curtain-fabric" />
      </div>

      <div className="container-site relative z-[2] flex min-h-svh flex-col justify-center gap-14 pb-44 pt-28 lg:block lg:pb-52 lg:pt-32">
        <div>
          <h1 className="h-display">
            <span className="hero-slide block">Ruang ganti mall,</span>
            <span className="hero-slide block" style={{ "--d": "0.07s" } as React.CSSProperties}>
              sekarang di <br className="hidden lg:block" />
              <TagWord>rumahmu</TagWord>.
            </span>
          </h1>

          <p
            className="hero-rise mt-8 max-w-[30ch] text-[19px] leading-[1.5] text-white/80 md:text-[22px]"
            style={{ "--d": "0.18s" } as React.CSSProperties}
          >
            Coba baju brand asli dari mall di rumah, bayar hanya yang pas.
          </p>

          <div
            className="hero-rise mt-9 flex flex-wrap items-center gap-3"
            style={{ "--d": "0.26s" } as React.CSSProperties}
          >
            <a
              href="#video"
              className="group inline-flex min-h-13 items-center gap-3 rounded-full bg-cream py-2 pl-2 pr-6 text-[17px] font-bold text-plum-900 transition-colors hover:bg-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110">
                <IconPlay size={16} />
              </span>
              Tonton videonya
            </a>
            <a
              href="#kontak"
              className="inline-flex min-h-13 items-center rounded-full px-6 text-[17px] font-bold text-white ring-1 ring-white/30 transition-colors ring-inset hover:bg-white/10"
            >
              Hubungi kami
            </a>
          </div>

          <p
            className="hero-rise mt-6 text-[14px] font-semibold text-white/70"
            style={{ "--d": "0.32s" } as React.CSSProperties}
          >
            Ongkir Rp15.000 · gratis untuk pesanan pertama
          </p>
        </div>

        <HeroPhone />
      </div>

      {/* titik awal jalur ungu */}
      <div
        className="hero-rise absolute bottom-7 left-1/2 z-[2] flex -translate-x-1/2 flex-col items-center gap-2"
        style={{ "--d": "0.45s" } as React.CSSProperties}
      >
        <span className="whitespace-nowrap text-[13px] font-semibold text-lilac">Tangerang City Mall</span>
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-plum-900 text-lilac ring-2 ring-lilac">
          <IconMall size={24} />
          <RouteAnchor className="left-1/2 top-full" />
        </span>
      </div>
    </section>
  );
}
