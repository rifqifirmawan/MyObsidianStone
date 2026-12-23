---
tipe: skill
kelompok: "Video & Editing"
ringkasan: "Membuat video explainer 9:16 bergaya \"denah kertas miring → garis naik jadi maket putih 3D → render senja\" (seperti video \"Cara Membaca Denah Rumah\"), dari satu video referensi sampai MP4 bersuara. Gunakan skill ini setiap kali user ingin meniru atau mereplikasi gaya sebuah video referensi, minta breakdown video lalu bikin versi sendiri dengan adegan berbeda (kafe, villa, toko, resort, peta, skets"
tags: [skill]
---
> Skill **denah-ke-maket-senja**. Kembali ke [[Daftar Skill]].

**Kapan dipakai:** Membuat video explainer 9:16 bergaya "denah kertas miring → garis naik jadi maket putih 3D → render senja" (seperti video "Cara Membaca Denah Rumah"), dari satu video referensi sampai MP4 bersuara. Gunakan skill ini setiap kali user ingin meniru atau mereplikasi gaya sebuah video referensi, minta breakdown video lalu bikin versi sendiri dengan adegan berbeda (kafe, villa, toko, resort, peta, sketsa produk), atau menyebut denah/blueprint/maket/arsitektur jadi 3D dengan highlight emas dan subtitle serif. Pakai juga saat user bilang gaya hasil video terlalu beda dari referensi atau tidak mau sekadar "menggabungkan gaya katalog". Gunakan walau user tidak menyebut Three.js, ffmpeg, atau ElevenLabs.

# Denah → Maket → Senja

Skill ini mereplikasi **satu gaya dari satu video referensi**, bukan meracik gaya dari katalog. Kemiripan datang dari pembongkaran referensi yang teliti (shot demi shot), bukan dari menumpuk beberapa gaya preset. Karena itu urutan kerjanya selalu: bongkar referensi → pilih rute produksi → bangun → verifikasi terhadap referensi.

> Untuk video bergaya lain, pakai skill universal `replikasi-video-referensi` (metode bongkar, klasifikasi tipe, spesifikasi tiga lapis). Skill ini adalah contoh terkerjakan untuk satu gaya.

## Prinsip yang menentukan hasil

1. **Referensi adalah sumber kebenaran.** Setiap keputusan (warna, font, gerak kamera, ritme) dicocokkan dengan frame referensi, bukan dengan selera atau preset. Kalau ragu, ekstrak ulang frame dan lihat.
2. **Satu aksen warna.** Referensi memakai krem + arang + biru ukuran, dan emas hanya untuk hal yang sedang dijelaskan. Menambah warna lain langsung merusak kesan.
3. **Gambar menjelaskan, kamera menyorot.** Setiap kalimat narasi punya satu elemen visual yang menyala. Kamera berhenti di elemen itu. Tanpa pasangan ini video terasa seperti slide.
4. **Satu sumber data untuk 2D dan 3D.** Denah (dinding, pintu, furnitur) ditulis sekali sebagai data; kertas 2D dan maket 3D dibangun dari data yang sama. Itu yang membuat transisi "garis naik jadi ruang" menempel tepat.
5. **Jujur soal batas.** Jalur kode paling jauh dari referensi di babak render senja. Katakan itu di awal dan tawarkan jalur lain (lihat `references/04-fidelitas-dan-rute.md`) sebelum membuang waktu render.
6. **Jangan klaim memakai gaya katalog bila tidak.** Kalau skill/library lain tidak tersedia, bilang apa adanya.

## Alur kerja

Ikuti urutan ini. Gerbang persetujuan user ditandai ⏸.

### 1. Terima referensi dan brief
- Dapatkan file video referensi (path lokal). Tanyakan adegan baru (mis. kafe, villa, toko) dan siapa penontonnya. Durasi default 40–45 dtk, 9:16.
- Cek perangkat sebelum menjanjikan apa pun: `ffmpeg`, `node`, Chrome, GPU. Uji kecepatan render GPU (lihat `references/02-alur-produksi.md`), karena itu menentukan waktu render.

