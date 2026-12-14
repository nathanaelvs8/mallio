# Catatan pengerjaan

## Yang perlu kamu lakukan

1. **Ganti kontak contoh** di `site.config.ts`. Saat ini masih data contoh
   (`6281234567890`, `mallio.id`, `halo@mallio.id`). Nomor/akun/domain itu bisa jadi milik
   orang lain, jadi **wajib diganti sebelum link web disebar**. Kontak yang dikosongkan (`""`)
   otomatis disembunyikan; kalau semuanya kosong, bagian kontak menampilkan
   "Kontak akan segera tersedia."
2. **Thumbnail YouTube**: halaman memakai thumbnail otomatis dari YouTube
   (`maxresdefault.jpg`). Thumbnail video saat ini menampilkan wajah dan nama/jabatan anggota tim.
   Kalau tidak mau ada info tim di halaman, ganti thumbnail video lewat YouTube Studio
   (Custom thumbnail); web otomatis ikut berubah.

## Aset

| Aset | Status |
|---|---|
| `public/app/*.png` (8 layar) | **Asli**: frame dari rekaman layar aplikasi Mallio (folder `mvp-clip`), di-crop tanpa status bar & tombol navigasi Android, lebar 900px. Tidak ada layar yang digambar ulang. |
| Logo | Tidak ada `logo-mallio.png`. Dipakai tanda logo yang digambar ulang dari vektor logo di aplikasi (`res/drawable/logo_mallio.xml`) + wordmark "Mallio" (Plus Jakarta Sans 800, titik huruf i berwarna lilac). Komponen: `components/ui/Logo.tsx`. |
| `public/og/og-image.png` | Dibuat sendiri, 1200×630 (latar plum, judul hero, mockup HP dengan screenshot beranda). |
| `public/icons/*` | Favicon 32, apple-touch-icon 180, ikon 512 dari tanda logo. |

Kalau nanti punya file logo resmi, taruh di `public/brand/logo-mallio.png` lalu ganti isi
komponen `Logo` dengan `next/image`.

## Keputusan desain (hal yang ambigu)

- **Token warna** ditulis di blok `@theme` pada `app/globals.css`. Tailwind v4 tidak lagi memakai
  `tailwind.config`; semua token tetap tersedia sebagai CSS variable (`var(--color-primary)` dst.).
- **Judul hero** memakai ukuran sesuai spek (`clamp(48px, 9vw, 128px)`). Di 128px kalimat
  "sekarang di rumahmu." tidak muat satu baris di samping mockup HP, jadi di desktop
  "rumahmu." turun ke baris ketiga dan HP diletakkan di kanan baris 2–3.
- **Judul video** diganti dari "Lihat cara kerjanya dalam satu menit." menjadi
  "Lihat cara kerjanya lewat video." karena durasi videonya sekitar 7 menit (atas permintaan).
- **Jalur ungu** (`components/RoutePath.tsx`): satu SVG di atas latar section, di bawah konten.
  Titik-titiknya diambil dari elemen `RouteAnchor` di tiap section. Di latar gelap warnanya
  lilac, di latar terang ungu tua. Di bagian Cara kerja (desktop) jalur ini sekaligus menjadi
  indikator langkah. Di peta, jalur "masuk" ke peta dan rutenya digambar di dalam peta.
- **Tirai hero** dianimasikan dengan CSS (tidak menunggu JavaScript) supaya LCP tetap cepat.
  Tampil sekali per kunjungan (`sessionStorage`, dibungkus try/catch di `app/layout.tsx`).
- **Coba sendiri**: ukuran terakhir tidak bisa dimatikan (minimal 1 ukuran terpilih), jadi tombol
  "Coba sekarang" tidak pernah mati. Ada label kecil "Pilih ukuran (boleh lebih dari satu)".
- **Tag keunggulan**: ikon panah putar kecil di sisi depan sebagai petunjuk bisa dibalik.
  Dengan `prefers-reduced-motion`, tag tidak dibalik: judul + penjelasan langsung tampil.
- Lenis tidak dipakai (scroll bawaan browser lebih aman di HP).
- `next/font/google` mengunduh font saat build. Di Vercel ini berjalan normal.
