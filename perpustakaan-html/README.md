# Website Perpustakaan - Versi HTML Statis

Versi ini memakai **HTML, CSS, dan JavaScript saja**. Tidak ada PHP dan tidak ada
database. Cocok untuk diunggah ke Vercel, Netlify, GitHub Pages, atau hosting
statis lainnya.

## Cara membuka

1. Buka folder ini.
2. Klik dua kali `index.html` (atau buka dengan browser apa pun).

Tidak perlu XAMPP dan tidak perlu instal apa pun.

## Akun login

| Username | Password   | Peran         |
| -------- | ---------- | ------------- |
| admin    | admin123   | Administrator |
| petugas  | petugas123 | Petugas       |

## Fitur

- Beranda dengan ringkasan jumlah buku, eksemplar, anggota aktif, dan buku yang dipinjam.
- CRUD Buku, Eksemplar, Anggota, dan Petugas.
- Peminjaman satu anggota untuk beberapa eksemplar sekaligus.
- Pengembalian per detail peminjaman beserta kondisi buku.
- ID otomatis (BK004, EKS004, AGT004, PTG004, PJM004, DTL004, KMB004).
- Relasi dijaga: buku/eksemplar/anggota/petugas yang masih dipakai tidak bisa dihapus.

## Tempat data

Data disimpan di **localStorage** peramban. Jadi setiap perubahan CRUD langsung
terlihat di tabel, tetapi hanya di peramban itu.

- Data awal sama dengan isi `database.sql` (3 buku, 3 eksemplar, 3 anggota, 3 petugas, 3 peminjaman).
- Untuk kembali ke data awal: buka *Developer Tools* > *Application* > *Local Storage*,
  hapus kunci `perpustakaan_statis_data_v1`, lalu muat ulang halaman.

## Unggah ke Vercel

Pilihan 1 - lewat browser:

1. Masuk ke vercel.com, klik **Add New** > **Project**.
2. Pilih tab **Upload**, lalu seret folder ini (atau file ZIP-nya).
3. Klik **Deploy**. Selesai - alamatnya langsung bisa dibuka.

Pilihan 2 - lewat terminal:

```bash
cd perpustakaan-html
npx vercel
```

Tidak perlu build command, tidak perlu environment variable, karena ini situs statis.

## Struktur file

```
perpustakaan-html/
├── index.html
└── assets/
    ├── app.js
    └── style.css
```

## Catatan untuk laporan

Struktur 7 tabel tetap sama seperti tugas: `anggota`, `petugas`, `buku`,
`eksemplar`, `peminjaman`, `detail_peminjaman`, dan `pengembalian`. Versi PHP +
MySQL tetap ada di folder `perpustakaan/` dan bisa dipakai untuk demo di XAMPP.
