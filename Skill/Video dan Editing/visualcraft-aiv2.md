---
tipe: skill
kelompok: "Video & Editing"
ringkasan: "Satu pintu untuk semua pembuatan video visual Visual Craft AI, Reels/TikTok/Shorts 9:16, YouTube 16:9, atau feed 1:1, dari brief sampai MP4 bersuara. Menggabungkan skill visualcraft-ai (katalog 106 gaya dalam 15 kategori, alur produksi, standar seri), motion-format (7 resep gaya, mesin mf.py), lemo-opuscar (gaya film, library render), dan gaya baru \"diorama hukum fisika\" (3D low-poly, buku tua, pa"
tags: [skill]
---
> Skill **visualcraft-aiv2**. Kembali ke [[Daftar Skill]].

**Kapan dipakai:** Satu pintu untuk semua pembuatan video visual Visual Craft AI, Reels/TikTok/Shorts 9:16, YouTube 16:9, atau feed 1:1, dari brief sampai MP4 bersuara. Menggabungkan skill visualcraft-ai (katalog 106 gaya dalam 15 kategori, alur produksi, standar seri), motion-format (7 resep gaya, mesin mf.py), lemo-opuscar (gaya film, library render), dan gaya baru "diorama hukum fisika" (3D low-poly, buku tua, panah emas) serta "diorama lereng senja" (lanskap 3D low-poly, teras sawah, senja) dan "sketsa buku catatan" (sketsa pensil, buku bergaris, flipbook 10 pose per adegan). Pakai setiap kali user meminta video, film, short, promo, explainer, animasi, motion graphic, iklan, atau menyebut nama gaya dari katalog, atau minta gaya visual baru.

# Visual Craft AI v2

Skill ini memilih gaya lalu mengarahkan ke mesin yang tepat. Semua skill sumber ada di `sub/` dan utuh.

## 1. Pilih gaya

