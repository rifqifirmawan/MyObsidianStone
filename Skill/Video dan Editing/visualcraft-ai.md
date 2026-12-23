---
tipe: skill
kelompok: "Video & Editing"
ringkasan: "Bikin video/film motion graphic yang digambar sepenuhnya dengan kode, dari brief sampai MP4 bersuara — gabungan Motion Format (7 resep gaya, mesin mf.py, alur Shorts/tutorial) dan Lemo-Opuscar (99 gaya film, library ~/lemo-opuscar, mesin core/render). Total katalog 106 gaya. Gunakan setiap kali user meminta \"video\", \"film\", \"short\", \"promo\", \"explainer\", \"video edukasi\", \"animasi\", \"motion graphic"
tags: [skill]
---
> Skill **visualcraft-ai**. Kembali ke [[Daftar Skill]].

**Kapan dipakai:** Bikin video/film motion graphic yang digambar sepenuhnya dengan kode, dari brief sampai MP4 bersuara — gabungan Motion Format (7 resep gaya, mesin mf.py, alur Shorts/tutorial) dan Lemo-Opuscar (99 gaya film, library ~/lemo-opuscar, mesin core/render). Total katalog 106 gaya. Gunakan setiap kali user meminta "video", "film", "short", "promo", "explainer", "video edukasi", "animasi", "motion graphic", menyebut nama gaya apa pun dari katalog (mis. Watercolor, Ukiyo-e, Isometrik Dibongkar, Peta Relief, Neon Tubes, Swiss Motion Graphics), meminta daftar gaya visual, ingin mengubah gaya jadi gaya miliknya sendiri, atau merevisi video yang dibuat dengan skill ini. Untuk seri tutorial VisualCraft AI, standar seri di references/standar-seri.md WAJIB berlaku. Bukan untuk mengedit/memotong/mengonversi file video yang sudah ada.

# VisualCraft AI — satu skill, dua mesin, 106 gaya

Skill payung hasil penggabungan:

| Sumber | Yang diambil | Letak aslinya (sumber kebenaran, jangan diduplikasi) |
|---|---|---|
| **Motion Format** | 7 resep gaya, mesin `mf.py`, alur produksi Shorts/tutorial dengan gerbang persetujuan | `~/workspace/custom-skills/visualcraft-aiv2/sub/motion-format/` |
| **Lemo-Opuscar** | 99 gaya film (`STYLE.md` per gaya), panduan DIRECTOR/TECHNIQUE, mesin render library | skill `~/workspace/custom-skills/visualcraft-aiv2/sub/lemo-opuscar/`, library `~/lemo-opuscar/` |

Prinsip gabungan: **satu sutradara, dua mesin.** Alur, gerbang persetujuan, dan standar
kualitas di skill ini yang memegang kendali. Mesin dipilih dari asal gaya yang dipilih
user — jangan mencampur dua mesin di dalam satu film.

## 1. Router mesin

| Pilihan gaya user | Mesin | Baca dulu |
|---|---|---|
| Salah satu dari 7 gaya Motion Format, gaya racikan sendiri, format 9:16 Shorts/Reels/TikTok, atau seri tutorial VisualCraft | **Mesin A — Motion Format** (`mf.py`) | `references/mesin-a-motion-format.md` + resep di `motion-format/references/gaya/<id>.md` |
| Salah satu dari 99 gaya Lemo-Opuscar, atau film 16:9 yang menuntut kesetiaan pada `STYLE.md` Lemo | **Mesin B — Lemo** (`core/render` di library) | `references/mesin-b-lemo.md` + `~/lemo-opuscar/AGENTS.md` + `styles/<slug>/STYLE.md` |
| Beberapa gaya beririsan di dalam kategori yang sama (isometrik, peta, kartun cel, cat air, ukiran, promo) | Lihat `references/katalog-gaya.md` bagian "Catatan penempatan gaya [MF]" dan "Aturan memilih di dalam kategori" | — |
| User belum memilih gaya | Tawarkan 3 pilihan paling cocok dari katalog 106 (satu kalimat bergambar per gaya + 1 rekomendasi). "Terserah" = pakai rekomendasi. Diminta daftar lengkap → tampilkan katalog dari `references/katalog-gaya.md` | — |

Gaya yang disebut user secara eksplisit selalu menang: jangan menawarkan gaya lain,
jangan bertanya gaya lagi.

## 2. Alur produksi gabungan (ikuti urutannya)

Gerbang persetujuan gaya Kenneth berlaku di kedua mesin: **visual dulu, suara
belakangan** — gaya adalah yang paling sering direvisi, dan suara yang dibuat terlalu
awal membuang kredit.

