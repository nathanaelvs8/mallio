/**
 * Titik pemberhentian jalur ungu. Elemen kosong berukuran nol;
 * RoutePath membaca semua [data-route] sesuai urutan DOM lalu menggambar jalur lewat titik-titik ini.
 *
 * - stop: tampilkan bulatan "pemberhentian"
 * - gap: jalur putus setelah titik ini (dilanjutkan di titik berikutnya), mis. saat melewati peta
 */
export function RouteAnchor({
  className = "",
  style,
  stop = false,
  gap = false,
}: {
  className?: string;
  style?: React.CSSProperties;
  stop?: boolean;
  gap?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      data-route=""
      data-stop={stop ? "" : undefined}
      data-gap={gap ? "" : undefined}
      className={`pointer-events-none absolute h-0 w-0 ${className}`}
      style={style}
    />
  );
}

/** Anchor di kolom jalur kiri (tengah ruang kosong kiri halaman). */
export function GutterAnchor({
  top,
  stop,
}: {
  top: string;
  stop?: boolean;
}) {
  return <RouteAnchor stop={stop} style={{ left: "var(--route-x)", top }} />;
}
