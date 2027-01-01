# Dashboard Admin Implementation Plan

**Spec:** [desain](../specs/2027-01-01-dashboard-admin-design.md)
**Constraints:** tanpa dependensi baru; warna dan huruf tetap; kunci `inv_admin_v1` tetap.

## Task 1: Logika data (`lib/guests.js`, `test/logic.test.js`)
- [ ] Tes dulu, lihat gagal.
- [ ] `load(raw: string|null): {data, broken: boolean}`. `null` atau `''` berarti daftar kosong. JSON rusak atau `g` bukan array berarti `broken: true`.
- [ ] `duplicates(existing: Guest[], added: Guest[]): string[]`. Bandingkan nama `n` tanpa membedakan huruf besar, termasuk ganda di dalam `added`.

## Task 2: UI (`app/admin/Dashboard.jsx`, `app/admin.css`)
- [ ] `broken`: jangan simpan; tampilkan peringatan dengan salin data mentah dan "Mulai daftar kosong" (konfirmasi dua klik).
- [ ] Gagal menyimpan ke `localStorage` ditampilkan.
- [ ] "Pulihkan": konfirmasi dua klik.
- [ ] "Salin pesan": tandai terkirim hanya jika salin berhasil.
- [ ] Nama ganda: tetap ditambahkan, peringatkan.
- [ ] Baris ringkas dengan `<details>` sebagai menu "⋯"; bagian "Pengaturan"; tombol "Tambah".
- [ ] `npm test`, `npm run build`, cek di browser lebar HP.
