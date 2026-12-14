# Mallio — landing page

Web promosi Mallio: **membawa ruang ganti mall ke rumah.**
Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion. Satu halaman, tanpa backend.

Catatan keputusan desain & status aset ada di [NOTES.md](NOTES.md).

## 1. Menaruh aset

Semua aset ada di folder `public/`:

```
public/
  app/            screenshot aplikasi asli (portrait, tanpa status bar)
    beranda.png  katalog.png  detail-produk.png  keranjang.png
    lacak-petugas.png  sesi-coba.png  pembayaran.png  selesai.png
  brand/          (opsional) logo-mallio.png
  og/og-image.png gambar pratinjau saat link dibagikan (1200×630)
  icons/          favicon
```

Untuk mengganti screenshot, timpa file dengan **nama yang sama**. Ukuran yang dipakai saat ini
900×1742 px; gambar lain dengan rasio serupa tetap bisa dipakai. Kalau sebuah file hilang,
halaman menampilkan kotak placeholder berlabel nama layar.

## 2. Mengisi kontak

Buka `site.config.ts`:

```ts
contact: {
  whatsapp: "",                  // kode negara, tanpa + dan spasi
  instagram: "",                 // nama akun tanpa @
  email: "halo@mallio.example",
},
```

> Saat ini hanya email yang tampil, dan alamatnya masih **sementara**: ganti dengan email asli.
> Isi `whatsapp`/`instagram` untuk memunculkan tombolnya; yang kosong (`""`) disembunyikan.
> Kalau semuanya kosong, bagian kontak menampilkan "Kontak akan segera tersedia."

## 3. Menjalankan di komputer

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Cek build produksi dengan `npm run build`.

## 4. Deploy ke Vercel

**Lewat GitHub (disarankan)**
1. Push repo ini ke GitHub.
2. Di [vercel.com](https://vercel.com) → **Add New… → Project** → pilih repo → **Import**.
3. Framework otomatis terdeteksi sebagai Next.js. Klik **Deploy**.
4. Setiap push ke branch `main` akan otomatis di-deploy ulang.

**Lewat terminal**

```bash
npx vercel        # deploy pratinjau
npx vercel --prod # deploy produksi
```

## 5. Mengganti video YouTube

Ubah `youtubeId` di `site.config.ts` (bagian setelah `youtu.be/` pada link video), contoh:

```ts
youtubeId: "ZsZSWQKqBKk",
```

Thumbnail dan pemutar otomatis mengikuti.
