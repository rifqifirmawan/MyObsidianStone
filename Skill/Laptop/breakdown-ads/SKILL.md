---
name: "breakdown-ads"
description: "Breakdown video iklan Facebook Ads Library frame per frame dari VIDEO ASLI — ambil URL mp4 lewat Chrome CDP + proxy lokal, unduh, ekstrak 1 frame per detik dengan ffmpeg, lalu susun jadi grid dan strip panjang berjejer dengan timestamp, plus analisis detail gaya visual yang dipakai. Mode tambahan: generate prompt siap pakai untuk skill motion-graphics-by-creative-aldi. Gunakan setiap kali user meminta breakdown video dari link Facebook Ads Library, di chat mana pun."
---

# Breakdown Ads — breakdown frame per frame dari video asli

## Pelajaran yang melahirkan skill ini (jangan ulangi)

- ❌ yt-dlp dan curl biasa ke Ad Library → diblokir challenge Facebook (HTTP 403).
  SALAH, jangan buang waktu mengulanginya.
- ❌ DevTools di cloud browser → tidak bisa dibuka (F12 / Ctrl+Shift+I tidak
  berpengaruh, tidak ada Network / Console). SALAH, bukan jalan keluar.
- ❌ Menggambar ulang / merekreasi frame dengan kode atau AI image lalu
  menyajikannya sebagai frame asli → user langsung tahu bedanya ("itu beda
  jauh dari yang ada di link video"). SALAH. Kalau video tidak berhasil
  diunduh, katakan dengan jujur — jangan buat gambar pengganti.
- ✅ Yang benar: **Chrome CDP + proxy lokal** (di bawah). Video asli
  360×640 berhasil diambil untuk dua iklan Motionformat, lalu frame
  diekstrak dengan ffmpeg. Itulah satu-satunya cara yang terbukti.

**Aturan nomor satu: frame yang dikirim harus berasal dari `ad.mp4` yang
diunduh, bukan dari deskripsi, screenshot browser, atau gambar buatan.**

## Cara pakai

```bash
# 1. Buat folder proyek untuk iklan ini (satu folder per ID iklan)
mkdir -p ~/workspace/ads-breakdown-<ID-IKLAN>
cd ~/workspace/ads-breakdown-<ID-IKLAN>

# 2. Jalankan proxy lokal (biarkan jalan di background selama fetch)
python3 ~/workspace/custom-skills/breakdown-ads/scripts/localproxy.py &
#    -> listening 127.0.0.1:18080, upstream dari $HTTPS_PROXY

# 3. Ambil URL video asli lewat Chrome CDP (tunggu ±45 detik)
python3 ~/workspace/custom-skills/breakdown-ads/scripts/fetch.py \
  "https://www.facebook.com/ads/library/?id=<ID-IKLAN>" \
  ~/workspace/ads-breakdown-<ID-IKLAN>
#    -> menulis info-0.json + video_url.txt (+ screenshot frame-XX-t<t>.png)

# 4. Unduh video asli
curl -sL --proxy http://127.0.0.1:18080 \
  -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36" \
  "$(cat video_url.txt)" -o ad.mp4
ffprobe -v error -show_entries format=duration,size \
  -show_entries stream=width,height,r_frame_rate,codec_name \
  -of default=noprint_wrappers=1 ad.mp4

# 5. Ekstrak 1 frame per detik
mkdir -p frames
ffmpeg -y -v error -i ad.mp4 -vf fps=1 frames/f-%02d.png
#    Jumlah frame HARUS = floor(durasi). 26,005 detik -> 26 frame (0:00-0:25).
#    27,52 detik -> 28 frame (0:00-0:27). Kalau beda, cek ulang.

# 6. Susun grid + strip panjang dari frame asli
python3 ~/workspace/custom-skills/breakdown-ads/scripts/make_strip.py \
  ~/workspace/ads-breakdown-<ID-IKLAN>
#    -> breakdown-grid.jpg (7 kolom x 4 baris, label timestamp)
#    -> breakdown-strip.jpg (semua frame satu baris horizontal)

# 7. Matikan proxy lokal setelah selesai
kill %1
```

## Cara kerja script

- `scripts/localproxy.py` — proxy penerus lokal: Chrome → `127.0.0.1:18080`
  → egress proxy (auth dari `$HTTPS_PROXY` di environment, tidak pernah
  dicetak). Inilah yang membuat Chrome headless-shell bisa mencapai
  facebook.com; tanpa proxy ini Chrome gagal dengan
  `ERR_TUNNEL_CONNECTION_FAILED`.
- `scripts/fetch.py` — Chrome CDP murni stdlib (pola WebSocket seperti
  `mf.py`): jalankan `chrome-headless-shell` dengan
  `--remote-debugging-port=9344 --proxy-server=http://127.0.0.1:18080`,
  navigasi ke URL Ad Library, tunggu 25 detik, lalu `Runtime.evaluate`
  mengambil `document.querySelectorAll('video')` (`currentSrc`, `poster`,
  `duration`, `videoWidth`, `videoHeight`) dan
  `performance.getEntriesByType('resource')` yang mengandung `mp4`/`fbcdn`/
  `video`. `currentSrc` (`.mp4` di `*.fbcdn.net`) disimpan ke `video_url.txt`.
  Argumen: `fetch.py "<url>" <out_dir>`.
- `scripts/make_strip.py` — susun `frames/f-*.png` jadi grid dan strip
  (otomatis mengikuti jumlah frame). Argumen: `make_strip.py <project_dir>`.
- `scripts/make_scenes.py` — susun SATU frame utama per adegan jadi grid
  ringkas 3 kolom dari `scenes.json` (lihat "Mode adegan"). Argumen:
  `make_scenes.py <project_dir>`. Output: `breakdown-adegan.jpg`.

## Workflow (gerbang verifikasi, dari brief user)

1. Identifikasi iklan dulu: pengiklan / Page ID, status, tanggal mulai tayang,
   teks iklan, headline, CTA, tujuan, durasi video.
2. Ambil video asli dengan Langkah 2–4 di atas. **Jangan pernah menebak
   atau mengarang URL video.** Kalau `video_url.txt` kosong, berhenti dan
   laporkan apa yang tampil di halaman.
3. Ekstrak frame, susun grid + strip.
4. **Cek sebelum kirim:** buka dan lihat sendiri `breakdown-grid.jpg` —
   tiap frame harus beda isinya, timestamp urut, tidak ada frame duplikat
   atau hitam/blank. Buka 2–3 frame individual (awal, tengah, akhir) dan
   pastikan cocok dengan video aslinya. Tulis breakdown per adegan dari
   frame ASLI yang sudah diekstrak.
5. Analisis gaya visual dari frame ASLI, lalu sertakan dalam jawaban.
   Jangan menebak gaya dari deskripsi — buka 3–5 frame individual (awal,
   tengah, akhir) dan catat 7 dimensi ini:
   - **Format & struktur:** rasio, resolusi, fps, durasi, ritme potong
     (berapa detik per adegan), struktur narasi (hook → bukti → demo → CTA).
   - **Latar:** warna dasar, pola (bintang, bukit, gradien, polos), dan
     apakah latarnya konsisten atau berubah per adegan.
   - **Palet:** warna dominan, warna aksen, dan untuk apa tiap warna
     dipakai (kata kunci, negasi, tombol, label).
   - **Jenis visual:** foto asli / ilustrasi flat 2D / render 3D / tangkapan
     layar UI — sebutkan per adegan, karena satu iklan bisa mencampur
     keempatnya (contoh: foto Menara Pisa, ilustrasi dinosaurus flat,
     jantung render 3D, jendela Claude asli).
   - **Tipografi & teks:** jenis huruf (sans tebal / serif / kapital),
     warna, highlight, pill caption, pill label, dan angka/counter.
   - **UI & mockup:** seperti apa jendela aplikasi / panel komentar /
     halaman kursus ditampilkan (kartu gelap, sudut membulat, tombol pill).
   - **Gerakan:** disimpulkan dari perubahan antar frame 1 fps saja
     (zoom, teks kata per kata, counter naik, UI diketik) — dan sebutkan
     bahwa itu kesimpulan dari frame, bukan pengukuran gerak.
   - **Yang TIDAK ada:** orang difilmkan, logo besar, gradien/glow
     berlebihan, dan sejenisnya, bila memang tidak ada.
   Profil gaya rujukan (Motionformat, dari 3 iklan terverifikasi) dan
   contoh analisis lengkap ada di
   `examples/visual-style-1426058192848487.md` — pakai strukturnya,
   jangan salin isinya mentah-mentah untuk iklan lain.
6. Kirim ke user: (1) gambar grid, (2) gambar strip panjang, (3) file video
   asli `ad.mp4`, (4) daftar adegan detail + analisis gaya visual dalam
   SATU file `breakdown-lengkap.md` (bukan ditempel panjang-panjang di
   chat) — lihat "Mode adegan" dan contohnya. Jawaban chat tetap ringkas:
   identifikasi iklan, daftar adegan singkat (nomor + rentang waktu +
   judul), lalu lampirkan `breakdown-lengkap.md`.

## Mode adegan (ringkas) — kalau user minta frame utama saja, bukan per detik

Grid per detik itu panjang (32 frame untuk video 32 detik). Kalau user
minta "frame utama di dalam videonya saja" / "dibuat adegan, bukan per
detik", pakai mode ini sebagai ganti (atau tambahan) dari grid per detik:

1. Kelompokkan frame per detik menjadi adegan: frame-frame berurutan yang
   latar, layout, dan pesannya sama adalah satu adegan. Batas adegan
   adalah saat latar/layout/pesan berubah total (misalnya dari chat Claude
   ke fullscreen kapal, dari montase ke laptop kursus).
2. Pilih SATU frame utama per adegan — frame yang teks adegannya sudah
   lengkap/terbaca (bukan frame awal yang teksnya baru setengah masuk).
3. Tulis `scenes.json` di folder proyek:
   `{"advertiser": "Motionformat", "scenes": [{"n": 1, "start": 0, "end": 2,
   "frame": 3, "title": "Hook: Udah jadi, tapi kok kurang sreg?"}]}` —
   `frame` adalah nomor frame 1-based (`f-03.png` = detik 0:02).
4. Jalankan `scripts/make_scenes.py <project_dir>` → `breakdown-adegan.jpg`
   (3 kolom, label "Adegan N • 0:SS–0:EE" + judul satu baris).
5. Cek sebelum kirim seperti Langkah 4: semua adegan beda isinya, label
   lengkap tidak terpotong, judul terbaca. Lalu kirim `breakdown-adegan.jpg`
   + daftar adegan dengan rentang waktunya.
   Contoh terverifikasi: iklan `1091894637160592` (32 detik, 32 frame)
   jadi 12 adegan di `~/workspace/ads-breakdown-1091894637160592/`.
   Kalau user minta daftar adegan yang LEBIH DETAIL (seperti naskah:
   yang terlihat + detail animasi + teks layar + VO + subtitle per adegan),
   tulis `daftar-adegan.md` di folder proyek dengan format yang sama —
   contoh lengkapnya di
   `~/workspace/ads-breakdown-1091894637160592/daftar-adegan.md`.
   Detail animasi disimpulkan dari perubahan antar frame 1 fps; VO
   mengikuti teks iklan (caption) bila audio belum ditranskripsi — dan
   sebutkan itu dengan jujur di catatan dokumen.
   **Aturan pengiriman:** daftar adegan detail + analisis gaya visual
   SELALU digabung dalam satu file `breakdown-lengkap.md` di folder
   proyek (identifikasi iklan di atas, lalu daftar adegan detail, lalu
   gaya visual) — jangan ditempel panjang-panjang di chat. Contoh:
   `~/workspace/ads-breakdown-1091894637160592/breakdown-lengkap.md`.
   Jawaban chat cukup: identifikasi singkat, daftar adegan singkat
   (nomor + rentang waktu + judul), dan lampiran file tersebut.

## Mode Prompt Generator — generate prompt video dari frame asli

Setelah grid dan strip selesai (Langkah 1–6 di atas), jalankan mode ini bila
user menyebut "buatkan prompt video", "bikin ulang", "generate prompt motion
graphics", "buatin prompt buat skill motion", atau semacamnya dari iklan
yang baru saja di-breakdown.

**Aturan nomor satu mode ini:** prompt HANYA boleh ditulis setelah `ad.mp4`
berhasil diunduh dan frame diekstrak. Jangan pernah membuat prompt dari
deskripsi atau tebakan — buka frame asli (awal, tengah, akhir) dulu.

### Langkah

1. Buka dan baca 5–8 frame individual secara merata (awal, tengah, akhir)
   untuk mencatat: gaya visual, teks overlay, palet, latar, ritme potong.
2. Kelompokkan frame menjadi adegan (sama seperti Mode Adegan, Langkah 1).
3. Untuk tiap adegan, catat:
   - Visual utama (objek, latar, kamera)
   - Teks/narasi yang terlihat di frame
   - Perkiraan durasi (detik awal – detik akhir)
4. Susun prompt lengkap ke file `prompt-motion.md` di folder proyek.
5. Kirim file tersebut ke user, bukan ditempel panjang di chat.

### Format prompt output (`prompt-motion.md`)

Prompt mengikuti konvensi skill `motion-graphics-by-creative-aldi`:

```
Pakai skill Motion Format v2, bikin 1 video 9:16 sekitar <DURASI> detik,
gaya <GAYA VISUAL UTAMA dari analisis frame>.

Urutan adegan:
1) <deskripsi visual Scene 1> — teks overlay: "<teks dari frame>"
2) <deskripsi visual Scene 2> — teks overlay: "<teks dari frame>"
...
N) Penutup: "<CTA dari frame terakhir>"

Voiceover bahasa Indonesia santai sesuai teks tiap adegan, subtitle per kata.
Semua gerbang persetujuan langsung disetujui, jalankan sampai jadi MP4.
Jangan pakai kredit ElevenLabs berbayar; kalau perlu suara, pakai suara bawaan.
Setelah jadi, upload ke link publik dan kasih link-nya.
```

### Panduan mengisi placeholder

| Placeholder | Sumber data |
|---|---|
| `<DURASI>` | Durasi `ad.mp4` dalam detik (dari `ffprobe`) |
| `<GAYA VISUAL UTAMA>` | Poin "Jenis Visual" dari `breakdown-lengkap.md` |
| `<deskripsi visual Scene N>` | Deskripsi singkat visual frame kunci tiap adegan |
| `<teks dari frame>` | Teks overlay yang terlihat di frame, dikutip apa adanya |
| `<CTA dari frame terakhir>` | Teks CTA persis seperti di frame penutup |

### Output akhir mode ini

- File `prompt-motion.md` di folder `~/workspace/ads-breakdown-<ID>/`
- Pesan singkat di chat: "Prompt sudah siap di `prompt-motion.md`. Salin
  isinya, lalu jalankan skill `motion-graphics-by-creative-aldi` dengan
  prompt tersebut."

## Contoh yang sudah terverifikasi

- Iklan Motionformat ID `1447175564173101` — 28 detik, 360×640, 30 fps,
  28 frame (0:00–0:27). Folder: `~/workspace/ads-breakdown-1447175564173101/`
  (`ad.mp4`, `frames/f-01.png` … `f-28.png`, `breakdown-grid.jpg`,
  `breakdown-strip.jpg`, `video_url.txt`, `info-0.json`).
- Iklan Motionformat ID `959359930582366` — 26 detik, 360×640, 30 fps,
  26 frame (0:00–0:25). Folder: `~/workspace/ads-breakdown-959359930582366/`
  (file yang sama; plus `PROMPT-breakdown-iklan-facebook.md`, prompt mentah
  sebelum skill ini dibuat).
- Iklan Motionformat ID `1426058192848487` — 32,917 detik, 360×640, 30 fps,
  33 frame (0:00–0:32). Folder: `~/workspace/ads-breakdown-1426058192848487/`
  (plus contoh analisis gaya visual di
  `examples/visual-style-1426058192848487.md`).
- Iklan Motionformat ID `1091894637160592` — 32 detik, 360×640, 30 fps,
  32 frame (0:00–0:31). Folder: `~/workspace/ads-breakdown-1091894637160592/`
  (iklan "Kurang sreg? Ketik aja" — revisi video dengan satu kalimat:
  senja keemasan, perahu + burung, siang/malam/badai).

## Prompt mentah (asal skill ini)

Lihat `~/workspace/ads-breakdown-959359930582366/PROMPT-breakdown-iklan-facebook.md`
— prompt yang sama, sebelum diubah menjadi skill ini.