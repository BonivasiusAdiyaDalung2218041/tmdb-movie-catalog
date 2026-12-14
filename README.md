# Layar Malam — Katalog Film

Tugas akhir Pemrograman Web. Frontend berbasis Node.js (Vite) dengan HTML, CSS, dan JavaScript murni, memakai [TMDB API](https://www.themoviedb.org/documentation/api).

## Fitur
- Daftar film populer
- Pencarian film berdasarkan judul
- Halaman detail film (poster, sinopsis, rating, durasi, genre)

## Cara menjalankan
1. Pastikan Node.js sudah terpasang.
2. Daftar di themoviedb.org lalu ambil API key (Settings → API).
3. Salin `.env.example` menjadi `.env`, lalu isi `VITE_TMDB_API_KEY`.
4. Jalankan:
   ```bash
   npm install
   npm run dev
   ```
5. Buka alamat yang tampil di terminal (biasanya http://localhost:5173).

## Struktur
- `index.html` — kerangka halaman
- `src/api.js` — pemanggilan TMDB API
- `src/main.js` — router hash dan tampilan
- `src/style.css` — gaya
