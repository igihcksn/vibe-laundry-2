# F02 Riwayat Pesanan dan Status

Sumber PRD: Spesifikasi Custom Sneaker Cleaning & Restoration.

## Tujuan
Kamu dapat melihat daftar pesanan terbaru dari Supabase, menyaring berdasarkan status, dan memperbarui status pesanan.

## Alur
1. Halaman memuat pesanan terbaru dari tabel `public.orders` urut waktu dibuat terbaru.
2. Pengguna memilih filter tab status (`Semua`, `Menunggu`, `Diproses`, `Selesai`, `Dibatalkan`).
3. Pengguna mengganti status pesanan pada baris terkait.
4. Aplikasi menyimpan perubahan ke Supabase lalu memperbarui tampilan; jika gagal, status kembali ke nilai semula dengan pesan error.

## Data
Nilai dari `src/config.ts`:
- `ORDER_STATUSES`
- `STATUS_FILTER_OPTIONS`

## Aturan dan rumus
- Waktu dibuat ditampilkan dalam zona waktu `Asia/Jakarta` (WIB), contoh: `29 Desember 2026, 18.45 WIB`.
- Status awal selalu `pending` (`Menunggu`).
- Hanya status yang diizinkan (`pending`, `diproses`, `selesai`, `dibatalkan`) yang dapat dikirim ke Supabase.

## Input dan validasi
- Pilihan status dibatasi dropdown atau kontrol tetap sesuai `ORDER_STATUSES`.
- Tombol segarkan dan dropdown status dinonaktifkan sementara saat baris sedang memperbarui data.

## Tampilan dan teks
- Empat kondisi tampilan lengkap: memuat, kosong, gagal memuat (dengan tombol "Coba Lagi"), dan terisi data.
- Metadata jumlah, nomor WhatsApp, dan waktu tampil sebagai teks polos dengan pemisah titik tengah.
- Status selalu menampilkan ikon dan teks label.
- Nomor Rupiah memakai `tabular-nums`.

## Kasus uji
| ID | Input | Hasil yang diharapkan | Sumber |
| :--- | :--- | :--- | :--- |
| UJ-06 | Tidak ada pesanan di Supabase | Tampil pesan kosong yang jelas tanpa error | PRD |
| UJ-07 | Filter `Menunggu` aktif | Hanya baris berstatus `pending` yang tampil | PRD |
| UJ-08 | Ubah status gagal dari Supabase | Status kembali ke nilai semula dan pesan error tampil | PRD |
| UJ-09 | Env Supabase belum diisi | Tampil petunjuk konfigurasi `.env` tanpa crash | Tambahan |

## Di luar lingkup
- Login admin atau manajemen pengguna (dapat ditambahkan lewat Supabase Auth di luar prototipe).
- Penghapusan massal atau ekspor CSV.

## Pertanyaan terbuka
Tidak ada.
