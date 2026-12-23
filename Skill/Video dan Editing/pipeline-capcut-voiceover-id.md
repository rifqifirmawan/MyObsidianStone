---
tipe: skill
kelompok: "Video & Editing"
ringkasan: "Pipeline lengkap naskah Bahasa Indonesia menjadi video jadi seperti CapCut — voice over natural (edge-tts id-ID, Piper offline, Kokoro/Chatterbox), potong senyap otomatis, kaption kata-per-kata, timeline Remotion/OpenCut/draft CapCut, render 9:16 dan 16:9, dan QC loudness. Gunakan setiap kali user meminta edit video, voice over, kaption otomatis, video faceless, Shorts/Reels/TikTok dari naskah, at"
tags: [skill]
---
> Skill **pipeline-capcut-voiceover-id**. Kembali ke [[Daftar Skill]].

**Kapan dipakai:** Pipeline lengkap naskah Bahasa Indonesia menjadi video jadi seperti CapCut — voice over natural (edge-tts id-ID, Piper offline, Kokoro/Chatterbox), potong senyap otomatis, kaption kata-per-kata, timeline Remotion/OpenCut/draft CapCut, render 9:16 dan 16:9, dan QC loudness. Gunakan setiap kali user meminta edit video, voice over, kaption otomatis, video faceless, Shorts/Reels/TikTok dari naskah, atau merapikan footage mentah.

# Pipeline CapCut + Voice Over Bahasa Indonesia

Satu alur, lima tahap. Jangan lompat tahap: durasi VO menentukan durasi adegan,
kaption mengikuti VO, bukan sebaliknya.

## Tahap 1 — Naskah per adegan
- Pecah naskah jadi adegan 3–7 detik, satu ide per adegan, hook di 3 detik pertama.
- Tulis angka sebagai kata bila dibaca VO ("seratus ribu", bukan "100.000"),
  kecuali harga/tanggal yang memang harus tampil sebagai teks layar.
- Simpan sebagai `naskah.txt`, satu adegan per baris kosong (lihat pipeline/contoh).

## Tahap 2 — Voice over (pilih satu jalur)
1. **Terbaik & gratis untuk Bahasa Indonesia: edge-tts** (online, tanpa API key).
   Suara: `id-ID-GadisNeural` (perempuan) / `id-ID-ArdiNeural` (laki-laki).
   `python pipeline/buat_vo.py naskah.txt --voice id-ID-ArdiNeural --rate +5%`
   Hasil: `vo.mp3` + `vo.srt` sinkron. Catatan: layanan Microsoft Edge Read Aloud
   tidak resmi untuk komersial — untuk produk berbayar pakai Azure Speech resmi
   atau ElevenLabs.
2. **Offline penuh: Piper** suara `id_ID-news_tts-medium` (cek lisensi suara di
   MODEL_CARD sebelum komersial). Kualitas di bawah edge-tts, tapi tanpa internet.
3. **Bahasa Inggris premium offline: Kokoro-82M** (Apache-2.0, CPU bisa).
4. **Voice cloning**: hanya suara sendiri/berizin tertulis. Chatterbox (MIT,
   multilingual belum termasuk Indonesia; ada fine-tune Indonesia komunitas —
   verifikasi lisensi modelnya dulu). XTTS-v2 dan F5-TTS bobotnya non-komersial,
   jangan untuk monetisasi.

Atur kecepatan di VO (+0% s.d. +15% untuk Shorts), jangan time-stretch sesudahnya.
Normalisasi akhir -14 LUFS untuk Shorts/Reels/TikTok.

## Tahap 3 — Rapikan footage
- Potong senyap/jeda: **auto-editor** (Unlicense) —
  `auto-editor input.mp4 --edit audio:threshold=0.04 --margin 0.15s`
- Potong/gabung presisi tanpa re-encode: LosslessCut (panduan di folder panduan/).
- Reframe 9:16: crop tengah + blur background, atau skill `vertical-shorts`.

## Tahap 4 — Kaption kata-per-kata
- Dari VO edge-tts: SRT sudah sinkron, tinggal gaya.
- Dari audio lain: **faster-whisper** (MIT) `word_timestamps=True`, model
  `large-v3-turbo` (GPU) atau `medium` int8 (CPU). Skrip: pipeline/buat_kaption.py.
- Gaya CapCut: 3–5 kata per baris, kata aktif berwarna (kuning/hijau), stroke
  hitam tebal, posisi aman di atas UI platform (hindari 15% terbawah 9:16).
- Render kaption di Remotion (skill remotion-captions) atau bakar via FFmpeg ASS.

## Tahap 5 — Timeline & render (pilih permukaan)
- **Draft CapCut asli** (manusia poles terakhir): `repos/capcut-cli` (MIT) untuk
  CapCut internasional, `repos/pyJianYingDraft` (Apache-2.0) untuk JianYing.
  Format draft bisa berubah tiap update ByteDance — uji 1 draft dulu.
- **Programmatic/motion graphic**: Remotion + skill remotion-* di paket ini.
  Lisensi Remotion gratis untuk individu & perusahaan ≤3 orang.
- **Editor GUI gratis**: OpenCut (MIT, versi classic yang stabil hari ini).
- **Otomatis penuh dari topik**: MoneyPrinterTurbo (MIT) — lihat panduan,
  jangan jalankan tanpa membaca risikonya, kunci API hanya di config lokal.
- Export: 1080x1920 (9:16) / 1920x1080 (16:9), H.264, 30fps, audio AAC 192k.

## QC sebelum kirim
- Tonton penuh 1x tanpa jeda; cek kaption tidak tertutup UI, VO tidak clipping,
  loudness ±-14 LUFS, tidak ada frame hitam, hook terbaca tanpa suara.
- Skill pendukung: video-qa, platform-export, audio-mixing (folder
  skills/agents-video-editing-skills), neotechify-video-editor untuk edit
  footage mentah end-to-end, replikasi-video-referensi untuk meniru gaya
  referensi, breakdown-ads untuk membedah iklan.
