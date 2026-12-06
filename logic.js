// Logika murni (tanpa DOM) agar bisa diuji otomatis dengan Node.js

const BATAS_MENIPIS = 5;
const STOK_MAKSIMAL = 1000000;

function hitungTotalStok(barang) {
    return barang.reduce((total, b) => total + b.jumlah, 0);
}

function statusStok(jumlah, batas = BATAS_MENIPIS) {
    if (jumlah === 0) return "Habis";
    if (jumlah <= batas) return "Stok Menipis";
    return "Tersedia";
}

// Kelas CSS untuk badge status (satu sumber aturan dengan statusStok)
function kelasStatus(jumlah, batas = BATAS_MENIPIS) {
    if (jumlah === 0) return "empty";
    if (jumlah <= batas) return "low";
    return "";
}

// Barang yang perlu perhatian: stok menipis ATAU habis
function hitungStokMenipis(barang, batas = BATAS_MENIPIS) {
    return barang.filter(b => b.jumlah <= batas).length;
}

function kodeSudahDipakai(barang, kode, indexEdit = -1) {
    const k = String(kode).trim().toLowerCase();
    return barang.some((b, i) =>
        b.kode.trim().toLowerCase() === k && i !== indexEdit
    );
}

function teksTerisi(nilai) {
    return typeof nilai === "string" && nilai.trim() !== "";
}

function validasiBarang(d) {
    return Boolean(
        d &&
        teksTerisi(d.nama) && teksTerisi(d.kode) &&
        teksTerisi(d.lokasi) && teksTerisi(d.kategori) &&
        Number.isInteger(d.jumlah) &&
        d.jumlah >= 0 && d.jumlah <= STOK_MAKSIMAL
    );
}

function cariBarang(barang, kataKunci) {
    const k = String(kataKunci).trim().toLowerCase();
    return barang.filter(b =>
        b.nama.toLowerCase().includes(k) ||
        b.kode.toLowerCase().includes(k)
    );
}

function escapeHTML(teks) {
    return String(teks).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

// Memuat data dengan aman: JSON rusak -> daftar kosong,
// dan item yang strukturnya tidak valid dibuang agar aplikasi tidak crash.
function parseDataAman(teks) {
    try {
        const hasil = JSON.parse(teks);
        if (!Array.isArray(hasil)) return [];
        return hasil.filter(validasiBarang);
    } catch (e) {
        return [];
    }
}

if (typeof module !== "undefined") {
    module.exports = {
        hitungTotalStok, statusStok, kelasStatus, hitungStokMenipis,
        kodeSudahDipakai, validasiBarang, cariBarang,
        escapeHTML, parseDataAman
    };
}
