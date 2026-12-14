"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/lib/motion";

type Pt = { x: number; y: number; stop: boolean; gap: boolean; bg: string; dark: boolean };
type Rect = { x: number; y: number; w: number; h: number };
type Layout = { w: number; h: number; segments: string[]; stops: Pt[]; dark: Rect[]; key: string };

/** posisi "ujung pena" jalur, relatif terhadap tinggi viewport */
const TIP = 0.62;

function buildPath(points: Pt[]): string {
  if (points.length < 2) return "";
  let d = `M${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    const p = points[i - 1];
    const q = points[i];
    const k = Math.max(0, (q.y - p.y) * 0.5);
    d += ` C${p.x.toFixed(1)} ${(p.y + k).toFixed(1)} ${q.x.toFixed(1)} ${(q.y - k).toFixed(1)} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
  }
  return d;
}

/**
 * Jalur ungu "dari mall ke rumahmu": satu garis yang tergambar saat halaman di-scroll,
 * melewati semua titik [data-route] (lihat RouteAnchor). Warna menyesuaikan latar:
 * ungu tua di latar terang, lilac di latar gelap.
 */
export function RoutePath() {
  const svgRef = useRef<SVGSVGElement>(null);
  const drawRefs = useRef<(SVGPathElement | null)[]>([]);
  const stopRefs = useRef<(SVGCircleElement | null)[]>([]);
  const [layout, setLayout] = useState<Layout | null>(null);
  const reduced = useReducedMotionSafe();
  const uid = useId().replace(/:/g, "");

  const measure = useCallback(() => {
    const svg = svgRef.current;
    const host = svg?.parentElement;
    if (!svg || !host) return;
    const hr = { width: host.offsetWidth, height: host.offsetHeight };

    // posisi via offsetTop/Left: tidak terpengaruh transform animasi yang sedang berjalan
    const offsetIn = (el: HTMLElement) => {
      let x = 0;
      let y = 0;
      let cur: HTMLElement | null = el;
      while (cur && cur !== host) {
        x += cur.offsetLeft;
        y += cur.offsetTop;
        cur = cur.offsetParent as HTMLElement | null;
      }
      return { x, y };
    };

    const dark: Rect[] = [];
    host.querySelectorAll<HTMLElement>('[data-tone="dark"]').forEach((el) => {
      const o = offsetIn(el);
      dark.push({ x: o.x, y: o.y, w: el.offsetWidth, h: el.offsetHeight });
    });

    const pts: Pt[] = [];
    host.querySelectorAll<HTMLElement>("[data-route]").forEach((el) => {
      // lewati anchor yang tersembunyi (mis. layout desktop saat di HP)
      if (el.offsetParent === null) return;
      const section = el.closest("section, footer");
      const { x, y } = offsetIn(el);
      pts.push({
        x,
        y,
        stop: el.hasAttribute("data-stop"),
        gap: el.hasAttribute("data-gap"),
        bg: section ? getComputedStyle(section).backgroundColor : "#FBF9F6",
        dark: dark.some((d) => y >= d.y && y <= d.y + d.h),
      });
    });

    const segments: string[] = [];
    let cur: Pt[] = [];
    for (const p of pts) {
      cur.push(p);
      if (p.gap) {
        segments.push(buildPath(cur));
        cur = [];
      }
    }
    if (cur.length) segments.push(buildPath(cur));

    const next: Layout = {
      w: Math.round(hr.width),
      h: Math.round(hr.height),
      segments: segments.filter(Boolean),
      stops: pts.filter((p) => p.stop),
      dark,
      key: "",
    };
    next.key = JSON.stringify([next.w, next.h, next.segments, next.dark]);
    setLayout((prev) => (prev && prev.key === next.key ? prev : next));
  }, []);

  // ukur ulang saat ukuran halaman berubah (gambar dimuat, resize, font siap)
  useEffect(() => {
    const host = svgRef.current?.parentElement;
    if (!host) return;
    let raf = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    schedule();
    const ro = new ResizeObserver(schedule);
    ro.observe(host);
    window.addEventListener("resize", schedule);
    document.fonts?.ready.then(schedule).catch(() => {});
    // ukur lagi setelah animasi pembuka hero selesai
    const late = window.setTimeout(schedule, 2600);
    return () => {
      window.clearTimeout(late);
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [measure]);

  // gambar jalur sesuai posisi scroll
  useEffect(() => {
    if (!layout) return;
    const host = svgRef.current?.parentElement;
    if (!host) return;

    // tabel y -> panjang jalur untuk tiap segmen
    const tables = drawRefs.current.map((el) => {
      if (!el) return null;
      const total = el.getTotalLength();
      const n = Math.max(40, Math.ceil(total / 12));
      const ys = new Float32Array(n + 1);
      for (let i = 0; i <= n; i++) ys[i] = el.getPointAtLength((total * i) / n).y;
      return { total, n, ys };
    });

    const apply = () => {
      const hostTop = host.getBoundingClientRect().top + window.scrollY;
      const tipY = reduced ? Infinity : window.scrollY + window.innerHeight * TIP - hostTop;
      drawRefs.current.forEach((el, i) => {
        const t = tables[i];
        if (!el || !t) return;
        let len = 0;
        if (tipY >= t.ys[t.n]) len = t.total;
        else {
          // panjang terjauh yang y-nya masih di atas ujung pena
          let idx = 0;
          for (let j = 0; j <= t.n; j++) {
            if (t.ys[j] <= tipY) idx = j;
            else if (t.ys[j] > tipY + 400) break;
          }
          len = (t.total * idx) / t.n;
        }
        el.style.strokeDasharray = `${t.total} ${t.total}`;
        el.style.strokeDashoffset = `${t.total - len}`;
        const twin = el.nextElementSibling as SVGPathElement | null;
        if (twin) {
          twin.style.strokeDasharray = el.style.strokeDasharray;
          twin.style.strokeDashoffset = el.style.strokeDashoffset;
        }
      });
      stopRefs.current.forEach((c, i) => {
        const s = layout.stops[i];
        if (!c || !s) return;
        c.dataset.on = tipY >= s.y ? "1" : "0";
      });
    };

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [layout, reduced]);

  const lightMask = `route-light-${uid}`;
  const darkMask = `route-dark-${uid}`;

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-visible"
      width={layout?.w}
      height={layout?.h}
      viewBox={layout ? `0 0 ${layout.w} ${layout.h}` : undefined}
    >
      {layout && (
        <>
          <defs>
            <mask id={lightMask} maskUnits="userSpaceOnUse" x={0} y={0} width={layout.w} height={layout.h}>
              <rect width={layout.w} height={layout.h} fill="white" />
              {layout.dark.map((r, i) => (
                <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} fill="black" />
              ))}
            </mask>
            <mask id={darkMask} maskUnits="userSpaceOnUse" x={0} y={0} width={layout.w} height={layout.h}>
              <rect width={layout.w} height={layout.h} fill="black" />
              {layout.dark.map((r, i) => (
                <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} fill="white" />
              ))}
            </mask>
          </defs>

          {/* jejak putus-putus (seperti rute di peta aplikasi) */}
          <g fill="none" strokeWidth={2} strokeLinecap="round" strokeDasharray="1 9">
            {layout.segments.map((d, i) => (
              <g key={`t${i}`}>
                <path d={d} stroke="var(--color-primary)" strokeOpacity={0.35} mask={`url(#${lightMask})`} />
                <path d={d} stroke="var(--color-lilac)" strokeOpacity={0.4} mask={`url(#${darkMask})`} />
              </g>
            ))}
          </g>

          {/* garis utama yang tergambar saat scroll */}
          <g fill="none" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
            {layout.segments.map((d, i) => (
              <g key={`d${i}`}>
                <path
                  ref={(el) => {
                    drawRefs.current[i] = el;
                  }}
                  d={d}
                  stroke="var(--color-primary)"
                  mask={`url(#${lightMask})`}
                  style={{ strokeDasharray: "0 99999" }}
                />
                <path
                  d={d}
                  stroke="var(--color-lilac)"
                  mask={`url(#${darkMask})`}
                  style={{ strokeDasharray: "0 99999" }}
                />
              </g>
            ))}
          </g>

          {/* bulatan pemberhentian */}
          {layout.stops.map((s, i) => (
            <circle
              key={`s${i}`}
              ref={(el) => {
                stopRefs.current[i] = el;
              }}
              cx={s.x}
              cy={s.y}
              r={6}
              strokeWidth={2.5}
              data-on="0"
              className="route-stop transition-[fill] duration-500"
              style={
                {
                  "--stop-color": s.dark ? "var(--color-lilac)" : "var(--color-primary)",
                  "--stop-bg": s.bg,
                } as React.CSSProperties
              }
            />
          ))}
        </>
      )}
    </svg>
  );
}
