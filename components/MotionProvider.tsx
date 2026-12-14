"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Semua animasi Framer Motion mengikuti prefers-reduced-motion pengguna. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
