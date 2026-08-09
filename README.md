# Bali Itinerary Tracker — 15–18 Agustus 2026

Website tracker sederhana (mobile-first, Notion-style) untuk itinerary Bali,
dengan progress check-off, tautan Google Maps per tempat, estimasi biaya, dan
tema terang/gelap.

## Struktur

- `index.html` — struktur halaman
- `style.css` — tema Notion-like (light/dark), aksen ocean blue
- `app.js` — data itinerary, logika tracker, localStorage, totals biaya
- `docs/` — ADR dan glossary

## Menjalankan lokal

Buka `index.html` langsung di browser, atau:

```sh
python3 -m http.server 8080
# lalu buka http://localhost:8080
```

## Mengubah itinerary

Semua data ada di array `DAYS` di `app.js`. Tiap aktivitas punya field:
`time`, `title`, `place`, `cost` (`{min, max}`), `note`, `link`.

## Deploy (GitHub Pages)

1. Buat repo & push:
   ```sh
   git init && git add . && git commit -m "Initial itinerary tracker"
   gh repo create bali-itinerary --public --source=. --push
   ```
2. Aktifkan Pages: repo → **Settings → Pages** → source `main` branch (root).
3. URL: `https://<user>.github.io/bali-itinerary/`
