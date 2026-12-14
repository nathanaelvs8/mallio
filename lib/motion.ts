"use client";

import { useSyncExternalStore } from "react";

/** Easing utama Mallio. */
export const EASE = [0.22, 1, 0.36, 1] as const;

function subscribeMedia(query: string) {
  return (callback: () => void) => {
    const mql = window.matchMedia(query);
    mql.addEventListener("change", callback);
    return () => mql.removeEventListener("change", callback);
  };
}

/** Media query yang aman untuk hydration: server & hydration = false. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    subscribeMedia(query),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** prefers-reduced-motion, aman untuk hydration. */
export function useReducedMotionSafe(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
