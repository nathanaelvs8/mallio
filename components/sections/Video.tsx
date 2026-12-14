"use client";

import Image from "next/image";
import { useState } from "react";
import { IconArrowUpRight, IconPlay } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { GutterAnchor } from "@/components/ui/RouteAnchor";
import { site } from "@/site.config";

export function Video() {
  const id = site.youtubeId;
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);
  const fallback = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

  return (
    <section id="video" data-tone="dark" className="relative bg-primary py-28 text-white md:py-36">
      <GutterAnchor top="4.5rem" stop />
      <div className="container-site relative z-[2]">
        <Reveal as="h2" className="h-section max-w-[15ch] text-white">
          Lihat cara kerjanya lewat video.
        </Reveal>

        <Reveal delay={0.1} className="mt-12 md:mt-16">
          <div className="relative aspect-video w-full overflow-hidden rounded-[24px] bg-plum-900 ring-1 ring-lilac/60">
            {playing ? (
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
                title="Video promosi Mallio"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 h-full w-full"
                aria-label="Putar video promosi Mallio"
              >
                <Image
                  src={thumb}
                  alt=""
                  fill
                  unoptimized
                  sizes="(min-width: 1200px) 1152px, 100vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                  onError={() => {
                    if (thumb !== fallback) setThumb(fallback);
                  }}
                  onLoad={(e) => {
                    // YouTube kadang mengirim gambar abu-abu 120px bila maxres tidak ada
                    if (e.currentTarget.naturalWidth <= 120 && thumb !== fallback) setThumb(fallback);
                  }}
                />
                <span aria-hidden="true" className="absolute inset-0 bg-plum-900/25 transition-colors group-hover:bg-plum-900/10" />
                <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                  <span aria-hidden="true" className="pulse-ring absolute h-20 w-20 rounded-full bg-lilac md:h-28 md:w-28" />
                  <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-lilac text-plum-900 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 md:h-28 md:w-28">
                    <IconPlay size={34} className="ml-1 md:h-11 md:w-11" />
                  </span>
                </span>
              </button>
            )}
          </div>
          <a
            href={`https://youtu.be/${id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-white/85 underline-offset-4 hover:text-white hover:underline"
          >
            Tonton di YouTube
            <IconArrowUpRight size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
