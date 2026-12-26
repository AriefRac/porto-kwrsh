"""Ubah PDF tugas menjadi gambar per halaman supaya bisa dibaca langsung di dashboard.

Pakai:  python buat-halaman.py assets/tugas/uts.pdf
Hasil:  assets/tugas/uts/01.webp, 02.webp, ...
Butuh:  pip install pymupdf pillow
"""
import sys
from pathlib import Path

import fitz  # PyMuPDF
from PIL import Image

LEBAR = 1400  # piksel; cukup tajam saat diperbesar

pdf = Path(sys.argv[1])
folder = pdf.with_suffix("")
folder.mkdir(exist_ok=True)
for lama in folder.glob("*.webp"):
    lama.unlink()

dok = fitz.open(pdf)
for no, hal in enumerate(dok, start=1):
    skala = LEBAR / hal.rect.width
    pix = hal.get_pixmap(matrix=fitz.Matrix(skala, skala))
    gambar = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    gambar.save(folder / f"{no:02d}.webp", quality=72, method=6)

print(f'Selesai. Di index.html pakai: data-halaman="{folder.as_posix()}" data-jumlah="{len(dok)}"')
