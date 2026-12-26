# Dashboard Arief

HTML, CSS, dan JavaScript biasa. Tidak ada yang perlu di-install.

## Menaruh aset

Beri nama file **persis** seperti tabel ini, huruf kecil semua. Gambar boleh `.jpg`, `.png`, atau `.jpeg`.
Setelah file ditaruh, halaman menampilkannya otomatis.

| Folder | Nama file | Isi |
|---|---|---|
| `assets/profil/` | `foto` | Foto profil, paling pas rasio 4:5 |
| `assets/kehadiran/` | `p01` sampai `p15`, `uts`, `uas` | Bukti presensi tiap pertemuan |
| `assets/tugas/` | `laporan-on-the-side.pdf` | Sudah ada |
| `assets/tugas/` | `uts.pdf` | Sudah ada |
| `assets/tugas/` | `peta-persepsi`, `strategy-canvas`, `sinergi`, `bmc` | Gambar laporan, sudah ada |
| `assets/uas/` | `percakapan` | Screenshot obrolan calon pengguna |
| `assets/proyek/` | `pengaduan`, `wpcc` | Screenshot proyek |
| `assets/sertifikat/` | `ddc`, `wpcc`, `frontend` | Gambar sertifikat |

Repo ini publik. Tutup nama, NIM, dan nomor HP orang lain di bukti presensi dan screenshot obrolan.

## Menampilkan isi PDF tugas

Isi tugas tampil sebagai gambar per halaman karena PDF bawaan browser sering tidak muncul di Google Sites dan HP.
Kalau PDF diganti, buat ulang gambarnya, lalu sesuaikan `data-jumlah` di `index.html`:

```
python buat-halaman.py assets/tugas/laporan-on-the-side.pdf
```

Presentasi SWOT Wirausaha vs PNS dibaca langsung dari Drive kelompok, jadi file di Drive harus tetap publik.

## Mengisi Jawaban UAS

Buka `index.html`, cari `JAWABAN UAS`, lalu ganti `<p class="kosong">Belum diisi.</p>` dengan `<p>jawabanmu</p>`.

## Melihat di laptop

Jalankan di folder ini, lalu buka http://localhost:8000

```
python -m http.server 8000
```

## Memasang ke Google Sites

1. Buat repo publik di GitHub, lalu unggah seluruh isi folder ini (`index.html` harus di folder teratas).
2. Di repo: Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
3. Tunggu sampai alamat `https://USERNAME.github.io/NAMA-REPO/` bisa dibuka.
4. Di Google Sites, hapus embed kode yang lama, lalu tambahkan embed baru lewat URL tersebut dan publikasikan.
