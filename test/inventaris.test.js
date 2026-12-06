const test = require("node:test");
const assert = require("node:assert");
const {
    hitungTotalStok, statusStok, hitungStokMenipis,
    kodeSudahDipakai, validasiBarang, cariBarang,
    escapeHTML, parseDataAman, kelasStatus
} = require("../logic.js");

const data = [
    { nama: "Laptop", kode: "B001", kategori: "Elektronik", jumlah: 10, lokasi: "Gudang A" },
    { nama: "Kursi",  kode: "B002", kategori: "Furniture",  jumlah: 3,  lokasi: "Gudang B" },
    { nama: "Spidol", kode: "B003", kategori: "Peralatan Kantor", jumlah: 0, lokasi: "Gudang C" }
];

test("total stok dihitung benar", () => {
    assert.strictEqual(hitungTotalStok(data), 13);
});

test("total stok daftar kosong = 0", () => {
    assert.strictEqual(hitungTotalStok([]), 0);
});

test("stok menipis termasuk stok habis", () => {
    assert.strictEqual(hitungStokMenipis(data), 2);
});

test("status stok: Tersedia, Stok Menipis, Habis", () => {
    assert.strictEqual(statusStok(10), "Tersedia");
    assert.strictEqual(statusStok(5), "Stok Menipis");
    assert.strictEqual(statusStok(0), "Habis");
});

test("kode ganda terdeteksi (tidak peka huruf besar/kecil)", () => {
    assert.ok(kodeSudahDipakai(data, "b001"));
});

test("kode baru boleh dipakai", () => {
    assert.ok(!kodeSudahDipakai(data, "B999"));
});

test("kode milik sendiri boleh saat edit", () => {
    assert.ok(!kodeSudahDipakai(data, "B001", 0));
});

test("validasi menerima data benar", () => {
    assert.ok(validasiBarang(data[0]));
});

test("validasi menolak stok negatif", () => {
    assert.ok(!validasiBarang({ ...data[0], jumlah: -1 }));
});

test("validasi menolak stok desimal", () => {
    assert.ok(!validasiBarang({ ...data[0], jumlah: 2.5 }));
});

test("validasi menolak nama kosong", () => {
    assert.ok(!validasiBarang({ ...data[0], nama: "" }));
});

test("pencarian berdasarkan nama dan kode", () => {
    assert.strictEqual(cariBarang(data, "lap").length, 1);
    assert.strictEqual(cariBarang(data, "b00").length, 3);
    assert.strictEqual(cariBarang(data, "xyz").length, 0);
});

test("escapeHTML mencegah injeksi tag", () => {
    assert.strictEqual(escapeHTML("<b>"), "&lt;b&gt;");
});

test("parseDataAman tidak error saat JSON rusak", () => {
    assert.deepStrictEqual(parseDataAman("{rusak"), []);
    assert.deepStrictEqual(parseDataAman(null), []);
    assert.strictEqual(parseDataAman(JSON.stringify(data)).length, 3);
});

// ---- Test regresi untuk bug yang ditemukan saat code review ----

test("BUG-01: validasi menolak nama yang hanya berisi spasi", () => {
    assert.ok(!validasiBarang({ ...data[0], nama: "   " }));
});

test("BUG-02: validasi menolak stok melebihi batas maksimal", () => {
    assert.ok(!validasiBarang({ ...data[0], jumlah: 1e21 }));
});

test("BUG-03: validasi menolak jumlah bertipe string", () => {
    assert.ok(!validasiBarang({ ...data[0], jumlah: "5" }));
});

test("BUG-04: parseDataAman membuang item rusak (null / field hilang)", () => {
    const rusak = JSON.stringify([null, { a: 1 }, data[0]]);
    const hasil = parseDataAman(rusak);
    assert.strictEqual(hasil.length, 1);
    assert.strictEqual(hasil[0].kode, "B001");
});

test("BUG-04: data hasil parseDataAman aman dipakai cariBarang & kodeSudahDipakai", () => {
    const hasil = parseDataAman(JSON.stringify([null, { a: 1 }]));
    assert.doesNotThrow(() => cariBarang(hasil, "x"));
    assert.doesNotThrow(() => kodeSudahDipakai(hasil, "x"));
});

test("BUG-05: pencarian mengabaikan spasi di awal/akhir kata kunci", () => {
    assert.strictEqual(cariBarang(data, " lap ").length, 1);
});

test("kelasStatus konsisten dengan statusStok", () => {
    assert.strictEqual(kelasStatus(0), "empty");
    assert.strictEqual(kelasStatus(5), "low");
    assert.strictEqual(kelasStatus(6), "");
});
