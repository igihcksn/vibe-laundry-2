# F01 Kalkulator Harga dan Pemesanan WhatsApp

Sumber PRD: Spesifikasi Custom Sneaker Cleaning & Restoration.

## Tujuan
Kamu dapat menghitung biaya perawatan sepatu, menyimpan pesanan baru ke Supabase, dan mengirim rincian pesanan yang sama ke WhatsApp.

## Alur
1. Pilih paket layanan Deep Clean.
2. Atur jumlah pasang sepatu (1 sampai 50).
3. Aktifkan atau matikan tambahan Express Delivery.
4. Isi nama lengkap, nomor WhatsApp Indonesia, dan catatan opsional.
5. Tekan tombol "Pesan via WhatsApp".
6. Sistem memvalidasi input, menyimpan pesanan berstatus `pending` ke Supabase, membuka tautan `wa.me` di tab baru, dan menampilkan tautan cadangan serta tombol salin pesan.

## Data
Nilai dari `src/config.ts`:
- `APP_NAME`
- `WHATSAPP_NUMBER`
- `SERVICES` (`deep_clean`)
- `EXPRESS_ADDON`
- `QUANTITY_LIMITS`
- `VALIDATION_LIMITS`

## Aturan dan rumus
- `unit_price`: harga paket terpilih dalam Rupiah bulat.
- `express_fee`: `EXPRESS_ADDON.price` jika Express aktif, atau `0` jika tidak aktif.
- `subtotal_service`: `unit_price * quantity`.
- `subtotal_express`: `express_fee * quantity`.
- `total_price`: `(unit_price + express_fee) * quantity`.
- Format Rupiah: `Rp75.000` (titik pemisah ribuan, tanpa spasi, tanpa desimal).
- Normalisasi telepon: `08xxx`, `+62xxx`, atau `62xxx` disimpan sebagai angka saja diawali `62`.

## Input dan validasi
- Nama lengkap: wajib, 2 sampai 120 karakter setelah spasi tepi dihapus. Contoh error: `Isi nama lengkap minimal 2 karakter, contoh: Budi Santoso.`
- Nomor WhatsApp: wajib, diawali `08`, `+62`, atau `62` dengan 10 sampai 16 digit setelah normalisasi ke `62`. Contoh error: `Masukkan nomor WhatsApp Indonesia yang valid, contoh: 081234567890.`
- Jumlah pasang: bilangan bulat antara 1 dan 50. Contoh error: `Masukkan jumlah pasang antara 1 sampai 50.`
- Catatan kondisi sepatu: opsional, maksimal 250 karakter.
- Fokus pindah otomatis ke kolom error pertama saat validasi gagal.

## Tampilan dan teks
- Kartu pilihan layanan tunggal dengan sorotan garis tepi dan latar `emerald-50` saat aktif.
- Toggle atau kartu centang Express Delivery.
- Ringkasan harga sticky di sisi kanan layar desktop dan bar bawah ringkas di ponsel.
- Tombol utama berwarna `emerald-700`: "Pesan via WhatsApp" (berubah menjadi "Menyimpan…" saat proses berjalan).
- Panel konfirmasi setelah berhasil menyimpan berisi tautan langsung WhatsApp dan tombol salin pesan.

## Kasus uji
| ID | Input | Hasil yang diharapkan | Sumber |
| :--- | :--- | :--- | :--- |
| UJ-01 | Deep Clean, 1 pasang, tanpa Express | Total `Rp75.000`, estimasi `3 hari kerja` | PRD |
| UJ-02 | Deep Clean, 2 pasang, dengan Express | Layanan `Rp150.000`, Express `Rp70.000`, Total `Rp220.000`, estimasi `24 jam` | PRD |
| UJ-03 | Nomor `0812-3456-7890` | Tersimpan sebagai `6281234567890` | PRD |
| UJ-04 | Nomor `+62 812 3456 7890` | Tersimpan sebagai `6281234567890` | Tambahan |
| UJ-05 | Jumlah `0` atau `51` | Ditolak dengan pesan batas 1 sampai 50 | Tambahan |

## Di luar lingkup
- Pembayaran online otomatis (payment gateway).
- Pengiriman email atau SMS.

## Pertanyaan terbuka
Tidak ada.
