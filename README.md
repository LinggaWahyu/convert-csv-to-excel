# CSV to Excel Converter

Aplikasi web sederhana untuk mengkonversi file CSV menjadi Excel (.xlsx) dengan format yang rapi dan terstruktur.

## Fitur

✨ **Fitur Utama:**
- Upload file CSV dengan drag & drop atau click
- Preview data sebelum konversi
- Format Excel yang rapi dan profesional
- Auto-width untuk kolom
- Header dengan bold dan warna background
- Border pada tabel
- Freeze header row
- Responsive design

## Cara Penggunaan

### 1. Buka Aplikasi
Buka file `index.html` di browser Anda (Chrome, Firefox, Edge, dll)

### 2. Upload File CSV
- **Drag & Drop**: Seret file CSV Anda ke area upload
- **Click**: Klik area upload untuk memilih file dari komputer

### 3. Preview Data
Setelah upload, data akan ditampilkan dalam bentuk tabel untuk preview (menampilkan 10 baris pertama)

### 4. Pilih Opsi Format
Centang/hilangkan centang pada opsi berikut sesuai kebutuhan:
- ✓ Auto width kolom - Menyesuaikan lebar kolom otomatis
- ✓ Header bold - Membuat header tebal
- ✓ Header dengan warna background - Memberikan warna biru pada header
- ✓ Tambahkan border tabel - Menambahkan garis pembatas
- ✓ Freeze header row - Header tetap terlihat saat scroll

### 5. Download Excel
Klik tombol "Download Excel" untuk mengunduh file

## Struktur File

```
csv-to-excel-converter/
│
├── index.html          # File HTML utama
├── style.css           # File CSS untuk styling
├── script.js           # File JavaScript untuk logika
├── sample_data.csv     # File contoh untuk testing
└── README.md           # Dokumentasi
```

## Teknologi yang Digunakan

- **HTML5** - Struktur aplikasi
- **CSS3** - Styling dan animasi
- **JavaScript** - Logika aplikasi
- **SheetJS (xlsx.js)** - Library untuk konversi Excel

## File Contoh

File `sample_data.csv` berisi contoh data yang bisa Anda gunakan untuk testing aplikasi.

## Browser yang Didukung

- ✓ Google Chrome (Recommended)
- ✓ Mozilla Firefox
- ✓ Microsoft Edge
- ✓ Safari
- ✓ Opera

## Catatan Penting

1. **Format CSV**: Pastikan file CSV Anda menggunakan koma (,) sebagai delimiter
2. **Encoding**: Gunakan UTF-8 encoding untuk mendukung karakter Indonesia
3. **Ukuran File**: Aplikasi ini cocok untuk file dengan ukuran sedang (<5MB)
4. **Internet**: Tidak memerlukan koneksi internet setelah file dimuat (kecuali untuk load library pertama kali)

## Tips Penggunaan

1. **Header yang Baik**: Baris pertama CSV sebaiknya berisi nama kolom yang jelas
2. **Data Konsisten**: Pastikan setiap baris memiliki jumlah kolom yang sama
3. **Kutip Data**: Jika ada data yang mengandung koma, gunakan tanda kutip ganda ("")

## Contoh Format CSV

```csv
nomor,nama,ttl,alamat,nomor_hp,jenis_pengkaderan,tahun_pengkaderan
1,Ahmad Fauzi,"Kediri, 15-05-2005","Jl. Merdeka No. 10, Kediri",081234567890,MAKESTA,2024
2,Siti Nurhaliza,"Blitar, 20-08-2004","Jl. Diponegoro No. 25, Blitar",082345678901,PKD,2024
```

## Troubleshooting

**Q: File tidak ter-upload?**
A: Pastikan file berekstensi .csv dan ukurannya tidak terlalu besar

**Q: Preview tidak muncul?**
A: Periksa format CSV Anda, pastikan menggunakan koma sebagai delimiter

**Q: Excel tidak ter-download?**
A: Pastikan browser Anda mengizinkan download file

**Q: Format Excel berantakan?**
A: Periksa kembali struktur CSV Anda, pastikan setiap baris memiliki jumlah kolom yang konsisten

## Lisensi

Free to use - Silakan digunakan dan dimodifikasi sesuai kebutuhan

## Kontak

Jika ada pertanyaan atau saran, silakan hubungi developer

---

**Selamat menggunakan! 🎉**
