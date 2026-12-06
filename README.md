# 📦 Inventaris Barang

Aplikasi web sederhana untuk mengelola data inventaris barang (tambah, ubah, hapus, cari, dan pantau stok menipis). Data disimpan di `localStorage` browser.

## Menjalankan
Buka `index.html` di browser (tidak perlu instalasi).

## Menjalankan test
```bash
npm test
```
Membutuhkan Node.js 20 atau lebih baru.

## Struktur
| File | Fungsi |
|---|---|
| `index.html`, `style.css` | Tampilan |
| `script.js` | Kode antarmuka (DOM, localStorage) |
| `logic.js` | Logika murni yang dapat diuji otomatis |
| `test/inventaris.test.js` | Unit test (`node:test`) |
| `.github/workflows/ci.yml` | Pipeline CI/CD: test lalu deploy ke GitHub Pages |

## Alur CI/CD
`push` / `pull request` → cek sintaks → unit test (Node 20 & 22) → (hanya push ke `main`) deploy ke GitHub Pages.

Aktifkan Pages di **Settings → Pages → Source: GitHub Actions**.

## Aplikasi Online
https://melaniputri084.github.io/inventaris-barang/