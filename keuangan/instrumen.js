// ===== INSTRUMEN SURVEI KEPUASAN LAYANAN BIDANG KEUANGAN =====
// Sumber: "Pedoman Penyusunan Survei Kepuasan Layanan Bidang Keuangan" (Biro Keuangan KPU RI, diterima 23 Des 2026):
// 19 pernyataan, skala 1-4, 9 unsur. Dipakai bersama oleh index.html (formulir) dan rekap.html.
var SETUJU = ['Sangat tidak setuju', 'Tidak setuju', 'Setuju', 'Sangat setuju'];
var SESUAI = ['Sangat tidak sesuai', 'Tidak sesuai', 'Sesuai', 'Sangat sesuai'];
var CEPAT = ['Sangat tidak cepat', 'Tidak cepat', 'Cepat', 'Sangat cepat'];
var INSTRUMEN = {
  contoh: false, // true = pertanyaan masih contoh dan pengiriman dikunci
  judul: 'Survei Kepuasan Layanan Bidang Keuangan',
  periode: 'Periode 2026',
  mulai: '2026-12-28', akhir: '2026-12-30', // tanggal WITA, termasuk hari terakhir
  minDetik: 60, // semua pernyataan dijawab lebih cepat dari ini -> peringatan sebelum kirim (tidak memblokir, tidak dicatat)
  scriptUrl: 'https://script.google.com/macros/s/AKfycbyxtzX6Ka67rwNTOH0Z6bCaK6DT5NaSvuhmambH8tafxdvmPWr5c80jQgruT5sGiOVm4Q/exec', // URL /exec Apps Script KHUSUS survei ini (bukan milik SKM publik)
  kategori: ['Komisioner', 'ASN', 'PPNPN'], // harus sama dengan KATEGORI di Code.gs
  // Profil responden: harus sama dengan PROFIL di Code.gs. Disimpan sebagai jumlah saja, tidak terhubung dengan jawaban.
  profil: [
    { k: 'jk', nama: 'Jenis kelamin', isi: ['Laki-laki', 'Perempuan'] },
    { k: 'usia', nama: 'Usia', isi: ['17-25 tahun', '26-34 tahun', '35-44 tahun', '45-54 tahun', '55-65 tahun', 'Di atas 65 tahun'] },
    { k: 'pend', nama: 'Pendidikan terakhir', isi: ['SMA/sederajat atau di bawahnya', 'D1/D2/D3', 'D4/S1', 'S2', 'S3'] }
  ],
  // [nomor di pedoman, pernyataan, pilihan jawaban]. Urutan nomor harus sama dengan NOMOR di Code.gs.
  // Pembagian ke 9 unsur mengikuti urutan pedoman (pedoman tidak menuliskannya per nomor).
  bagian: [
    { nama: 'Persyaratan', tanya: [['1', 'Informasi pelayanan tersedia melalui media elektronik maupun nonelektronik', SETUJU], ['2', 'Kesesuaian persyaratan dengan informasi yang diberikan', SESUAI]] },
    { nama: 'Sistem, Mekanisme, dan Prosedur', tanya: [['3', 'Standar dan prosedur layanan diinformasikan dengan jelas', SETUJU], ['4', 'Prosedur/Alur layanan mudah dipahami dan dilakukan', SETUJU], ['5', 'Layanan diberikan sesuai prosedur tanpa kecurangan', SETUJU]] },
    { nama: 'Waktu Penyelesaian', tanya: [['6', 'Jangka waktu layanan sesuai dengan yang diinformasikan', SESUAI]] },
    { nama: 'Biaya/Tarif', tanya: [['7', 'Biaya layanan sesuai dengan yang diinformasikan', SESUAI], ['8', 'Tidak ada pungutan liar (pungli) dalam pelayanan', SETUJU], ['9', 'Tidak ada percaloan/perantara tidak resmi dalam pelayanan', SETUJU]] },
    { nama: 'Produk Layanan', tanya: [['10', 'Produk layanan yang diterima sesuai dengan yang dipublikasikan', SESUAI]] },
    { nama: 'Kompetensi Pelaksana', tanya: [['11A', 'Petugas merespon kebutuhan dengan cepat', SETUJU], ['11B', 'Aplikasi sistem pelayanan merespon kebutuhan dengan cepat (membuka halaman, konten, pencarian informasi, unduh/unggah)', CEPAT]] },
    { nama: 'Perilaku Pelaksana', tanya: [['12A', 'Petugas melayani saya dengan ramah', SETUJU], ['12B', 'Fitur pada aplikasi sistem layanan mudah digunakan', SETUJU], ['13', 'Seluruh pengguna layanan dilayani secara adil tanpa diskriminasi', SETUJU], ['14', 'Pelayanan diberikan tanpa imbalan uang, barang, atau fasilitas di luar aturan', SETUJU]] },
    { nama: 'Penanganan Pengaduan, Saran, dan Masukan', tanya: [['15', 'Layanan konsultasi dan pengaduan mudah diakses', SETUJU]] },
    { nama: 'Sarana dan Prasarana', tanya: [['16A', 'Sarana prasarana nyaman dan mudah digunakan', SETUJU], ['16B', 'Sistem layanan online nyaman dan mudah digunakan', SETUJU]] }
  ]
};
