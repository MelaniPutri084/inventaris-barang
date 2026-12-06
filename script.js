// Kode antarmuka (UI). Fungsi logika ada di logic.js

const KUNCI_STORAGE = "inventarisBarang";

let barang = parseDataAman(localStorage.getItem(KUNCI_STORAGE));
let indexEdit = -1;

const form = document.getElementById("formBarang");

function simpanData() {
    try {
        localStorage.setItem(KUNCI_STORAGE, JSON.stringify(barang));
    } catch (e) {
        alert("Data gagal disimpan di browser (penyimpanan penuh atau diblokir).");
    }
}

function tampilkanBarang() {
    const tabel = document.getElementById("tabelBarang");
    const cari = document.getElementById("pencarian").value;
    const hasil = cariBarang(barang, cari);

    const baris = hasil.map((b, urutan) => {
        const index = barang.indexOf(b); // indeks asli untuk edit/hapus
        return `
            <tr>
                <td>${urutan + 1}</td>
                <td>${escapeHTML(b.kode)}</td>
                <td>${escapeHTML(b.nama)}</td>
                <td>${escapeHTML(b.kategori)}</td>
                <td>${escapeHTML(b.jumlah)}</td>
                <td>${escapeHTML(b.lokasi)}</td>
                <td>
                    <span class="status ${kelasStatus(b.jumlah)}">
                        ${statusStok(b.jumlah)}
                    </span>
                </td>
                <td>
                    <button class="edit" onclick="editBarang(${index})">Edit</button>
                    <button class="delete" onclick="hapusBarang(${index})">Hapus</button>
                </td>
            </tr>`;
    });

    if (hasil.length === 0) {
        const pesan = barang.length === 0
            ? "Belum ada data barang."
            : "Data barang tidak ditemukan.";
        tabel.innerHTML = `
            <tr>
                <td colspan="8" style="text-align:center">${pesan}</td>
            </tr>`;
    } else {
        tabel.innerHTML = baris.join("");
    }

    document.getElementById("totalBarang").textContent = barang.length;
    document.getElementById("totalStok").textContent = hitungTotalStok(barang);
    document.getElementById("stokMenipis").textContent = hitungStokMenipis(barang);
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
        nama: document.getElementById("nama").value.trim(),
        kode: document.getElementById("kode").value.trim(),
        kategori: document.getElementById("kategori").value,
        jumlah: Number(document.getElementById("jumlah").value),
        lokasi: document.getElementById("lokasi").value.trim()
    };

    if (!validasiBarang(data)) {
        alert("Periksa kembali data barang!");
        return;
    }

    if (kodeSudahDipakai(barang, data.kode, indexEdit)) {
        alert("Kode barang sudah digunakan!");
        return;
    }

    if (indexEdit === -1) {
        barang.push(data);
        alert("Barang berhasil ditambahkan!");
    } else {
        barang[indexEdit] = data;
        alert("Data barang berhasil diperbarui!");
    }

    simpanData();
    batalEdit();
    tampilkanBarang();
});

function editBarang(index) {
    const b = barang[index];

    document.getElementById("nama").value = b.nama;
    document.getElementById("kode").value = b.kode;
    document.getElementById("kategori").value = b.kategori;
    document.getElementById("jumlah").value = b.jumlah;
    document.getElementById("lokasi").value = b.lokasi;

    indexEdit = index;

    document.getElementById("judulForm").textContent = "Edit Data Barang";
    document.getElementById("tombolSimpan").textContent = "Simpan Perubahan";
    document.getElementById("tombolBatal").style.display = "inline-block";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function batalEdit() {
    indexEdit = -1;
    form.reset();

    document.getElementById("judulForm").textContent = "Tambah Data Barang";
    document.getElementById("tombolSimpan").textContent = "+ Simpan Barang";
    document.getElementById("tombolBatal").style.display = "none";
}

function hapusBarang(index) {
    if (confirm("Yakin ingin menghapus barang ini?")) {
        // PERBAIKAN BUG: reset mode edit agar indexEdit tidak menunjuk data yang salah
        if (indexEdit !== -1) batalEdit();

        barang.splice(index, 1);
        simpanData();
        tampilkanBarang();
        alert("Barang berhasil dihapus!");
    }
}

document.getElementById("tombolBatal").addEventListener("click", batalEdit);
document.getElementById("pencarian").addEventListener("input", tampilkanBarang);

tampilkanBarang();
