/* ============================================================
   Website Perpustakaan - versi HTML statis (tanpa PHP)
   Tugas Besar Sistem Basis Data
   Data disimpan di localStorage peramban, jadi semua CRUD
   langsung terlihat di tampilan tanpa server database.
   ============================================================ */

(function () {
    'use strict';

    var KUNCI_DATA = 'perpustakaan_statis_data_v1';
    var KUNCI_LOGIN = 'perpustakaan_statis_login_v1';

    var AKUN = {
        admin: { sandi: 'admin123', nama: 'Admin Perpustakaan', peran: 'Administrator' },
        petugas: { sandi: 'petugas123', nama: 'Petugas Perpustakaan', peran: 'Petugas' }
    };

    var BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

    var KONDISI = ['Baik', 'Rusak Ringan', 'Rusak Berat'];

    var MENU = [
        { id: 'beranda', label: 'Beranda', ikon: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z' },
        { id: 'buku', label: 'Data Buku', ikon: 'M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2zM8 7h7M8 11h7' },
        { id: 'eksemplar', label: 'Data Eksemplar', ikon: 'M8 4h12v16H8zM4 7h2M4 12h2M4 17h2' },
        { id: 'anggota', label: 'Data Anggota', ikon: 'M16 19v-1a4 4 0 0 0-8 0v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6' },
        { id: 'petugas', label: 'Data Petugas', ikon: 'M9 19v-1a3 3 0 0 1 6 0v1M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6M4 6h4' },
        { id: 'peminjaman', label: 'Peminjaman', ikon: 'M4 5h11a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2zM17 9h2a2 2 0 0 1 2 2v8' },
        { id: 'pengembalian', label: 'Pengembalian', ikon: 'M20 12a8 8 0 1 1-3-6.2M20 4v5h-5' }
    ];

    /* ------------------------------------------------------------
       Data awal (sama dengan isi database.sql)
       ------------------------------------------------------------ */
    function dataAwal() {
        return {
            anggota: [
                { id_anggota: 'AGT001', nama_anggota: 'Dewi Lestari', alamat: 'Jl. Kartini No. 12 Bandar Lampung', no_telepon: '082111222301', tanggal_daftar: '2026-01-10', status_anggota: 'A' },
                { id_anggota: 'AGT002', nama_anggota: 'Rizky Pratama', alamat: 'Jl. Teuku Umar No. 45 Bandar Lampung', no_telepon: '082111222302', tanggal_daftar: '2026-02-15', status_anggota: 'A' },
                { id_anggota: 'AGT003', nama_anggota: 'Maya Anggraini', alamat: 'Jl. Ratu Dibalau No. 8 Bandar Lampung', no_telepon: '082111222303', tanggal_daftar: '2025-11-20', status_anggota: 'N' }
            ],
            petugas: [
                { id_petugas: 'PTG001', nama_petugas: 'Budi Santoso', no_telepon: '081234567801' },
                { id_petugas: 'PTG002', nama_petugas: 'Siti Rahayu', no_telepon: '081234567802' },
                { id_petugas: 'PTG003', nama_petugas: 'Andi Wijaya', no_telepon: '081234567803' }
            ],
            buku: [
                { id_buku: 'BK001', isbn: '9786020332956', judul_buku: 'Laskar Pelangi', tahun_terbit: 2005 },
                { id_buku: 'BK002', isbn: '9786020318264', judul_buku: 'Bumi Manusia', tahun_terbit: 1980 },
                { id_buku: 'BK003', isbn: '9789790626201', judul_buku: 'Dasar-Dasar Sistem Basis Data', tahun_terbit: 2018 }
            ],
            eksemplar: [
                { id_eksemplar: 'EKS001', kode_inventaris: 'INV-BK001-001', tanggal_pengadaan: '2025-06-01', kondisi_buku: 'Baik', id_buku: 'BK001' },
                { id_eksemplar: 'EKS002', kode_inventaris: 'INV-BK002-001', tanggal_pengadaan: '2025-06-15', kondisi_buku: 'Baik', id_buku: 'BK002' },
                { id_eksemplar: 'EKS003', kode_inventaris: 'INV-BK003-001', tanggal_pengadaan: '2025-08-10', kondisi_buku: 'Rusak Ringan', id_buku: 'BK003' }
            ],
            peminjaman: [
                { id_peminjaman: 'PJM001', tanggal_pinjam: '2026-11-02', id_anggota: 'AGT001', id_petugas: 'PTG001' },
                { id_peminjaman: 'PJM002', tanggal_pinjam: '2026-11-10', id_anggota: 'AGT002', id_petugas: 'PTG002' },
                { id_peminjaman: 'PJM003', tanggal_pinjam: '2026-11-20', id_anggota: 'AGT001', id_petugas: 'PTG003' }
            ],
            detail_peminjaman: [
                { id_detail: 'DTL001', tanggal_jatuh_tempo: '2026-11-09', id_peminjaman: 'PJM001', id_eksemplar: 'EKS001' },
                { id_detail: 'DTL002', tanggal_jatuh_tempo: '2026-11-17', id_peminjaman: 'PJM002', id_eksemplar: 'EKS002' },
                { id_detail: 'DTL003', tanggal_jatuh_tempo: '2026-11-27', id_peminjaman: 'PJM003', id_eksemplar: 'EKS003' }
            ],
            pengembalian: [
                { id_pengembalian: 'KMB001', tanggal_kembali: '2026-11-08', kondisi_kembali: 'Baik', id_detail: 'DTL001', id_petugas: 'PTG001' },
                { id_pengembalian: 'KMB002', tanggal_kembali: '2026-11-18', kondisi_kembali: 'Baik', id_detail: 'DTL002', id_petugas: 'PTG002' },
                { id_pengembalian: 'KMB003', tanggal_kembali: '2026-11-26', kondisi_kembali: 'Rusak Ringan', id_detail: 'DTL003', id_petugas: 'PTG003' }
            ]
        };
    }

    /* ------------------------------------------------------------
       Penyimpanan
       ------------------------------------------------------------ */
    function muatData() {
        try {
            var teks = localStorage.getItem(KUNCI_DATA);
            if (!teks) {
                return dataAwal();
            }
            var data = JSON.parse(teks);
            var kunci = Object.keys(dataAwal());
            for (var i = 0; i < kunci.length; i++) {
                if (!Array.isArray(data[kunci[i]])) {
                    return dataAwal();
                }
            }
            return data;
        } catch (salah) {
            return dataAwal();
        }
    }

    function simpanData() {
        try {
            localStorage.setItem(KUNCI_DATA, JSON.stringify(db));
        } catch (salah) {
            flash = { tipe: 'error', pesan: 'Penyimpanan peramban penuh. Hapus beberapa data lalu coba lagi.' };
        }
    }

    var db = muatData();
    var flash = null;
    var form = null; // { halaman, mode: 'tambah' | 'ubah', id }

    /* ------------------------------------------------------------
       Alat bantu
       ------------------------------------------------------------ */
    function esc(nilai) {
        return String(nilai === null || nilai === undefined ? '' : nilai)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function hariIni() {
        var d = new Date();
        var bulan = String(d.getMonth() + 1).padStart(2, '0');
        var tanggal = String(d.getDate()).padStart(2, '0');
        return d.getFullYear() + '-' + bulan + '-' + tanggal;
    }

    function tanggalValid(teks) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(String(teks))) {
            return false;
        }
        var bagian = teks.split('-').map(Number);
        var d = new Date(Date.UTC(bagian[0], bagian[1] - 1, bagian[2]));
        return d.getUTCFullYear() === bagian[0] && d.getUTCMonth() === bagian[1] - 1 && d.getUTCDate() === bagian[2];
    }

    function formatTanggal(teks) {
        if (!teks) {
            return '-';
        }
        var bagian = String(teks).split('-');
        if (bagian.length !== 3) {
            return '-';
        }
        return Number(bagian[2]) + ' ' + BULAN[Number(bagian[1]) - 1] + ' ' + bagian[0];
    }

    function tambahHari(teks, jumlah) {
        var bagian = teks.split('-').map(Number);
        var d = new Date(Date.UTC(bagian[0], bagian[1] - 1, bagian[2] + jumlah));
        return d.toISOString().slice(0, 10);
    }

    function cari(tabel, kolom, nilai) {
        var baris = db[tabel] || [];
        for (var i = 0; i < baris.length; i++) {
            if (baris[i][kolom] === nilai) {
                return baris[i];
            }
        }
        return null;
    }

    function generateId(tabel, kolom, prefix) {
        var maks = 0;
        (db[tabel] || []).forEach(function (baris) {
            var id = String(baris[kolom] || '');
            if (id.indexOf(prefix) === 0) {
                var nomor = parseInt(id.slice(prefix.length), 10);
                if (!isNaN(nomor) && nomor > maks) {
                    maks = nomor;
                }
            }
        });
        return prefix + String(maks + 1).padStart(3, '0');
    }

    function pengguna() {
        try {
            return JSON.parse(sessionStorage.getItem(KUNCI_LOGIN) || 'null');
        } catch (salah) {
            return null;
        }
    }

    function kelasKondisi(kondisi) {
        if (kondisi === 'Baik') { return 'success'; }
        if (kondisi === 'Rusak Ringan') { return 'warning'; }
        if (kondisi === 'Rusak Berat') { return 'danger'; }
        return 'muted';
    }

    function sudahKembali(idDetail) {
        return (db.pengembalian || []).some(function (k) { return k.id_detail === idDetail; });
    }

    function statusDetail(detail) {
        if (sudahKembali(detail.id_detail)) {
            return { label: 'Sudah Kembali', kelas: 'success' };
        }
        if (hariIni() > detail.tanggal_jatuh_tempo) {
            return { label: 'Terlambat', kelas: 'danger' };
        }
        return { label: 'Dipinjam', kelas: 'info' };
    }

    function badge(label, kelas) {
        return '<span class="badge badge-' + kelas + '">' + esc(label) + '</span>';
    }

    function opsi(daftar, terpilih) {
        return daftar.map(function (item) {
            var nilai = typeof item === 'string' ? item : item.nilai;
            var teks = typeof item === 'string' ? item : item.teks;
            var pilih = String(nilai) === String(terpilih) ? ' selected' : '';
            return '<option value="' + esc(nilai) + '"' + pilih + '>' + esc(teks) + '</option>';
        }).join('');
    }

    function pesanHtml() {
        if (!flash) {
            return '';
        }
        var isi = Array.isArray(flash.pesan)
            ? '<strong>Periksa kembali data berikut:</strong><ul>' + flash.pesan.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>'
            : '<div><strong>' + esc(flash.pesan) + '</strong></div>';
        return '<div class="alert alert-' + (flash.tipe === 'error' ? 'error' : 'success') + '" role="alert">' + isi + '</div>';
    }

    function kepalaHalaman(eyebrow, judul, deskripsi, tombol) {
        return '<div class="page-head"><div><p class="eyebrow">' + esc(eyebrow) + '</p><h1>' + esc(judul) + '</h1><p>' + esc(deskripsi) + '</p></div>' + (tombol || '') + '</div>';
    }

    function tombolTambah(halaman, teks) {
        return '<button type="button" class="btn btn-primary" onclick="app.buka(\'' + halaman + '\')">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>' +
            esc(teks || 'Tambah Data') + '</button>';
    }

    function buka(halaman, id) {
        form = { halaman: halaman, mode: id ? 'ubah' : 'tambah', id: id || null };
        flash = null;
        render();
    }

    function tutup() {
        form = null;
        render();
    }

    function barisKosong(jumlahKolom, teks) {
        return '<tr class="empty-row"><td colspan="' + jumlahKolom + '">' + esc(teks) + '</td></tr>';
    }

    function perbarui() {
        simpanData();
        form = null;
        render();
    }

    /* ------------------------------------------------------------
       Login
       ------------------------------------------------------------ */
    function halamanLogin() {
        document.getElementById('aplikasi').innerHTML =
            '<div class="login-page"><div class="login-wrap"><div class="login-card">' +
            '<div class="login-brand">' +
            '<span class="brand-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2z"/><path d="M8 7h7M8 11h7"/></svg></span>' +
            '<h1>Perpustakaan Kampus</h1>' +
            '<p>Masuk untuk mengelola data buku, anggota, peminjaman, dan pengembalian.</p>' +
            '</div>' +
            (flash ? '<div class="login-error">' + pesanHtml() + '</div>' : '') +
            '<form class="login-form" onsubmit="app.masuk(event)">' +
            '<label class="field"><span>Username</span><input id="login-user" autocomplete="username" required></label>' +
            '<label class="field"><span>Password</span><input id="login-pass" type="password" autocomplete="current-password" required></label>' +
            '<button class="btn btn-primary login-submit" type="submit">Masuk</button>' +
            '</form>' +
            '</div></div></div>';
    }

    function masuk(acara) {
        acara.preventDefault();
        var nama = document.getElementById('login-user').value.trim().toLowerCase();
        var sandi = document.getElementById('login-pass').value;
        var akun = AKUN[nama];

        if (!akun || akun.sandi !== sandi) {
            flash = { tipe: 'error', pesan: 'Username atau password salah.' };
            halamanLogin();
            flash = null;
            return;
        }

        sessionStorage.setItem(KUNCI_LOGIN, JSON.stringify({
            nama: akun.nama,
            peran: akun.peran,
            inisial: akun.nama.charAt(0)
        }));
        if (!location.hash || location.hash === '#') {
            location.hash = '#beranda';
        }
        render();
    }

    function keluar() {
        sessionStorage.removeItem(KUNCI_LOGIN);
        form = null;
        render();
    }

    /* ------------------------------------------------------------
       Kerangka halaman
       ------------------------------------------------------------ */
    function halamanAktif() {
        var id = (location.hash || '').replace('#', '');
        for (var i = 0; i < MENU.length; i++) {
            if (MENU[i].id === id) {
                return id;
            }
        }
        return 'beranda';
    }

    function sidebar(aktif) {
        var user = pengguna();
        var nav = MENU.map(function (m) {
            return '<a class="nav-link' + (m.id === aktif ? ' active' : '') + '" href="#' + m.id + '">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + m.ikon + '"/></svg>' +
                '<span>' + esc(m.label) + '</span></a>';
        }).join('');

        return '<aside class="sidebar">' +
            '<a class="brand" href="#beranda"><span class="brand-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2z"/><path d="M8 7h7M8 11h7"/></svg></span>' +
            '<span class="brand-text"><strong>Perpustakaan</strong><small>Tugas Besar SBD</small></span></a>' +
            '<nav class="nav"><span class="nav-label">Menu</span>' + nav + '</nav>' +
            '<div class="sidebar-user"><span class="user-avatar">' + esc(user.inisial) + '</span>' +
            '<span class="user-info"><strong>' + esc(user.nama) + '</strong><small>' + esc(user.peran) + '</small></span>' +
            '<a class="logout-link" href="#" onclick="app.keluar();return false;">Keluar</a></div>' +
            '<div class="sidebar-foot"><strong>Mode HTML statis</strong>Data disimpan di peramban ini.</div>' +
            '</aside>';
    }

    function render() {
        if (!pengguna()) {
            halamanLogin();
            return;
        }

        var aktif = halamanAktif();
        var isi = '';

        if (aktif === 'buku') { isi = halamanBuku(); }
        else if (aktif === 'eksemplar') { isi = halamanEksemplar(); }
        else if (aktif === 'anggota') { isi = halamanAnggota(); }
        else if (aktif === 'petugas') { isi = halamanPetugas(); }
        else if (aktif === 'peminjaman') { isi = halamanPeminjaman(); }
        else if (aktif === 'pengembalian') { isi = halamanPengembalian(); }
        else { isi = halamanBeranda(); }

        document.getElementById('aplikasi').innerHTML =
            '<div class="app">' + sidebar(aktif) +
            '<div class="main"><main class="content">' + pesanHtml() + isi + '</main>' +
            '<div class="footer">Website Perpustakaan &middot; Tugas Besar Sistem Basis Data &middot; Dibuat dengan HTML, CSS, dan JavaScript</div>' +
            '</div></div>';

        flash = null;
    }

    /* ------------------------------------------------------------
       Beranda
       ------------------------------------------------------------ */
    function halamanBeranda() {
        var dipinjam = db.detail_peminjaman.filter(function (d) { return !sudahKembali(d.id_detail); });
        var aktif = db.anggota.filter(function (a) { return a.status_anggota === 'A'; });

        var stat = '<div class="stats">' +
            kartuStat('blue', 'M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2z', 'Judul Buku', db.buku.length, 'Judul di katalog') +
            kartuStat('sky', 'M8 4h12v16H8zM4 7h2M4 12h2M4 17h2', 'Eksemplar', db.eksemplar.length, 'Total salinan fisik') +
            kartuStat('ice', 'M16 19v-1a4 4 0 0 0-8 0v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6', 'Anggota Aktif', aktif.length, 'Dari ' + db.anggota.length + ' anggota') +
            kartuStat('deep', 'M4 5h11a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2zM17 9h2a2 2 0 0 1 2 2v8', 'Sedang Dipinjam', dipinjam.length, 'Belum dikembalikan') +
            '</div>';

        var baris = dipinjam.map(function (d) {
            var pinjam = cari('peminjaman', 'id_peminjaman', d.id_peminjaman) || {};
            var anggota = cari('anggota', 'id_anggota', pinjam.id_anggota) || {};
            var eksemplar = cari('eksemplar', 'id_eksemplar', d.id_eksemplar) || {};
            var buku = cari('buku', 'id_buku', eksemplar.id_buku) || {};
            var status = statusDetail(d);
            return '<tr><td class="mono">' + esc(d.id_detail) + '</td>' +
                '<td><span class="cell-title">' + esc(buku.judul_buku) + '</span><span class="cell-sub">' + esc(eksemplar.kode_inventaris) + '</span></td>' +
                '<td>' + esc(anggota.nama_anggota) + '</td>' +
                '<td class="nowrap">' + esc(formatTanggal(pinjam.tanggal_pinjam)) + '</td>' +
                '<td class="nowrap">' + esc(formatTanggal(d.tanggal_jatuh_tempo)) + '</td>' +
                '<td>' + badge(status.label, status.kelas) + '</td></tr>';
        }).join('');

        return '<section class="hero"><div>' +
            '<p class="eyebrow">Selamat datang</p>' +
            '<h1>Sistem Informasi Perpustakaan</h1>' +
            '<p>Kelola buku, eksemplar, anggota, petugas, peminjaman, dan pengembalian dalam satu tempat.</p>' +
            '<p class="hero-date">Hari ini: ' + esc(formatTanggal(hariIni())) + '</p>' +
            '</div><div class="hero-actions">' +
            '<a class="btn btn-light" href="#peminjaman">Catat Peminjaman</a>' +
            '<a class="btn btn-ghost" href="#pengembalian">Catat Pengembalian</a>' +
            '</div></section>' +
            stat +
            '<div class="card"><div class="card-header"><div><h2>Buku yang Sedang Dipinjam</h2><p>' + dipinjam.length + ' eksemplar belum dikembalikan.</p></div>' +
            '<a class="btn btn-secondary btn-sm" href="#peminjaman">Lihat semua</a></div>' +
            '<div class="table-wrap"><table><thead><tr><th>ID Detail</th><th>Buku</th><th>Anggota</th><th>Tanggal Pinjam</th><th>Jatuh Tempo</th><th>Status</th></tr></thead>' +
            '<tbody>' + (baris || barisKosong(6, 'Tidak ada buku yang sedang dipinjam.')) + '</tbody></table></div></div>';
    }

    function kartuStat(warna, ikon, label, nilai, ket) {
        return '<div class="stat"><span class="stat-icon ' + warna + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="' + ikon + '"/></svg></span>' +
            '<div class="stat-label">' + esc(label) + '</div>' +
            '<div class="stat-value">' + esc(nilai) + '</div>' +
            '<div class="stat-desc">' + esc(ket) + '</div></div>';
    }

    /* ------------------------------------------------------------
       Buku
       ------------------------------------------------------------ */
    function halamanBuku() {
        var ubah = form && form.halaman === 'buku' && form.mode === 'ubah' ? cari('buku', 'id_buku', form.id) : null;
        var data = ubah || { id_buku: '', isbn: '', judul_buku: '', tahun_terbit: '' };
        var idBaru = generateId('buku', 'id_buku', 'BK');

        var baris = db.buku.map(function (b) {
            var jumlah = db.eksemplar.filter(function (x) { return x.id_buku === b.id_buku; }).length;
            return '<tr><td class="mono">' + esc(b.id_buku) + '</td>' +
                '<td><span class="cell-title">' + esc(b.judul_buku) + '</span><span class="cell-sub">ISBN: ' + esc(b.isbn || '-') + '</span></td>' +
                '<td class="nowrap">' + esc(b.tahun_terbit) + '</td>' +
                '<td class="nowrap">' + esc(jumlah) + ' eksemplar</td>' +
                '<td><div class="actions">' +
                '<button type="button" class="btn btn-secondary btn-sm" onclick="app.buka(\'buku\',\'' + esc(b.id_buku) + '\')">Ubah</button>' +
                '<button type="button" class="btn btn-danger btn-sm" onclick="app.hapusBuku(\'' + esc(b.id_buku) + '\')">Hapus</button>' +
                '</div></td></tr>';
        }).join('');

        var formulir = form && form.halaman === 'buku'
            ? '<div class="card"><div class="card-header"><div><h2>' + (ubah ? 'Ubah Buku' : 'Tambah Buku') + '</h2><p>ID buku dibuat otomatis.</p></div></div>' +
                '<div class="card-body"><div class="form-note">ID buku: <strong>' + esc(ubah ? data.id_buku : idBaru) + '</strong></div>' +
                '<form onsubmit="app.simpanBuku(event)"><div class="form-grid">' +
                '<div class="form-group"><label for="b-judul">Judul Buku <span class="required">*</span></label><input class="form-control" id="b-judul" value="' + esc(data.judul_buku) + '" maxlength="200" required></div>' +
                '<div class="form-group"><label for="b-isbn">ISBN</label><input class="form-control" id="b-isbn" value="' + esc(data.isbn) + '" maxlength="13" placeholder="Boleh dikosongkan"></div>' +
                '<div class="form-group"><label for="b-tahun">Tahun Terbit <span class="required">*</span></label><input class="form-control" id="b-tahun" type="number" min="1000" max="2100" value="' + esc(data.tahun_terbit) + '" required></div>' +
                '</div><div class="form-actions"><button type="button" class="btn btn-secondary" onclick="app.tutup()">Batal</button>' +
                '<button type="submit" class="btn btn-primary">Simpan</button></div></form></div></div>'
            : '';

        return kepalaHalaman('Katalog', 'Data Buku', 'Daftar judul buku yang tersedia di perpustakaan.', tombolTambah('buku', 'Tambah Buku')) +
            formulir +
            '<div class="card"><div class="card-header"><div><h2>Daftar Buku</h2><p>' + db.buku.length + ' judul buku.</p></div></div>' +
            '<div class="table-wrap"><table><thead><tr><th>ID</th><th>Judul</th><th>Tahun</th><th>Eksemplar</th><th>Aksi</th></tr></thead>' +
            '<tbody>' + (baris || barisKosong(5, 'Belum ada data buku.')) + '</tbody></table></div></div>';
    }

    function simpanBuku(acara) {
        acara.preventDefault();
        var judul = document.getElementById('b-judul').value.trim();
        var isbn = document.getElementById('b-isbn').value.trim();
        var tahun = document.getElementById('b-tahun').value.trim();
        var salah = [];
        var ubah = form.mode === 'ubah' ? cari('buku', 'id_buku', form.id) : null;

        if (judul === '') { salah.push('Judul buku wajib diisi.'); }
        if (!/^\d{4}$/.test(tahun) || Number(tahun) < 1000 || Number(tahun) > 2100) { salah.push('Tahun terbit harus berupa 4 angka antara 1000 dan 2100.'); }
        if (isbn !== '') {
            if (!/^\d{10}$|^\d{13}$/.test(isbn)) { salah.push('ISBN harus 10 atau 13 angka.'); }
            var kembar = db.buku.some(function (b) { return b.isbn === isbn && (!ubah || b.id_buku !== ubah.id_buku); });
            if (kembar) { salah.push('ISBN sudah dipakai buku lain.'); }
        }
        if (salah.length) {
            flash = { tipe: 'error', pesan: salah };
            render();
            return;
        }

        if (ubah) {
            ubah.judul_buku = judul;
            ubah.isbn = isbn || null;
            ubah.tahun_terbit = Number(tahun);
            flash = { tipe: 'sukses', pesan: 'Data buku ' + ubah.id_buku + ' berhasil diubah.' };
        } else {
            var id = generateId('buku', 'id_buku', 'BK');
            db.buku.push({ id_buku: id, isbn: isbn || null, judul_buku: judul, tahun_terbit: Number(tahun) });
            flash = { tipe: 'sukses', pesan: 'Buku baru ' + id + ' berhasil ditambahkan.' };
        }
        perbarui();
    }

    function hapusBuku(id) {
        var dipakai = db.eksemplar.filter(function (x) { return x.id_buku === id; }).length;
        if (dipakai > 0) {
            flash = { tipe: 'error', pesan: 'Buku tidak dapat dihapus karena masih memiliki ' + dipakai + ' data eksemplar.' };
            render();
            return;
        }
        if (!confirm('Hapus buku ' + id + '?')) { return; }
        db.buku = db.buku.filter(function (b) { return b.id_buku !== id; });
        flash = { tipe: 'sukses', pesan: 'Buku ' + id + ' berhasil dihapus.' };
        perbarui();
    }

    /* ------------------------------------------------------------
       Eksemplar
       ------------------------------------------------------------ */
    function halamanEksemplar() {
        var ubah = form && form.halaman === 'eksemplar' && form.mode === 'ubah' ? cari('eksemplar', 'id_eksemplar', form.id) : null;
        var data = ubah || { id_eksemplar: '', kode_inventaris: '', tanggal_pengadaan: hariIni(), kondisi_buku: 'Baik', id_buku: '' };
        var idBaru = generateId('eksemplar', 'id_eksemplar', 'EKS');

        var baris = db.eksemplar.map(function (x) {
            var buku = cari('buku', 'id_buku', x.id_buku) || {};
            return '<tr><td class="mono">' + esc(x.id_eksemplar) + '</td>' +
                '<td><span class="cell-title">' + esc(x.kode_inventaris) + '</span><span class="cell-sub">' + esc(x.id_eksemplar) + '</span></td>' +
                '<td><span class="cell-title">' + esc(buku.judul_buku || '-') + '</span><span class="cell-sub">' + esc(x.id_buku) + '</span></td>' +
                '<td class="nowrap">' + esc(formatTanggal(x.tanggal_pengadaan)) + '</td>' +
                '<td>' + badge(x.kondisi_buku, kelasKondisi(x.kondisi_buku)) + '</td>' +
                '<td><div class="actions">' +
                '<button type="button" class="btn btn-secondary btn-sm" onclick="app.buka(\'eksemplar\',\'' + esc(x.id_eksemplar) + '\')">Ubah</button>' +
                '<button type="button" class="btn btn-danger btn-sm" onclick="app.hapusEksemplar(\'' + esc(x.id_eksemplar) + '\')">Hapus</button>' +
                '</div></td></tr>';
        }).join('');

        var pilihanBuku = opsi(db.buku.map(function (b) { return { nilai: b.id_buku, teks: b.id_buku + ' - ' + b.judul_buku }; }), data.id_buku);

        var formulir = form && form.halaman === 'eksemplar'
            ? '<div class="card"><div class="card-header"><div><h2>' + (ubah ? 'Ubah Eksemplar' : 'Tambah Eksemplar') + '</h2><p>ID eksemplar dibuat otomatis.</p></div></div>' +
                '<div class="card-body"><div class="form-note">ID eksemplar: <strong>' + esc(ubah ? data.id_eksemplar : idBaru) + '</strong></div>' +
                '<form onsubmit="app.simpanEksemplar(event)"><div class="form-grid">' +
                '<div class="form-group"><label for="e-kode">Kode Inventaris <span class="required">*</span></label><input class="form-control" id="e-kode" value="' + esc(data.kode_inventaris) + '" maxlength="30" required></div>' +
                '<div class="form-group"><label for="e-buku">Buku <span class="required">*</span></label><select class="form-control" id="e-buku" required><option value="">- Pilih buku -</option>' + pilihanBuku + '</select></div>' +
                '<div class="form-group"><label for="e-tanggal">Tanggal Pengadaan <span class="required">*</span></label><input class="form-control" id="e-tanggal" type="date" value="' + esc(data.tanggal_pengadaan) + '" required></div>' +
                '<div class="form-group"><label for="e-kondisi">Kondisi Buku <span class="required">*</span></label><select class="form-control" id="e-kondisi">' + opsi(KONDISI, data.kondisi_buku) + '</select></div>' +
                '</div><div class="form-actions"><button type="button" class="btn btn-secondary" onclick="app.tutup()">Batal</button>' +
                '<button type="submit" class="btn btn-primary">Simpan</button></div></form></div></div>'
            : '';

        return kepalaHalaman('Inventaris', 'Data Eksemplar', 'Setiap baris adalah satu salinan fisik buku.', tombolTambah('eksemplar', 'Tambah Eksemplar')) +
            formulir +
            '<div class="card"><div class="card-header"><div><h2>Daftar Eksemplar</h2><p>' + db.eksemplar.length + ' eksemplar terdaftar.</p></div></div>' +
            '<div class="table-wrap"><table><thead><tr><th>ID</th><th>Kode Inventaris</th><th>Buku</th><th>Pengadaan</th><th>Kondisi</th><th>Aksi</th></tr></thead>' +
            '<tbody>' + (baris || barisKosong(6, 'Belum ada data eksemplar.')) + '</tbody></table></div></div>';
    }

    function simpanEksemplar(acara) {
        acara.preventDefault();
        var kode = document.getElementById('e-kode').value.trim();
        var idBuku = document.getElementById('e-buku').value;
        var tanggal = document.getElementById('e-tanggal').value;
        var kondisi = document.getElementById('e-kondisi').value;
        var salah = [];
        var ubah = form.mode === 'ubah' ? cari('eksemplar', 'id_eksemplar', form.id) : null;

        if (kode === '') { salah.push('Kode inventaris wajib diisi.'); }
        if (db.eksemplar.some(function (x) { return x.kode_inventaris.toLowerCase() === kode.toLowerCase() && (!ubah || x.id_eksemplar !== ubah.id_eksemplar); })) {
            salah.push('Kode inventaris sudah dipakai eksemplar lain.');
        }
        if (!idBuku || !cari('buku', 'id_buku', idBuku)) { salah.push('Buku wajib dipilih.'); }
        if (!tanggalValid(tanggal)) { salah.push('Tanggal pengadaan tidak valid.'); }
        if (KONDISI.indexOf(kondisi) === -1) { salah.push('Kondisi buku tidak valid.'); }

        if (salah.length) {
            flash = { tipe: 'error', pesan: salah };
            render();
            return;
        }

        if (ubah) {
            ubah.kode_inventaris = kode;
            ubah.id_buku = idBuku;
            ubah.tanggal_pengadaan = tanggal;
            ubah.kondisi_buku = kondisi;
            flash = { tipe: 'sukses', pesan: 'Eksemplar ' + ubah.id_eksemplar + ' berhasil diubah.' };
        } else {
            var id = generateId('eksemplar', 'id_eksemplar', 'EKS');
            db.eksemplar.push({ id_eksemplar: id, kode_inventaris: kode, tanggal_pengadaan: tanggal, kondisi_buku: kondisi, id_buku: idBuku });
            flash = { tipe: 'sukses', pesan: 'Eksemplar baru ' + id + ' berhasil ditambahkan.' };
        }
        perbarui();
    }

    function hapusEksemplar(id) {
        var dipakai = db.detail_peminjaman.filter(function (d) { return d.id_eksemplar === id; }).length;
        if (dipakai > 0) {
            flash = { tipe: 'error', pesan: 'Eksemplar tidak dapat dihapus karena masih dipakai di ' + dipakai + ' data peminjaman.' };
            render();
            return;
        }
        if (!confirm('Hapus eksemplar ' + id + '?')) { return; }
        db.eksemplar = db.eksemplar.filter(function (x) { return x.id_eksemplar !== id; });
        flash = { tipe: 'sukses', pesan: 'Eksemplar ' + id + ' berhasil dihapus.' };
        perbarui();
    }

    /* ------------------------------------------------------------
       Anggota
       ------------------------------------------------------------ */
    function halamanAnggota() {
        var ubah = form && form.halaman === 'anggota' && form.mode === 'ubah' ? cari('anggota', 'id_anggota', form.id) : null;
        var data = ubah || { id_anggota: '', nama_anggota: '', alamat: '', no_telepon: '', tanggal_daftar: hariIni(), status_anggota: 'A' };
        var idBaru = generateId('anggota', 'id_anggota', 'AGT');

        var baris = db.anggota.map(function (a) {
            var pinjam = db.peminjaman.filter(function (p) { return p.id_anggota === a.id_anggota; }).length;
            return '<tr><td class="mono">' + esc(a.id_anggota) + '</td>' +
                '<td><span class="cell-title">' + esc(a.nama_anggota) + '</span><span class="cell-sub">' + esc(a.no_telepon || '-') + '</span></td>' +
                '<td>' + esc(a.alamat || '-') + '</td>' +
                '<td class="nowrap">' + esc(formatTanggal(a.tanggal_daftar)) + '</td>' +
                '<td>' + (a.status_anggota === 'A' ? badge('Aktif', 'success') : badge('Nonaktif', 'muted')) + '</td>' +
                '<td class="nowrap">' + esc(pinjam) + ' transaksi</td>' +
                '<td><div class="actions">' +
                '<button type="button" class="btn btn-secondary btn-sm" onclick="app.buka(\'anggota\',\'' + esc(a.id_anggota) + '\')">Ubah</button>' +
                '<button type="button" class="btn btn-danger btn-sm" onclick="app.hapusAnggota(\'' + esc(a.id_anggota) + '\')">Hapus</button>' +
                '</div></td></tr>';
        }).join('');

        var formulir = form && form.halaman === 'anggota'
            ? '<div class="card"><div class="card-header"><div><h2>' + (ubah ? 'Ubah Anggota' : 'Tambah Anggota') + '</h2><p>ID anggota dibuat otomatis.</p></div></div>' +
                '<div class="card-body"><div class="form-note">ID anggota: <strong>' + esc(ubah ? data.id_anggota : idBaru) + '</strong></div>' +
                '<form onsubmit="app.simpanAnggota(event)"><div class="form-grid">' +
                '<div class="form-group"><label for="a-nama">Nama Anggota <span class="required">*</span></label><input class="form-control" id="a-nama" value="' + esc(data.nama_anggota) + '" maxlength="100" required></div>' +
                '<div class="form-group"><label for="a-telepon">No. Telepon</label><input class="form-control" id="a-telepon" value="' + esc(data.no_telepon) + '" maxlength="20"></div>' +
                '<div class="form-group full"><label for="a-alamat">Alamat</label><textarea class="form-control" id="a-alamat" maxlength="200">' + esc(data.alamat) + '</textarea></div>' +
                '<div class="form-group"><label for="a-tanggal">Tanggal Daftar <span class="required">*</span></label><input class="form-control" id="a-tanggal" type="date" value="' + esc(data.tanggal_daftar) + '" required></div>' +
                '<div class="form-group"><label for="a-status">Status <span class="required">*</span></label><select class="form-control" id="a-status">' +
                opsi([{ nilai: 'A', teks: 'Aktif' }, { nilai: 'N', teks: 'Nonaktif' }], data.status_anggota) + '</select></div>' +
                '</div><div class="form-actions"><button type="button" class="btn btn-secondary" onclick="app.tutup()">Batal</button>' +
                '<button type="submit" class="btn btn-primary">Simpan</button></div></form></div></div>'
            : '';

        return kepalaHalaman('Keanggotaan', 'Data Anggota', 'Daftar anggota perpustakaan beserta status keaktifannya.', tombolTambah('anggota', 'Tambah Anggota')) +
            formulir +
            '<div class="card"><div class="card-header"><div><h2>Daftar Anggota</h2><p>' + db.anggota.length + ' anggota terdaftar.</p></div></div>' +
            '<div class="table-wrap"><table><thead><tr><th>ID</th><th>Nama</th><th>Alamat</th><th>Terdaftar</th><th>Status</th><th>Peminjaman</th><th>Aksi</th></tr></thead>' +
            '<tbody>' + (baris || barisKosong(7, 'Belum ada data anggota.')) + '</tbody></table></div></div>';
    }

    function simpanAnggota(acara) {
        acara.preventDefault();
        var nama = document.getElementById('a-nama').value.trim();
        var telepon = document.getElementById('a-telepon').value.trim();
        var alamat = document.getElementById('a-alamat').value.trim();
        var tanggal = document.getElementById('a-tanggal').value;
        var status = document.getElementById('a-status').value;
        var salah = [];
        var ubah = form.mode === 'ubah' ? cari('anggota', 'id_anggota', form.id) : null;

        if (nama === '') { salah.push('Nama anggota wajib diisi.'); }
        if (telepon !== '' && !/^[0-9+\s-]{6,20}$/.test(telepon)) { salah.push('Nomor telepon hanya boleh angka, spasi, tanda + atau -.'); }
        if (!tanggalValid(tanggal)) { salah.push('Tanggal daftar tidak valid.'); }
        if (status !== 'A' && status !== 'N') { salah.push('Status anggota tidak valid.'); }

        if (salah.length) {
            flash = { tipe: 'error', pesan: salah };
            render();
            return;
        }

        if (ubah) {
            ubah.nama_anggota = nama;
            ubah.no_telepon = telepon || null;
            ubah.alamat = alamat || null;
            ubah.tanggal_daftar = tanggal;
            ubah.status_anggota = status;
            flash = { tipe: 'sukses', pesan: 'Data anggota ' + ubah.id_anggota + ' berhasil diubah.' };
        } else {
            var id = generateId('anggota', 'id_anggota', 'AGT');
            db.anggota.push({ id_anggota: id, nama_anggota: nama, alamat: alamat || null, no_telepon: telepon || null, tanggal_daftar: tanggal, status_anggota: status });
            flash = { tipe: 'sukses', pesan: 'Anggota baru ' + id + ' berhasil ditambahkan.' };
        }
        perbarui();
    }

    function hapusAnggota(id) {
        var dipakai = db.peminjaman.filter(function (p) { return p.id_anggota === id; }).length;
        if (dipakai > 0) {
            flash = { tipe: 'error', pesan: 'Anggota tidak dapat dihapus karena masih memiliki ' + dipakai + ' data peminjaman.' };
            render();
            return;
        }
        if (!confirm('Hapus anggota ' + id + '?')) { return; }
        db.anggota = db.anggota.filter(function (a) { return a.id_anggota !== id; });
        flash = { tipe: 'sukses', pesan: 'Anggota ' + id + ' berhasil dihapus.' };
        perbarui();
    }

    /* ------------------------------------------------------------
       Petugas
       ------------------------------------------------------------ */
    function halamanPetugas() {
        var ubah = form && form.halaman === 'petugas' && form.mode === 'ubah' ? cari('petugas', 'id_petugas', form.id) : null;
        var data = ubah || { id_petugas: '', nama_petugas: '', no_telepon: '' };
        var idBaru = generateId('petugas', 'id_petugas', 'PTG');

        var baris = db.petugas.map(function (p) {
            var jumlah = db.peminjaman.filter(function (x) { return x.id_petugas === p.id_petugas; }).length +
                db.pengembalian.filter(function (x) { return x.id_petugas === p.id_petugas; }).length;
            return '<tr><td class="mono">' + esc(p.id_petugas) + '</td>' +
                '<td>' + esc(p.nama_petugas) + '</td>' +
                '<td>' + esc(p.no_telepon || '-') + '</td>' +
                '<td class="nowrap">' + esc(jumlah) + ' transaksi</td>' +
                '<td><div class="actions">' +
                '<button type="button" class="btn btn-secondary btn-sm" onclick="app.buka(\'petugas\',\'' + esc(p.id_petugas) + '\')">Ubah</button>' +
                '<button type="button" class="btn btn-danger btn-sm" onclick="app.hapusPetugas(\'' + esc(p.id_petugas) + '\')">Hapus</button>' +
                '</div></td></tr>';
        }).join('');

        var formulir = form && form.halaman === 'petugas'
            ? '<div class="card"><div class="card-header"><div><h2>' + (ubah ? 'Ubah Petugas' : 'Tambah Petugas') + '</h2><p>ID petugas dibuat otomatis.</p></div></div>' +
                '<div class="card-body"><div class="form-note">ID petugas: <strong>' + esc(ubah ? data.id_petugas : idBaru) + '</strong></div>' +
                '<form onsubmit="app.simpanPetugas(event)"><div class="form-grid">' +
                '<div class="form-group"><label for="p-nama">Nama Petugas <span class="required">*</span></label><input class="form-control" id="p-nama" value="' + esc(data.nama_petugas) + '" maxlength="100" required></div>' +
                '<div class="form-group"><label for="p-telepon">No. Telepon</label><input class="form-control" id="p-telepon" value="' + esc(data.no_telepon) + '" maxlength="20"></div>' +
                '</div><div class="form-actions"><button type="button" class="btn btn-secondary" onclick="app.tutup()">Batal</button>' +
                '<button type="submit" class="btn btn-primary">Simpan</button></div></form></div></div>'
            : '';

        return kepalaHalaman('Staf', 'Data Petugas', 'Petugas yang menangani peminjaman dan pengembalian.', tombolTambah('petugas', 'Tambah Petugas')) +
            formulir +
            '<div class="card"><div class="card-header"><div><h2>Daftar Petugas</h2><p>' + db.petugas.length + ' petugas terdaftar.</p></div></div>' +
            '<div class="table-wrap"><table><thead><tr><th>ID</th><th>Nama</th><th>Telepon</th><th>Transaksi</th><th>Aksi</th></tr></thead>' +
            '<tbody>' + (baris || barisKosong(5, 'Belum ada data petugas.')) + '</tbody></table></div></div>';
    }

    function simpanPetugas(acara) {
        acara.preventDefault();
        var nama = document.getElementById('p-nama').value.trim();
        var telepon = document.getElementById('p-telepon').value.trim();
        var salah = [];
        var ubah = form.mode === 'ubah' ? cari('petugas', 'id_petugas', form.id) : null;

        if (nama === '') { salah.push('Nama petugas wajib diisi.'); }
        if (telepon !== '' && !/^[0-9+\s-]{6,20}$/.test(telepon)) { salah.push('Nomor telepon hanya boleh angka, spasi, tanda + atau -.'); }

        if (salah.length) {
            flash = { tipe: 'error', pesan: salah };
            render();
            return;
        }

        if (ubah) {
            ubah.nama_petugas = nama;
            ubah.no_telepon = telepon || null;
            flash = { tipe: 'sukses', pesan: 'Data petugas ' + ubah.id_petugas + ' berhasil diubah.' };
        } else {
            var id = generateId('petugas', 'id_petugas', 'PTG');
            db.petugas.push({ id_petugas: id, nama_petugas: nama, no_telepon: telepon || null });
            flash = { tipe: 'sukses', pesan: 'Petugas baru ' + id + ' berhasil ditambahkan.' };
        }
        perbarui();
    }

    function hapusPetugas(id) {
        var dipakai = db.peminjaman.filter(function (p) { return p.id_petugas === id; }).length +
            db.pengembalian.filter(function (k) { return k.id_petugas === id; }).length;
        if (dipakai > 0) {
            flash = { tipe: 'error', pesan: 'Petugas tidak dapat dihapus karena masih memiliki ' + dipakai + ' transaksi.' };
            render();
            return;
        }
        if (!confirm('Hapus petugas ' + id + '?')) { return; }
        db.petugas = db.petugas.filter(function (p) { return p.id_petugas !== id; });
        flash = { tipe: 'sukses', pesan: 'Petugas ' + id + ' berhasil dihapus.' };
        perbarui();
    }

    /* ------------------------------------------------------------
       Peminjaman
       ------------------------------------------------------------ */
    function halamanPeminjaman() {
        var baris = db.peminjaman.map(function (p) {
            var anggota = cari('anggota', 'id_anggota', p.id_anggota) || {};
            var petugas = cari('petugas', 'id_petugas', p.id_petugas) || {};
            var detail = db.detail_peminjaman.filter(function (d) { return d.id_peminjaman === p.id_peminjaman; });
            var rincian = detail.map(function (d) {
                var eksemplar = cari('eksemplar', 'id_eksemplar', d.id_eksemplar) || {};
                var buku = cari('buku', 'id_buku', eksemplar.id_buku) || {};
                var status = statusDetail(d);
                return '<tr><td class="mono">' + esc(d.id_detail) + '</td>' +
                    '<td>' + esc(buku.judul_buku || '-') + '</td>' +
                    '<td class="mono">' + esc(eksemplar.kode_inventaris || '-') + '</td>' +
                    '<td class="nowrap">' + esc(formatTanggal(d.tanggal_jatuh_tempo)) + '</td>' +
                    '<td>' + badge(status.label, status.kelas) + '</td></tr>';
            }).join('');

            var sedang = detail.filter(function (d) { return !sudahKembali(d.id_detail); }).length;

            return '<tr><td class="mono">' + esc(p.id_peminjaman) + '</td>' +
                '<td><span class="cell-title">' + esc(anggota.nama_anggota || '-') + '</span><span class="cell-sub">' + esc(p.id_anggota) + '</span></td>' +
                '<td><span class="cell-title">' + esc(petugas.nama_petugas || '-') + '</span><span class="cell-sub">' + esc(p.id_petugas) + '</span></td>' +
                '<td class="nowrap">' + esc(formatTanggal(p.tanggal_pinjam)) + '</td>' +
                '<td><span class="badge-stack">' + badge(detail.length + ' eksemplar', 'info') + (sedang ? badge(sedang + ' dipinjam', 'warning') : badge('Selesai', 'success')) + '</span></td>' +
                '<td><div class="actions">' +
                '<button type="button" class="btn btn-secondary btn-sm" onclick="app.hapusPeminjaman(\'' + esc(p.id_peminjaman) + '\')">Hapus</button>' +
                '</div><table class="sub-table"><thead><tr><th>Detail</th><th>Buku</th><th>Inventaris</th><th>Jatuh Tempo</th><th>Status</th></tr></thead><tbody>' +
                rincian + '</tbody></table></td></tr>';
        }).join('');

        var tersedia = db.eksemplar.filter(function (x) { return !sedangDipinjam(x.id_eksemplar); });

        var pilihanAnggota = opsi(db.anggota.map(function (a) {
            return { nilai: a.id_anggota, teks: a.id_anggota + ' - ' + a.nama_anggota + (a.status_anggota === 'A' ? '' : ' (nonaktif)') };
        }), '');

        var pilihanPetugas = opsi(db.petugas.map(function (p) { return { nilai: p.id_petugas, teks: p.id_petugas + ' - ' + p.nama_petugas }; }), '');

        var daftarEksemplar = tersedia.map(function (x) {
            var buku = cari('buku', 'id_buku', x.id_buku) || {};
            return '<label class="pick-item"><input type="checkbox" class="pilih-eksemplar" value="' + esc(x.id_eksemplar) + '">' +
                '<span class="pick-info"><strong>' + esc(buku.judul_buku || '-') + '</strong>' +
                '<small>' + esc(x.kode_inventaris) + ' &middot; ' + esc(x.id_eksemplar) + ' ' + badge(x.kondisi_buku, kelasKondisi(x.kondisi_buku)) + '</small></span></label>';
        }).join('');

        var formulir = form && form.halaman === 'peminjaman'
            ? '<div class="card"><div class="card-header"><div><h2>Tambah Peminjaman</h2><p>Boleh memilih lebih dari satu eksemplar.</p></div></div>' +
                '<div class="card-body"><div class="form-note">ID peminjaman: <strong>' + esc(generateId('peminjaman', 'id_peminjaman', 'PJM')) + '</strong> &middot; jatuh tempo 7 hari setelah tanggal pinjam.</div>' +
                '<form onsubmit="app.simpanPeminjaman(event)"><div class="form-grid">' +
                '<div class="form-group"><label for="pj-anggota">Anggota <span class="required">*</span></label><select class="form-control" id="pj-anggota" required><option value="">- Pilih anggota -</option>' + pilihanAnggota + '</select></div>' +
                '<div class="form-group"><label for="pj-petugas">Petugas <span class="required">*</span></label><select class="form-control" id="pj-petugas" required><option value="">- Pilih petugas -</option>' + pilihanPetugas + '</select></div>' +
                '<div class="form-group"><label for="pj-tanggal">Tanggal Pinjam <span class="required">*</span></label><input class="form-control" id="pj-tanggal" type="date" value="' + esc(hariIni()) + '" required></div>' +
                '<div class="form-group full"><span class="field-label">Pilih Eksemplar <span class="required">*</span></span>' +
                (tersedia.length
                    ? '<div class="pick-list">' + daftarEksemplar + '</div><p class="form-hint">Hanya eksemplar yang belum dipinjam yang muncul di sini.</p>'
                    : '<div class="alert alert-info" style="margin:0">Semua eksemplar sedang dipinjam. Catat pengembalian dahulu.</div>') +
                '</div></div><div class="form-actions"><button type="button" class="btn btn-secondary" onclick="app.tutup()">Batal</button>' +
                '<button type="submit" class="btn btn-primary" ' + (tersedia.length ? '' : 'disabled') + '>Simpan Peminjaman</button></div></form></div></div>'
            : '';

        return kepalaHalaman('Sirkulasi', 'Data Peminjaman', 'Catat peminjaman satu anggota untuk satu atau beberapa eksemplar sekaligus.', tombolTambah('peminjaman', 'Tambah Peminjaman')) +
            formulir +
            '<div class="card"><div class="card-header"><div><h2>Daftar Peminjaman</h2><p>' + db.peminjaman.length + ' transaksi peminjaman.</p></div></div>' +
            '<div class="table-wrap"><table><thead><tr><th>ID</th><th>Anggota</th><th>Petugas</th><th>Tanggal Pinjam</th><th>Status</th><th>Detail &amp; Aksi</th></tr></thead>' +
            '<tbody>' + (baris || barisKosong(6, 'Belum ada data peminjaman.')) + '</tbody></table></div></div>';
    }

    function sedangDipinjam(idEksemplar) {
        return db.detail_peminjaman.some(function (d) {
            return d.id_eksemplar === idEksemplar && !sudahKembali(d.id_detail);
        });
    }

    function simpanPeminjaman(acara) {
        acara.preventDefault();
        var idAnggota = document.getElementById('pj-anggota').value;
        var idPetugas = document.getElementById('pj-petugas').value;
        var tanggal = document.getElementById('pj-tanggal').value;
        var pilihan = Array.prototype.slice.call(document.querySelectorAll('.pilih-eksemplar:checked')).map(function (c) { return c.value; });
        var salah = [];

        if (!idAnggota || !cari('anggota', 'id_anggota', idAnggota)) { salah.push('Anggota wajib dipilih.'); }
        if (!idPetugas || !cari('petugas', 'id_petugas', idPetugas)) { salah.push('Petugas wajib dipilih.'); }
        if (!tanggalValid(tanggal)) { salah.push('Tanggal pinjam tidak valid.'); }
        if (pilihan.length === 0) { salah.push('Pilih minimal satu eksemplar.'); }
        pilihan.forEach(function (id) {
            if (!cari('eksemplar', 'id_eksemplar', id) || sedangDipinjam(id)) {
                salah.push('Eksemplar ' + id + ' tidak tersedia.');
            }
        });

        if (salah.length) {
            flash = { tipe: 'error', pesan: salah };
            render();
            return;
        }

        var id = generateId('peminjaman', 'id_peminjaman', 'PJM');
        db.peminjaman.push({ id_peminjaman: id, tanggal_pinjam: tanggal, id_anggota: idAnggota, id_petugas: idPetugas });
        pilihan.forEach(function (idEksemplar) {
            db.detail_peminjaman.push({
                id_detail: generateId('detail_peminjaman', 'id_detail', 'DTL'),
                tanggal_jatuh_tempo: tambahHari(tanggal, 7),
                id_peminjaman: id,
                id_eksemplar: idEksemplar
            });
        });
        flash = { tipe: 'sukses', pesan: 'Peminjaman ' + id + ' berhasil dicatat (' + pilihan.length + ' eksemplar).' };
        perbarui();
    }

    function hapusPeminjaman(id) {
        var detail = db.detail_peminjaman.filter(function (d) { return d.id_peminjaman === id; });
        var adaKembali = detail.some(function (d) { return sudahKembali(d.id_detail); });
        if (adaKembali) {
            flash = { tipe: 'error', pesan: 'Peminjaman tidak dapat dihapus karena sudah memiliki data pengembalian.' };
            render();
            return;
        }
        if (!confirm('Hapus peminjaman ' + id + ' beserta detailnya?')) { return; }
        db.detail_peminjaman = db.detail_peminjaman.filter(function (d) { return d.id_peminjaman !== id; });
        db.peminjaman = db.peminjaman.filter(function (p) { return p.id_peminjaman !== id; });
        flash = { tipe: 'sukses', pesan: 'Peminjaman ' + id + ' berhasil dihapus.' };
        perbarui();
    }

    /* ------------------------------------------------------------
       Pengembalian
       ------------------------------------------------------------ */
    function halamanPengembalian() {
        var baris = db.pengembalian.map(function (k) {
            var detail = cari('detail_peminjaman', 'id_detail', k.id_detail) || {};
            var eksemplar = cari('eksemplar', 'id_eksemplar', detail.id_eksemplar) || {};
            var buku = cari('buku', 'id_buku', eksemplar.id_buku) || {};
            var petugas = cari('petugas', 'id_petugas', k.id_petugas) || {};
            return '<tr><td class="mono">' + esc(k.id_pengembalian) + '</td>' +
                '<td><span class="cell-title">' + esc(buku.judul_buku || '-') + '</span><span class="cell-sub">' + esc(detail.id_detail || '-') + ' &middot; ' + esc(eksemplar.kode_inventaris || '-') + '</span></td>' +
                '<td class="nowrap">' + esc(formatTanggal(k.tanggal_kembali)) + '</td>' +
                '<td>' + badge(k.kondisi_kembali, kelasKondisi(k.kondisi_kembali)) + '</td>' +
                '<td>' + esc(petugas.nama_petugas || k.id_petugas) + '</td>' +
                '<td><button type="button" class="btn btn-danger btn-sm" onclick="app.hapusPengembalian(\'' + esc(k.id_pengembalian) + '\')">Hapus</button></td></tr>';
        }).join('');

        var belum = db.detail_peminjaman.filter(function (d) { return !sudahKembali(d.id_detail); });
        var pilihanDetail = belum.map(function (d) {
            var pinjam = cari('peminjaman', 'id_peminjaman', d.id_peminjaman) || {};
            var anggota = cari('anggota', 'id_anggota', pinjam.id_anggota) || {};
            var eksemplar = cari('eksemplar', 'id_eksemplar', d.id_eksemplar) || {};
            var buku = cari('buku', 'id_buku', eksemplar.id_buku) || {};
            return {
                nilai: d.id_detail,
                teks: d.id_detail + ' - ' + (buku.judul_buku || '-') + ' (' + (anggota.nama_anggota || '-') + ')'
            };
        });
        var pilihanPetugas = db.petugas.map(function (p) { return { nilai: p.id_petugas, teks: p.id_petugas + ' - ' + p.nama_petugas }; });

        var formulir = form && form.halaman === 'pengembalian'
            ? '<div class="card"><div class="card-header"><div><h2>Tambah Pengembalian</h2><p>Satu detail peminjaman hanya dapat dikembalikan sekali.</p></div></div>' +
                '<div class="card-body"><div class="form-note">ID pengembalian: <strong>' + esc(generateId('pengembalian', 'id_pengembalian', 'KMB')) + '</strong></div>' +
                '<form onsubmit="app.simpanPengembalian(event)"><div class="form-grid">' +
                '<div class="form-group full"><label for="k-detail">Detail Peminjaman <span class="required">*</span></label>' +
                (belum.length
                    ? '<select class="form-control" id="k-detail" required><option value="">- Pilih buku yang dikembalikan -</option>' + opsi(pilihanDetail, '') + '</select>'
                    : '<div class="alert alert-info" style="margin:0">Tidak ada buku yang sedang dipinjam.</div>') +
                '</div>' +
                '<div class="form-group"><label for="k-tanggal">Tanggal Kembali <span class="required">*</span></label><input class="form-control" id="k-tanggal" type="date" value="' + esc(hariIni()) + '" required></div>' +
                '<div class="form-group"><label for="k-kondisi">Kondisi Kembali <span class="required">*</span></label><select class="form-control" id="k-kondisi">' + opsi(KONDISI, 'Baik') + '</select></div>' +
                '<div class="form-group full"><label for="k-petugas">Petugas <span class="required">*</span></label><select class="form-control" id="k-petugas" required><option value="">- Pilih petugas -</option>' + opsi(pilihanPetugas, '') + '</select></div>' +
                '</div><div class="form-actions"><button type="button" class="btn btn-secondary" onclick="app.tutup()">Batal</button>' +
                '<button type="submit" class="btn btn-primary" ' + (belum.length ? '' : 'disabled') + '>Simpan Pengembalian</button></div></form></div></div>'
            : '';

        return kepalaHalaman('Sirkulasi', 'Data Pengembalian', 'Catat buku yang sudah kembali beserta kondisinya.', tombolTambah('pengembalian', 'Tambah Pengembalian')) +
            formulir +
            '<div class="card"><div class="card-header"><div><h2>Daftar Pengembalian</h2><p>' + db.pengembalian.length + ' pengembalian tercatat.</p></div></div>' +
            '<div class="table-wrap"><table><thead><tr><th>ID</th><th>Buku / Detail</th><th>Tanggal Kembali</th><th>Kondisi</th><th>Petugas</th><th>Aksi</th></tr></thead>' +
            '<tbody>' + (baris || barisKosong(6, 'Belum ada data pengembalian.')) + '</tbody></table></div></div>';
    }

    function simpanPengembalian(acara) {
        acara.preventDefault();
        var idDetail = document.getElementById('k-detail') ? document.getElementById('k-detail').value : '';
        var tanggal = document.getElementById('k-tanggal').value;
        var kondisi = document.getElementById('k-kondisi').value;
        var idPetugas = document.getElementById('k-petugas').value;
        var salah = [];

        if (!idDetail || !cari('detail_peminjaman', 'id_detail', idDetail)) { salah.push('Detail peminjaman wajib dipilih.'); }
        if (idDetail && sudahKembali(idDetail)) { salah.push('Detail ini sudah memiliki data pengembalian.'); }
        if (!tanggalValid(tanggal)) { salah.push('Tanggal kembali tidak valid.'); }
        if (KONDISI.indexOf(kondisi) === -1) { salah.push('Kondisi kembali tidak valid.'); }
        if (!idPetugas || !cari('petugas', 'id_petugas', idPetugas)) { salah.push('Petugas wajib dipilih.'); }

        if (salah.length) {
            flash = { tipe: 'error', pesan: salah };
            render();
            return;
        }

        var id = generateId('pengembalian', 'id_pengembalian', 'KMB');
        db.pengembalian.push({ id_pengembalian: id, tanggal_kembali: tanggal, kondisi_kembali: kondisi, id_detail: idDetail, id_petugas: idPetugas });
        flash = { tipe: 'sukses', pesan: 'Pengembalian ' + id + ' berhasil dicatat. Buku kembali tersedia.' };
        perbarui();
    }

    function hapusPengembalian(id) {
        if (!confirm('Hapus pengembalian ' + id + '? Buku akan dianggap masih dipinjam.')) { return; }
        db.pengembalian = db.pengembalian.filter(function (k) { return k.id_pengembalian !== id; });
        flash = { tipe: 'sukses', pesan: 'Pengembalian ' + id + ' berhasil dihapus.' };
        perbarui();
    }

    /* ------------------------------------------------------------
       Jalankan
       ------------------------------------------------------------ */
    window.app = {
        buka: buka,
        tutup: tutup,
        masuk: masuk,
        keluar: keluar,
        simpanBuku: simpanBuku,
        hapusBuku: hapusBuku,
        simpanEksemplar: simpanEksemplar,
        hapusEksemplar: hapusEksemplar,
        simpanAnggota: simpanAnggota,
        hapusAnggota: hapusAnggota,
        simpanPetugas: simpanPetugas,
        hapusPetugas: hapusPetugas,
        simpanPeminjaman: simpanPeminjaman,
        hapusPeminjaman: hapusPeminjaman,
        simpanPengembalian: simpanPengembalian,
        hapusPengembalian: hapusPengembalian
    };

    window.addEventListener('hashchange', function () {
        form = null;
        render();
    });

    render();
})();
