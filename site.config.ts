export const site = {
  name: "Mallio",
  tagline: "Bawa ruang ganti mall ke rumahmu.",
  // Alamat resmi situs, dipakai untuk link pratinjau (Open Graph).
  url: "https://mallio-id.vercel.app",
  youtubeId: "ZsZSWQKqBKk",
  // Kontak yang dikosongkan ("") tidak ditampilkan.
  contact: {
    whatsapp: "", // format: kode negara tanpa + dan spasi
    instagram: "", // nama akun tanpa @
    email: "halo@mallio.example", // ⚠ alamat sementara, ganti dengan email asli
  },
  deliveryFee: 15000,
  area: "Tangerang City Mall, Kota Tangerang",
};

export type ContactLink = {
  kind: "whatsapp" | "instagram" | "email";
  label: string;
  href: string;
  external: boolean;
  /** teks tambahan yang ditampilkan (mis. alamat email) */
  detail?: string;
};

/** Hanya kontak yang datanya terisi. */
export function getContactLinks(): ContactLink[] {
  const links: ContactLink[] = [];
  const { whatsapp, instagram, email } = site.contact;
  const wa = whatsapp.replace(/[^0-9]/g, "");
  if (wa) {
    links.push({
      kind: "whatsapp",
      label: "WhatsApp",
      href: `https://wa.me/${wa}?text=Halo%20Mallio%2C%20saya%20mau%20tanya%20soal%20layanan%20coba%20di%20rumah.`,
      external: true,
    });
  }
  const ig = instagram.replace(/^@/, "").trim();
  if (ig) {
    links.push({
      kind: "instagram",
      label: "Instagram",
      href: `https://instagram.com/${ig}`,
      external: true,
      detail: `@${ig}`,
    });
  }
  const mail = email.trim();
  if (mail) {
    links.push({
      kind: "email",
      label: "Email",
      href: `mailto:${mail}`,
      external: false,
      detail: mail,
    });
  }
  return links;
}

export function formatRupiah(value: number): string {
  return "Rp" + value.toLocaleString("id-ID");
}
