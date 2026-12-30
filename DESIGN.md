# DESIGN.md

Keputusan desain visual untuk Custom Sneaker Cleaning & Restoration.

## Keputusan Pengguna

| Keputusan | Pilihan |
| :--- | :--- |
| Kesan visual | Ramah dan hangat (`Plus Jakarta Sans` lewat `@fontsource/plus-jakarta-sans`, bobot 400, 500, 600) |
| Warna aksen | Hijau `emerald` (`emerald-700`, hover `emerald-800`, latar terpilih `emerald-50`) khusus tombol utama WhatsApp, elemen terpilih, dan cincin fokus |
| Sapaan | Kamu |
| Susunan halaman | Satu halaman bergulir |
| Posisi aksi utama | Ringkasan sticky di sisi kanan layar desktop dan bar bawah ringkas di layar ponsel |
| Gambar | Tanpa gambar eksternal maupun gambar AI; fokus pada tipografi rapi dan ikon fungsional `lucide-react` |

## Token Visual

- Latar halaman: `bg-neutral-50`
- Permukaan kartu dan panel: `bg-white`
- Garis tepi dan pemisah: `border-neutral-200` (tanpa kartu di dalam kartu)
- Teks utama: `text-neutral-900`
- Teks sekunder: `text-neutral-600`
- Placeholder: `text-neutral-500`
- Sudut: panel `rounded-2xl`, input dan tombol `rounded-xl`, kontrol kecil `rounded-lg`
- Fokus keyboard: cincin `emerald-700` 2 px dengan jarak 2 px
- Status pesanan (selalu ikon + teks):
  - Menunggu (`pending`): `bg-amber-50 text-amber-800`
  - Diproses (`diproses`): `bg-blue-50 text-blue-800`
  - Selesai (`selesai`): `bg-emerald-50 text-emerald-800`
  - Dibatalkan (`dibatalkan`): `bg-neutral-100 text-neutral-800`
- Tipografi angka: semua nominal Rupiah, jumlah pasang, dan waktu memakai `tabular-nums`
- Ukuran input: minimal `16 px` (`text-base`) dengan area sentuh minimal `44 x 44 px`
- Gerak: transisi `150-200 ms ease-out` hanya pada `transform` dan `opacity`, menghormati `motion-reduce:`
