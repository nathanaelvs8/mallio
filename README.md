# Mallio Landing Page

Repositori ini berisi halaman promosi layanan Mallio. Halaman dibangun dengan Next.js (App Router), TypeScript, Tailwind CSS, dan Framer Motion. Situs terdiri dari satu halaman dan tidak memerlukan backend maupun database.

Catatan teknis serta status aset tercantum dalam berkas [NOTES.md](NOTES.md).

## Persyaratan

- Node.js versi 20 atau lebih baru
- npm

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Setelah server berjalan, buka http://localhost:3000 pada peramban. Untuk memeriksa build produksi, jalankan `npm run build`.

## Struktur Aset

Seluruh aset statis disimpan di dalam folder `public/` dengan susunan berikut.

| Lokasi | Keterangan |
|---|---|
| `public/app/` | Tangkapan layar aplikasi: `beranda.png`, `katalog.png`, `detail-produk.png`, `keranjang.png`, `lacak-petugas.png`, `sesi-coba.png`, `pembayaran.png`, `selesai.png` |
| `public/brand/` | Berkas logo (opsional) |
| `public/og/og-image.png` | Gambar pratinjau tautan berukuran 1200 x 630 piksel |
| `public/icons/` | Favicon dan ikon aplikasi |

Untuk mengganti tangkapan layar, timpa berkas lama dengan berkas baru yang memiliki nama sama. Ukuran yang digunakan saat ini adalah 900 x 1742 piksel. Apabila salah satu berkas tidak ditemukan, halaman akan menampilkan placeholder dengan nama layar yang bersangkutan.

## Konfigurasi Kontak

Data kontak diatur melalui berkas `site.config.ts`.

```ts
contact: {
  whatsapp: "",
  instagram: "",
  email: "halo@mallio.example",
},
```

Ketentuan pengisian:

- `whatsapp` diisi dengan kode negara tanpa tanda plus dan tanpa spasi, misalnya `62812xxxxxxx`.
- `instagram` diisi dengan nama akun tanpa tanda @.
- `email` diisi dengan alamat email lengkap.

Kolom yang dikosongkan tidak akan ditampilkan. Apabila seluruh kolom kosong, bagian kontak menampilkan teks "Kontak akan segera tersedia." Alamat email yang tercantum saat ini bersifat sementara dan perlu diganti dengan alamat resmi.

## Mengganti Video

Video pada halaman diambil dari YouTube. Untuk menggantinya, ubah nilai `youtubeId` di `site.config.ts` dengan ID video yang baru. ID video adalah bagian setelah `youtu.be/` pada tautan video.

```ts
youtubeId: "ZsZSWQKqBKk",
```

Thumbnail dan pemutar video akan menyesuaikan secara otomatis.

## Deployment

Proyek ini dapat di-deploy ke Vercel tanpa konfigurasi tambahan.

Melalui GitHub:

1. Unggah repositori ini ke GitHub.
2. Masuk ke vercel.com, pilih Add New, kemudian Project.
3. Pilih repositori ini lalu klik Import.
4. Vercel akan mendeteksi Next.js secara otomatis. Klik Deploy.

Setiap perubahan yang di-push ke branch `main` akan di-deploy ulang secara otomatis.

Melalui terminal:

```bash
npx vercel
npx vercel --prod
```

Perintah pertama membuat deployment pratinjau, sedangkan perintah kedua membuat deployment produksi.
