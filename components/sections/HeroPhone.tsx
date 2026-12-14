"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { useMediaQuery, useReducedMotionSafe } from "@/lib/motion";

/** Mockup HP di hero: sedikit miring, mengikuti kursor di desktop, statis di HP. */
export function HeroPhone() {
  const finePointer = useMediaQuery("(pointer: fine) and (min-width: 1024px)");
  const reduced = useReducedMotionSafe();
  const follow = finePointer && !reduced;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 80, damping: 18, mass: 0.6 });
  const rotateY = useTransform(sx, (v) => -14 + v * 10);
  const rotateX = useTransform(sy, (v) => 4 - v * 8);

  useEffect(() => {
    if (!follow) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [follow, mx, my]);

  return (
    <div
      className="hero-slide relative mx-auto w-[min(64vw,280px)] lg:absolute lg:right-[calc(var(--pad-x)+1rem)] lg:top-[calc(8rem+0.95*clamp(48px,9vw,128px)+0.5rem)] lg:mx-0 lg:w-[clamp(240px,22vw,310px)]"
      style={{ "--d": "0.12s", perspective: "1200px" } as React.CSSProperties}
    >
      <motion.div
        style={
          follow
            ? { rotateY, rotateX, rotateZ: 3, transformStyle: "preserve-3d" }
            : { rotateZ: 3 }
        }
      >
        <PhoneMockup
          eager
          sizes="(min-width: 1024px) 330px, 64vw"
          screens={[
            {
              file: "beranda",
              label: "Beranda",
              alt: "Layar beranda aplikasi Mallio: daftar mall terdekat dan toko di Tangerang City Mall",
            },
          ]}
        />
      </motion.div>
    </div>
  );
}
