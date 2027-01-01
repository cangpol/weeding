# Perbaikan dashboard admin (disetujui)

**Tujuan:** daftar tamu tidak bisa hilang diam-diam, dan nyaman dipakai di HP untuk mengirim undangan lewat WhatsApp.

## Cakupan
1. Data tersimpan yang rusak tidak boleh ditimpa daftar kosong.
2. "Pulihkan" minta konfirmasi sebelum menimpa daftar.
3. "Salin pesan" menandai "sudah dikirim" hanya jika penyalinan berhasil.
4. Nama ganda diperingatkan.
5. Baris tamu ringkas: nama, status, "Kirim WA", "Salin pesan", menu "⋯" (ubah, status kirim, salin link, lihat, hapus). Isian muncul saat "ubah".
6. Alamat situs, templat pesan, dan cadangan dikumpulkan di bagian "Pengaturan".
7. Tombol "Tambah" di dekat pencarian membuka form tambah tamu.

**Bukan cakupan:** sinkron antar perangkat (butuh database), perubahan warna/huruf, perubahan login, dependensi baru.

## Pendekatan
- **Dipilih:** ubah `Dashboard.jsx`, `admin.css`, dan `lib/guests.js` yang ada. Logika data ditaruh di `lib/guests.js` agar bisa diuji dengan `node --test`.
- Ditolak: tulis ulang dengan pustaka UI (dependensi baru tanpa manfaat), atau hanya rapikan CSS (bug data tetap ada).
