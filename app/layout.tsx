import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/site.config";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const siteUrl =
  process.env.VERCEL_ENV === "production"
    ? site.url
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";

const title = "Mallio — Coba baju dari mall di rumah, bayar yang pas";
const description =
  "Mallio membawa ruang ganti mall ke rumahmu. Pilih baju dari toko brand di mall, coba di rumah, bayar hanya yang pas.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Mallio",
  icons: {
    icon: [
      { url: "/icons/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Mallio",
    title,
    description,
    url: "/",
    images: [
      {
        url: "/og/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mallio: Ruang ganti mall, sekarang di rumahmu.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1E1240",
  width: "device-width",
  initialScale: 1,
};

/** Tirai hero hanya tampil sekali per kunjungan (sessionStorage). Dijalankan sebelum paint. */
const curtainScript = `try{var k="mallio-tirai";if(sessionStorage.getItem(k)){document.documentElement.dataset.curtain="seen"}else{sessionStorage.setItem(k,"1")}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: curtainScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
