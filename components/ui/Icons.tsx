import type { SVGProps } from "react";

/**
 * Set ikon garis Mallio: stroke 1.9px, ujung membulat, satu gaya di seluruh halaman.
 * Semua dekoratif (aria-hidden) kecuali diberi title oleh pemanggil.
 */
type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 24, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export function IconMall(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M3 21h18" />
      <path d="M4.5 21V9.5L12 4l7.5 5.5V21" />
      <path d="M9 21v-5.5h6V21" />
      <path d="M8 11h8" />
      <path d="M12 15.5V21" />
    </Base>
  );
}

export function IconHouse(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M3.5 11 12 4l8.5 7" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-5.5h4V20" />
    </Base>
  );
}

export function IconPlay(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M7 4.8v14.4a.8.8 0 0 0 1.2.7l11.5-7.2a.8.8 0 0 0 0-1.4L8.2 4.1A.8.8 0 0 0 7 4.8Z" fill="currentColor" />
    </Base>
  );
}

export function IconMenu(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M4 8h16" />
      <path d="M4 16h11" />
    </Base>
  );
}

export function IconClose(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </Base>
  );
}

export function IconCheck(p: IconProps) {
  return (
    <Base {...p}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Base>
  );
}

export function IconArrowUpRight(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </Base>
  );
}

export function IconWhatsApp(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M4 20l1.3-4A8 8 0 1 1 8.2 18.8Z" />
      <path d="M9 9.2c.2 2.6 3 5.4 5.6 5.7.6.1 1.4-.6 1.5-1.2l-1.8-.9-.9.9a5 5 0 0 1-2.3-2.3l.9-.9-.9-1.8c-.6.1-1.3.9-1.1 1.5Z" />
    </Base>
  );
}

export function IconInstagram(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7h.01" />
    </Base>
  );
}

export function IconMail(p: IconProps) {
  return (
    <Base {...p}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="m4 7.5 8 6 8-6" />
    </Base>
  );
}

export function IconStore(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M4 9.5 5.5 4h13L20 9.5" />
      <path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0" />
      <path d="M5.5 12v8h13v-8" />
    </Base>
  );
}

export function IconTag(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.4 1.4 0 0 1 0 2l-6.7 6.7a1.4 1.4 0 0 1-2 0Z" />
      <circle cx="8" cy="8" r="1.4" />
    </Base>
  );
}

export function IconReturn(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
    </Base>
  );
}

export function IconClock(p: IconProps) {
  return (
    <Base {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Base>
  );
}

export const contactIcons = {
  whatsapp: IconWhatsApp,
  instagram: IconInstagram,
  email: IconMail,
} as const;
