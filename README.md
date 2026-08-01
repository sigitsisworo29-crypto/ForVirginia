# Untuk Vira Virginia 🤍

Surat interaktif — React (Vite) + Supabase. Reaksi dan guestbook sinkron real-time ke semua pengunjung, galeri foto bisa diisi dari Supabase, ada efek heart-burst + chime saat surat dibuka.

## 1. Jalankan lokal

```bash
npm install
cp .env.example .env
# isi .env dengan URL & anon key project Supabase kamu
npm run dev
```

Buka `http://localhost:5173`.

## 2. Setup Supabase

1. Buat project baru di [supabase.com](https://supabase.com).
2. Buka **SQL Editor**, tempel isi file `supabase/schema.sql`, lalu **Run**.
   Ini membuat tabel `reactions`, `replies`, `gallery`, RLS policy, dan fungsi
   `increment_reaction()` (biar klik-klik cepat tidak menyebabkan hitungan salah/race condition).
3. Buka **Database → Replication**, aktifkan Realtime untuk tabel `replies` dan `reactions`
   (supaya guestbook & jumlah reaksi update live tanpa refresh).
4. Buka **Project Settings → API**, salin:
   - `Project URL` → isi ke `VITE_SUPABASE_URL`
   - `anon public` key → isi ke `VITE_SUPABASE_ANON_KEY`

### (Opsional) Galeri foto asli

- Buat bucket **Storage** bernama `gallery`, set jadi **public**.
- Upload foto-foto kalian ke bucket itu.
- Insert baris ke tabel `gallery` (lewat Table Editor atau SQL), isi `url` dengan
  public URL foto tersebut dan `caption` dengan teks captionnya. Urutan tampil
  diatur lewat kolom `sort_order`.
- Kalau tabel `gallery` masih kosong, aplikasi otomatis pakai 4 placeholder bawaan
  di `src/data/galleryFallback.js` — jadi tetap tampil rapi walau belum diisi.

## 3. Deploy

### Vercel
```bash
npm i -g vercel
vercel
```
Set environment variables `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` di
dashboard project Vercel (Settings → Environment Variables), lalu redeploy.

### Netlify
- Build command: `npm run build`
- Publish directory: `dist`
- Tambahkan env vars yang sama di Site settings → Environment variables.

## Struktur proyek

```
src/
  App.jsx                  entry komponen utama
  supabaseClient.js         inisialisasi klien Supabase
  data/letterContent.js     isi surat (edit di sini kalau mau ganti kata-kata)
  data/galleryFallback.js   4 foto placeholder default
  utils/sound.js            chime sintesis (tidak butuh file audio)
  hooks/useReactions.js      hook realtime untuk tombol suka
  hooks/useGuestbook.js      hook realtime untuk guestbook
  components/
    Petals.jsx               kelopak bunga melayang di background
    HeartButton.jsx           tombol hati untuk buka surat
    Letter.jsx                surat dengan animasi muncul bertahap
    InkHeartDivider.jsx       ornamen hati emas bertekstur tinta
    Gallery.jsx               galeri foto + efek tilt + lightbox
    ReactionButton.jsx        tombol "suka" + counter live
    Guestbook.jsx             form balasan + daftar balasan live
supabase/schema.sql          seluruh skema database + RLS + function
```

## Mengganti isi surat

Edit array `paragraphs` di `src/data/letterContent.js`. Dua paragraf terakhir
otomatis pakai font script (Dancing Script) — atur lewat urutan array.
