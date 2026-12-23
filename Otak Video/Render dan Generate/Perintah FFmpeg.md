---
tags: [otak-video]
---
# Perintah FFmpeg

FFmpeg 9.1 sudah terpasang (23 Des 2026), dan perintah di bawah sudah diuji dengan video contoh 20 detik. Buka PowerShell baru supaya perintahnya dikenali. Ganti nama file sesuai punyamu. Lengkapnya di [[Skill/Laptop/ffmpeg-command/SKILL|ffmpeg-command]].

## Info file

```powershell
ffprobe -hide_banner input.mp4
```

## Kompres untuk unggah

```powershell
ffmpeg -i input.mp4 -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart hasil.mp4
```

## Jadikan 9:16 (potong tengah, untuk sumber landscape)

```powershell
ffmpeg -i input.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920,setsar=1" -c:v libx264 -crf 20 -c:a copy vertikal.mp4
```

## Potong 15 detik mulai detik ke-5

```powershell
ffmpeg -ss 5 -i input.mp4 -t 15 -c:v libx264 -crf 20 -c:a aac potongan.mp4
```

## Gabung klip

Buat `daftar.txt` berisi baris `file 'klip1.mp4'`. Ukuran dan codec semua klip harus sama.

```powershell
ffmpeg -f concat -safe 0 -i daftar.txt -c copy gabungan.mp4
```

## Gambar jadi video 5 detik

```powershell
ffmpeg -loop 1 -i gambar.png -t 5 -r 30 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" -c:v libx264 -pix_fmt yuv420p gambar.mp4
```

## Ratakan kenyaringan

```powershell
ffmpeg -i input.mp4 -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:v copy -ar 48000 rata.mp4
```

Kembali ke [[Render dan Generate Video]].
