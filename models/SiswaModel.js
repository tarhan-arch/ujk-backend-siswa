import { DataTypes } from "sequelize"; // panggil tipe data kolom
import db from "../config/Database.js"; // panggil koneksi database

const Siswa = db.define("siswa", { // buat struktur tabel bernama 'siswa'
    kode_siswa: DataTypes.STRING,    // kolom teks untuk kode siswa
    nama_siswa: DataTypes.STRING,    // kolom teks untuk nama siswa
    alamat_siswa: DataTypes.STRING,  // kolom teks untuk alamat
    tgl_siswa: DataTypes.DATEONLY,   // kolom tanggal (YYYY-MM-DD)
    jurusan_siswa: DataTypes.STRING  // kolom teks untuk jurusan
}, {
    freezeTableName: true // kunci nama tabel tetap 'siswa' (tidak diubah jamak)
});

export default Siswa; // kirim model Siswa ke controller