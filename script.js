// Gambar cukup ditaruh di folder assets dengan nama yang benar.
// Halaman mencoba ekstensi berikut secara berurutan.
const EKSTENSI_GAMBAR = ["jpg", "png", "jpeg"];

// ---------- Kotak kehadiran: p01 sampai p15, uts, uas ----------
const pertemuan = [];
for (let i = 1; i <= 15; i++) pertemuan.push(["p" + String(i).padStart(2, "0"), "Pertemuan " + i]);
pertemuan.push(["uts", "UTS"], ["uas", "UAS"]);

document.getElementById("hadir-grid").innerHTML = pertemuan.map(([kode, nama]) =>
    `<figure class="hadir"><img data-src="assets/kehadiran/${kode}" data-zoom alt="Bukti kehadiran ${nama}"><figcaption>${nama}</figcaption></figure>`
).join("");

// ---------- Halaman tugas: 01.webp, 02.webp, ... hasil buat-halaman.py ----------
document.querySelectorAll("[data-halaman]").forEach(kotak => {
    const jumlah = Number(kotak.dataset.jumlah);
    for (let i = 1; i <= jumlah; i++) {
        const img = new Image();
        img.loading = "lazy"; // hanya dimuat saat digulir mendekati halamannya
        img.alt = `Halaman ${i} dari ${jumlah}`;
        img.setAttribute("data-zoom", "");
        img.src = `${kotak.dataset.halaman}/${String(i).padStart(2, "0")}.webp`;
        kotak.append(img);
    }
});

// ---------- Memuat gambar ----------
function muatGambar(img) {
    return new Promise(selesai => {
        let i = 0;
        const coba = () => { img.src = img.dataset.src + "." + EKSTENSI_GAMBAR[i]; };
        img.onload = () => {
            if (img.hasAttribute("data-zoom")) { img.tabIndex = 0; img.setAttribute("role", "button"); }
            selesai(true);
        };
        img.onerror = () => {
            if (++i < EKSTENSI_GAMBAR.length) return coba();
            const tombol = img.parentElement.querySelector(".btn-lihat");
            if (tombol) tombol.remove();
            if (img.hasAttribute("data-opsional")) img.remove();
            else img.outerHTML = '<span class="belum">Belum diunggah</span>';
            selesai(false);
        };
        coba();
    });
}

const semuaGambar = [...document.querySelectorAll("img[data-src]")];
const buktiHadir = semuaGambar.filter(img => img.closest(".hadir"));
const hasil = new Map(semuaGambar.map(img => [img, muatGambar(img)]));
Promise.all(buktiHadir.map(img => hasil.get(img))).then(ada => {
    document.getElementById("jumlah-bukti").textContent =
        `${ada.filter(Boolean).length} dari ${ada.length} bukti sudah diunggah.`;
});

// ---------- Tautan langsung ke bagian, mis. .../#jawaban-uas ----------
// Kotak dan gambar yang muncul belakangan menggeser halaman, jadi posisinya dihitung
// ulang setelah semua gambar selesai, kecuali pengunjung sudah mulai menggulir sendiri.
function keBagian() {
    const bagian = location.hash && document.getElementById(location.hash.slice(1));
    if (bagian) window.scrollTo({ top: bagian.getBoundingClientRect().top + scrollY, behavior: "instant" });
}
let sudahDigulir = false;
["wheel", "touchstart", "pointerdown", "keydown"].forEach(jenis =>
    addEventListener(jenis, () => { sudahDigulir = true; }, { once: true, passive: true }));
const keBagianAwal = () => { if (!sudahDigulir) keBagian(); };
keBagianAwal();
addEventListener("load", keBagianAwal);
Promise.all(hasil.values()).then(keBagianAwal);

// ---------- Tombol berkas (PDF, PPTX, DOCX) ----------
document.querySelectorAll("a[data-file]").forEach(async a => {
    const calon = a.dataset.ext.split(" ").map(ext => a.dataset.file + "." + ext);
    a.href = calon[0];
    a.target = "_blank";
    a.rel = "noopener";
    if (location.protocol === "file:") return; // berkas tidak bisa dicek tanpa server
    for (const url of calon) {
        try {
            if ((await fetch(url, { method: "HEAD" })).ok) { a.href = url; return; }
        } catch { return; } // jaringan bermasalah: biarkan tautannya tetap ada
    }
    a.outerHTML = '<span class="berkas">Berkas belum diunggah</span>';
});

// ---------- Perbesar gambar ----------
const modal = document.getElementById("certModal");
const modalImg = document.getElementById("modalImg");
const tombolTutup = document.getElementById("closeModal");
let asalFokus = null;

function bukaModal(img, asal) {
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modal.style.display = "flex";
    asalFokus = asal;
    tombolTutup.focus();
}
function tutupModal() {
    if (modal.style.display !== "flex") return;
    modal.style.display = "none";
    if (asalFokus) asalFokus.focus();
}
document.addEventListener("click", e => {
    if (e.target.matches("img[data-zoom]")) bukaModal(e.target, e.target);
    if (e.target.matches(".btn-lihat")) bukaModal(e.target.parentElement.querySelector("img"), e.target);
    if (e.target === modal) tutupModal();
});
document.addEventListener("keydown", e => {
    if (e.key === "Escape") tutupModal();
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("img[data-zoom]")) {
        e.preventDefault();
        bukaModal(e.target, e.target);
    }
});
tombolTutup.addEventListener("click", tutupModal);

// ---------- Menu HP ----------
const tombolMenu = document.getElementById("mobile-menu");
const navLinks = document.getElementById("nav-links");
function aturMenu(buka) {
    tombolMenu.classList.toggle("is-active", buka);
    navLinks.classList.toggle("active", buka);
    tombolMenu.setAttribute("aria-expanded", buka);
}
tombolMenu.addEventListener("click", () => aturMenu(!navLinks.classList.contains("active")));
navLinks.addEventListener("click", e => { if (e.target.matches("a")) aturMenu(false); });