### 2. Bongkar referensi
Baca `references/01-bongkar-referensi.md`. Ringkasnya:
- Ekstrak frame (`scripts/extract_frames.sh`) lalu lihat kontak sheet dan crop dekat.
- Tulis tabel shot: waktu, kamera, isi layar, highlight, subtitle, narasi.
- Ambil palet (`scripts/sample_color.sh`), tipografi, dan pola transisi.
- Transkrip audio referensi bila ada, untuk ritme narasi.
- Tuliskan dugaan alur produksi aslinya, diberi label **dugaan**.

⏸ Tunjukkan breakdown ke user dan minta koreksi sebelum membangun.

### 3. Pilih rute
Baca `references/04-fidelitas-dan-rute.md`. Tawarkan kode / hybrid / Blender dengan estimasi kemiripan dan biaya waktu. Rekomendasi default: **hybrid**, yaitu denah dan anotasi dari kode, render senja dari gambar AI atau Blender bila hardware cukup.

### 4. Bangun scene
- Salin `assets/template/` ke folder proyek baru (mis. `video-<topik>/`), lalu `npm install`.
- Ganti data denah (`walls`, `doors`, `tables`, `plants`, label) dan teks. Struktur kode dan alasannya ada di `references/02-alur-produksi.md`.
- Tulis `gaya.md` dengan apa yang dikunci dari referensi.

### 5. Gambar uji
Render 4–6 frame diam di titik kunci (`shot.mjs`), gabung jadi satu lembar, bandingkan dengan frame referensi berdampingan. ⏸ User menyetujui gambar uji dan naskah.

### 6. Naskah dan suara
- Naskah per adegan, pendek, satu gagasan per kalimat. Angka ditulis sebagai ucapan ("empat ratus", "delapan meter").
- ⏸ Minta persetujuan sebelum memakai kredit suara. Tes adegan 1 dulu, baru sisanya.
- Pakai pengaturan suara yang user tetapkan. Kalau user belum menetapkan, tanya. Jangan menebak voice id.
- Bangun audio dengan `scripts/build_audio.py` (atur kecepatan, ukur durasi, mix), lalu sesuaikan waktu adegan dengan durasi suara (lihat "Peta waktu" di `references/02-alur-produksi.md`).

### 7. Preview lalu render penuh
- Preview 10 dtk, resolusi dan fps rendah, supaya user menilai framing dan subtitle murah.
- Render penuh lewat GPU di latar belakang. Beri tahu perkiraan selesai dan bahwa file MP4 belum bisa dibuka sebelum render selesai.
- Mux suara, verifikasi durasi dan adanya track audio, kirim file.

### 8. Laporan
Sebutkan path MP4, durasi, dan 1–2 hal yang mungkin ingin direvisi. Katakan apa yang belum diverifikasi (mis. belum menonton penuh). Jangan menyebut hasil "sama persis" dengan referensi.

## Kapan membaca file referensi

| Kebutuhan | File |
|---|---|
| Membongkar video referensi, template tabel shot, contoh breakdown video denah rumah | `references/01-bongkar-referensi.md` |
| Alur produksi teknis, struktur scene, perintah, peta waktu | `references/02-alur-produksi.md` |
| Bug yang sudah dialami dan cara menghindarinya | `references/03-pelajaran-teknis.md` |
| Batas fidelitas, pilihan kode/hybrid/AI/Blender | `references/04-fidelitas-dan-rute.md` |

## Yang tidak boleh dilakukan
- Memakai kredit ElevenLabs atau generator gambar tanpa persetujuan.
- Meminta API key.
- Mengklaim video memakai gaya katalog tertentu bila tidak.
- Menjanjikan kemiripan di atas yang bisa dicapai rute yang dipilih.
