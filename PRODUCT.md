# PRODUCT.md

Daftar fitur untuk aplikasi Custom Sneaker Cleaning & Restoration.

| Kode | Fitur | Prioritas | Ketergantungan | Status |
| :--- | :--- | :--- | :--- | :--- |
| F01 | Kalkulator harga Deep Clean, Express Delivery, formulir pelanggan, simpan Supabase, dan kirim WhatsApp | Tinggi | Konfigurasi `src/config.ts` | Selesai |
| F02 | Riwayat pesanan dari Supabase dengan filter status, waktu WIB, dan pembaruan status | Tinggi | F01, tabel `public.orders` | Selesai |

## Keputusan yang Sudah Disetujui

- Penyimpanan pesanan memakai Supabase eksternal (`@supabase/supabase-js`) dengan tabel `public.orders` dan kunci publik (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`).
- Pilihan layanan aktif saat ini adalah paket Deep Clean dengan opsi tambahan Express Delivery dan pengaturan jumlah pasang sepatu.
- Harga disimpan dalam Rupiah bilangan bulat dan diformat seragam tanpa spasi atau desimal.

## Catatan Pengaturan Sebelum Produksi

- Ubah `WHATSAPP_NUMBER` di `src/config.ts` ke nomor WhatsApp resmi toko kamu.
- Sesuaikan tarif `SERVICES` dan `EXPRESS_ADDON` di `src/config.ts` jika berbeda dari tarif contoh.
- Jalankan `supabase/schema.sql` di proyek Supabase kamu dan isi variabel lingkungan di hosting Netlify.