| # | Langkah | Hasil | Gerbang |
|---|---|---|---|
| 1 | **Brief** — kumpulkan 5 hal (mau bikin apa, topik/bahan, untuk siapa, durasi, format) + suara, dalam maks. 1 ronde pertanyaan | ringkasan brief | — |
| 2 | **Gaya** — pakai gaya yang disebut, atau tawarkan 3 dari katalog 106 | `gaya.md` di folder proyek | user setuju |
| 3 | **Treatment ringkas + gambar uji adegan 1** — tulis struktur cerita singkat, lalu bangun adegan 1 saja dengan mutu final, tanpa suara; kirim potret resolusi penuh satu per satu (bukan lembar tile kecil) | `TREATMENT.md`, 3 potret adegan 1 | user setuju |
| 4 | **Naskah per adegan** — kalimat lisan pendek, angka ditulis seperti diucapkan, sebutkan perkiraan karakter/kredit suara | `naskah.md` | user setuju |
| 5 | **Suara** — tes adegan 1 dulu, dengarkan user, baru sisanya. Suara utama: ElevenLabs (alur web app, lihat `references/standar-seri.md`). TTS library Lemo (Kokoro) hanya cadangan bila user memilihnya | `assets/audio/*.mp3` | user dengar tes |
| 6 | **Bangun semua adegan** mengikuti waktu suara (bukan sebaliknya); elemen harus benar-benar bergerak — zoom/pan di atas gambar diam BUKAN animasi | adegan lengkap | cek sendiri via potret |
| 7 | **Pratinjau & revisi** — sebelum render final, SELALU kirim preview full kualitas rendah (dengan audio) dan tunggu OK user. Revisi: cadangan dulu, ubah hanya yang diminta, 1 pesan = 1 revisi | preview low quality | user OK |
| 8 | **Render final** — kualitas penuh, verifikasi durasi + 1 frame cek + level audio, laporkan path, durasi, dan 1–2 hal yang mungkin ingin direvisi | `<proyek>.mp4` | — |

Rincian tiap langkah, templat `gaya.md`/`naskah.md`/`TREATMENT.md`: `references/alur-produksi.md`.

## 3. Katalog gaya

106 gaya DILEBUR dalam 1 katalog gabungan: 15 kategori berdasarkan rupa
visual (bukan asal skill). Gaya asal Motion Format ditandai [MF] di katalog
dan memakai Mesin A; sisanya Mesin B. Daftar lengkap + catatan penempatan
gaya [MF] + aturan memilih di dalam kategori: `references/katalog-gaya.md`.
Bila user meminta daftar gaya, tampilkan katalog gabungan itu — jangan lagi
menyajikan daftar per skill sumber.

- Gaya Lemo ditandai ✦ (Text Flash Cuts, Comic History Cartoon, Manga Panels)
  menggambar karakter dengan image generator yang disediakan user; tanpa itu
  filmnya tidak bisa dimulai — tawarkan gaya lain, jangan menggambar karakter
  dengan kode sebagai pengganti diam-diam.
- Gaya di luar katalog → racik sendiri: Mesin A pakai `motion-format/references/racik-gaya.md`;
  gaya racikan yang mau disimpan permanen mengikuti pola "my styles" Lemo
  (`~/lemo-opuscar/MY-STYLES.md`, disimpan di `~/lemo-my-styles/`).

## 4. Standar yang selalu berlaku

- **Video, bukan slide.** Kamera/lapisan selalu bergerak; detik 0–2 adalah hook visual.
- **Teks terbaca**, di zona aman, kontras kuat; fakta di layar = fakta di naskah, tidak mengarang angka.
- **Naskah verbatim dari user = verbatim.** Bila ada yang janggal (mis. durasi
  naskah tidak cocok dengan janji judul), sampaikan apa adanya, jangan memoles diam-diam.
- **File visual yang dikirim user dipakai apa adanya, full-frame, lebih dulu** —
  sebelum menggambar ulang atau memvariasikannya.
- **Platform/produk nyata yang tampil di layar** memakai tangkapan asli + logo asli
  terverifikasi; rekonstruksi harus dilabeli rekonstruksi dan tidak boleh melewati gerbang persetujuan.
- **Gender narator yang disebut user adalah filter keras**, bukan bahan tukar.
  Revisi audio selalu memakai nama file baru yang unik.
- **Cek file sebelum mengirim**: nama + ekstensi di pesan harus persis sama dengan file di disk.
- Khusus **seri tutorial VisualCraft AI**: `references/standar-seri.md` mengalahkan
  semua default di atas bila bertentangan (intro logo, background, dark mode,
  tanpa eyebrow, tagline penutup, suara Jefri).

## 5. Mesin (ringkas)

- Mesin A: `python3 ~/workspace/custom-skills/visualcraft-aiv2/sub/motion-format/scripts/mf.py …`
  (baru / rakit / potret / kata / cadangan / render). Aturan emas: semua gerak
  dihitung dari waktu `t` di `SCENE.frame(t)`; dilarang `Date`, `requestAnimationFrame`,
  `Math.random()` tanpa benih. Rincian: `references/mesin-a-motion-format.md`.
- Mesin B: jalankan `sh ~/workspace/custom-skills/visualcraft-aiv2/sub/lemo-opuscar/scripts/setup.sh`
  dari library untuk mendapat `LIB=<path>`; render dari `$LIB` dengan path proyek
  absolut. Paket deps (`setup.sh deps`) hanya diinstall saat film pertama dibuat,
  di background. Rincian: `references/mesin-b-lemo.md`.
- Jangan menjalankan dua render Mesin A bersamaan pada port debug yang sama —
  pakai `MF_PORT` berbeda per proyek dan verifikasi durasi + frame tiap segmen.

## 6. Lisensi & distribusi

Skill ini dirakit untuk pemakaian pribadi Kenneth dari dua sumber berlisensi
berbeda (Motion Format: lisensi pembeli; Lemo-Opuscar: lisensi di `~/lemo-opuscar/LICENSE`).
Jangan membagikan/menjual skill gabungan ini sebagai paket ke pihak lain tanpa
memeriksa batas redistribusi kedua lisensi itu terlebih dulu.