| Kebutuhan | Di mana |
|---|---|
| Katalog gaya yang sudah dicek tumpang tindihnya (gaya digabung, gaya mirip dipisah per fungsi) | `gaya/katalog-tunggal.md` (utama) |
| Katalog sumber 106 gaya, aturan memilih di dalam kategori, alur produksi, standar seri tutorial | `sub/visualcraft-ai/SKILL.md` lalu `sub/visualcraft-ai/references/katalog-gaya.md` |
| Resep siap pakai Motion Format: Isometrik Dibongkar, Sejarah 3D Sinematik, Tubuh Manusia Anime, Dunia 2D Bertekstur, Kartun Cel Cerah, Peta Relief Sinematik, Promo Produk & Iklan | `sub/motion-format/SKILL.md` (mesin `scripts/mf.py`) |
| Film gaya Lemo-Opuscar (99 gaya) dan gaya kustom | `sub/lemo-opuscar/SKILL.md`. Library diunduh oleh `scripts/setup.sh` |
| Iklan antarmuka 9:16, langit malam, kartu UI melayang, chat dan komentar | `gaya/kartu-ui-malam.md` + referensi `assets/kartu-ui-malam/scene.html` |
| Iklan antarmuka 9:16, latar krem hangat, kartu UI gelap melayang, kontras dengan dunia hasil gelap, highlight kuning (hex perkiraan, belum diukur) | `gaya/kartu-ui-krem.md` + master prompt `lock visual/Kartu UI Krem-Lock Visual.md` (belum ada scene.html) |
| Diorama 3D low-poly, buku tua, panah emas untuk gaya fisika | `gaya/diorama-hukum-fisika.md` + template `assets/diorama/` |
| Lanskap 3D low-poly saat senja, bukit, teras sawah, pohon bulat, kamera satu jalur, teks serif kaligrafi | `gaya/diorama-lereng-senja.md` + template `assets/diorama-lereng-senja/` |
| Sketsa pensil di buku catatan bergaris, halaman dibalik seperti flipbook, kata kunci merah, sejarah benda sehari-hari | `gaya/sketsa-buku-catatan.md` + template `assets/sketsa-buku-catatan/` + master prompt `lock visual/Sketsa Buku Catatan-Lock Visual.md` |
| Poster vintage berkanvas, penampang tanah berlapis, diagram blok, pita subtitle gelap, kata kunci kuning, geografi/alam | `gaya/poster-lapis-kanvas.md` + template `assets/poster-lapis-kanvas/` + master prompt `lock visual/Poster Lapis Kanvas-Lock Visual.md` |
| Zoom mesin dibongkar ×1→×30, satu kamera, studio pucat ke biru-petrol, HUD mono kuning, label bergaris | `gaya/mesin-dibongkar-zoom.md` + template `assets/mesin-dibongkar-zoom/` + master prompt `lock visual/Mesin Motor Dibongkar-Lock Visual.md` |
| Cerita jalan raya hujan malam, low-poly Three.js, 15 beat, subtitle kuning per kata | `gaya/cerita-jalan-hujan.md` + template `assets/cerita-jalan-hujan/` + master prompt `lock visual/Video Sein Hujan Malam-Lock Visual.md` |
| Claymation tanah liat, diorama terakota bulat, tokoh lebah liat, judul huruf liat (rute tidak tercatat) | `gaya/claymation-tanah-liat.md` + master prompt `lock visual/Claymation Tanah Liat-Lock Visual.md` (belum ada template) |
| Kartun noir 2D 16:9, tokoh kepala putih, siluet hitam, jalan kota malam (rute tidak tercatat) | `gaya/kartun-noir-2d.md` + master prompt `lock visual/Dia Selalu Ada Noir 2D-Lock Visual.md` (belum ada template) |
| Peta Tua Chibi: peta, rute, geografi dengan judul emas | `gaya/peta-tua-chibi.md` + master prompt `lock visual/Peta Tua Chibi-Lock Visual.md` |
| Penampang Rumah 3D: cara kerja alat listrik rumah (RCD, MCB, pompa, kulkas) | `gaya/penampang-rumah-3d.md` + template `assets/penampang-rumah-3d/` + master prompt `lock visual/Penampang Rumah 3D-Lock Visual.md` |
| Isi Gedung Dibongkar 3D: isi bangunan atau benda dibongkar atas ke bawah, Blender | `gaya/isi-gedung-dibongkar-3d.md` + template `assets/isi-gedung-dibongkar-3d/` + master prompt `lock visual/Isi Gedung Dibongkar 3D-Lock Visual.md` |
| Siklus Tumbuh 3D: tanaman tumbuh dengan penghitung umur dan label bergaris | `gaya/siklus-tumbuh-3d.md` + template `assets/siklus-tumbuh-3d/` + master prompt `lock visual/Siklus Tumbuh 3D-Lock Visual Universal.md` |
| Stickman Cerita 3D Low-Poly: cerita dengan tokoh stickman di set 3D low-poly | `gaya/stickman-cerita-3d.md` + template `assets/stickman-cerita-3d/` + master prompt `lock visual/Stickman Cerita 3D Low-Poly-Lock Visual Universal.md` |
| Stickman Kuliner Sejarah 3D Low-Poly: asal-usul kuliner atau sejarah, 16 babak | `gaya/stickman-kuliner-sejarah.md` + template `assets/stickman-kuliner-sejarah/` + master prompt `lock visual/Stickman Kuliner Sejarah 3D Low-Poly-Lock Visual.md` |
| Stickman Gaya Toji: karakter stickman 2D vektor di lingkungan 3D | `gaya/stickman-gaya-toji.md` + template `assets/stickman-gaya-toji/` + master prompt `lock visual/Stickman Gaya Toji-Lock Visual.md` |
| Microwave Sains 3D: sains benda di dapur krem, Blender + teks dari kode | `gaya/microwave-sains-3d.md` + template `assets/microwave-sains-3d/` + master prompt `lock visual/Microwave Sains 3D-Lock Visual.md` |
| Sains Benda Sehari-hari 3D (template universal): versi template dari Microwave Sains; template kode di assets/microwave-sains-3d/ | `gaya/sains-benda-sehari-hari-3d.md` + master prompt `lock visual/Sains Benda Sehari-hari 3D-Lock Visual Universal.md` |
| Kerumunan Kubus 3D: perbandingan ukuran dan ruang | `gaya/kerumunan-kubus-3d.md` + master prompt `lock visual/Kerumunan Kubus 3D-Lock Visual.md` |
| Pelayaran Kayu 3D: kapal dan kayu tradisional | `gaya/pelayaran-kayu-3d.md` + master prompt `lock visual/Pelayaran Kayu 3D-Lock Visual.md` |
| Tutorial Langit Malam: tutorial N langkah dengan maskot dan kartu UI | `gaya/tutorial-langit-malam.md` + master prompt `lock visual/Tutorial Langit Malam-Lock Visual.md` |
| Chalkboard (Papan Tulis 3D): pelajaran di papan tulis hijau | `gaya/chalkboard.md` + master prompt `lock visual/Chalkboard-Lock Visual.md` |
| Rubber Hose 1930s: kartun hitam-putih era 1930-an | `gaya/rubber-hose.md` + master prompt `lock visual/Rubber_Hose-Lock_Visual.md` |
| Crayon Picture Book: buku gambar krayon | `gaya/crayon-picture-book.md` + master prompt `lock visual/Crayon Picture Book-Lock Visual.md` |
| Stained Glass: kaca patri | `gaya/stained-glass.md` + master prompt `lock visual/Stained Glass-Lock Visual.md` |
| Newsreel 1930s: dokumenter film berita lawas | `gaya/newsreel-1930s.md` + master prompt `lock visual/Newsreel 1930s-Lock Visual.md` |
| Copperplate Engraving: ukiran tembaga | `gaya/copperplate-engraving.md` + master prompt `lock visual/Copperplate_Engraving-Lock_Visual.md` |
| Paper Pop-up Book: buku pop-up kertas | `gaya/paper-pop-up-book.md` + master prompt `lock visual/Paper Pop-up Book-Lock Visual.md` |
| Mascot Screencast: panduan produk 16:9 seperti rekaman layar | `gaya/mascot-screencast.md` + master prompt `lock visual/Mascot_Screencast-Lock_Visual.md` |
| Gaya yang tumpang tindih (Cat air, Ukiran tembaga, Gambar teknik) | Pakai pemenang di `gaya/katalog-tunggal.md`. Varian lama diarahkan ke pemenangnya |

Kalau user belum memilih gaya, tawarkan tiga pilihan paling cocok dari katalog (satu kalimat per gaya) dan beri satu rekomendasi. "Terserah" berarti pakai rekomendasi. Kalau user meminta daftar lengkap, tampilkan katalog dari `katalog-gaya.md`.

Tanya satu pertanyaan jika format atau durasi belum jelas: format (9:16 default), durasi, dan gaya yang paling dekat.

## 2. Pipeline umum

1. **Brief dan fakta.** Semua angka di layar hanya dari sumber user. Jangan mengarang angka. Tandai angka yang belum terverifikasi.
2. **Naskah per kalimat.** Satu kalimat, satu file, satu adegan. Kunci sebelum generate suara.
3. **Suara.** Pakai voice yang user tetapkan. Untuk Jefri: Eleven v4, stability 40, similarity 75, atempo 1,12×. Tes satu klip dulu, minta izin sebelum generate semuanya. Jangan memotong klip VO.
4. **Ukur durasi.** `ffprobe` tiap klip. Timeline dihitung dari durasi, bukan ditebak.
5. **Bangun.** Ikuti mesin gaya yang dipilih (lihat tabel).
6. **Gambar uji.** 8–12 frame dalam lembar, dicek sebelum render penuh.
7. **Preview.** Potongan 5 dtk, resolusi rendah, sebelum render penuh.
8. **Render penuh dan serah.** Mix suara, cek dengan `ffprobe` (durasi, resolusi, track audio), baru kirim.

## 3. Aturan yang berlaku untuk semua gaya

- Jangan minta atau simpan API key di chat. Kalau user menempelkannya, sarankan rotate.
- Kredit berbayar (suara, gambar, video) hanya dipakai dengan izin user.
- Frame referensi dari video asli, tidak digambar ulang.
- Standar visual wajib (pemilik, 2026-12-09), berlaku di semua gaya:
  - Objek (burung, rumput, pohon, gunung, awan) semi-realistis 3D, bukan flat: ada tekstur, variasi bentuk, bayangan dari satu arah cahaya.
  - Gerak kamera sinematik seperti film (dolly, tracking, push-in, orbit pelan, rack focus, variasi wide/medium/close-up), bukan kamera statis.
  - Setiap tokoh punya wajah, bentuk kepala, rambut, dan warna kulit yang berbeda.
- Gaya di luar katalog: racik sendiri lewat `sub/motion-format/references/racik-gaya.md`, atau gaya kustom Lemo di `sub/lemo-opuscar`. Simpan di `gaya/` supaya bisa dipakai lagi.

## 4. Menambah gaya baru

1. Tulis `gaya/<nama>.md` dengan palet, tipografi, cahaya, kamera, bahasa visual, dan waktu.
2. Kalau gaya itu 3D, simpan template di `assets/<nama>/`.
3. Tambahkan baris di tabel "Pilih gaya" di atas.
