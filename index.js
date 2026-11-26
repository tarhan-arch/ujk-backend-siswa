import express from "express"; // panggil Express
import cors from "cors"; // panggil CORS agar frontend React boleh akses backend
import db from "./config/Database.js"; // panggil koneksi database
import SiswaRoute from "./routes/SiswaRoute.js"; // panggil daftar rute siswa

const app = express(); // jalankan aplikasi Express

app.use(cors()); // aktifkan izin akses lintas domain (React -> Express)
app.use(express.json()); // izinkan server membaca data JSON dari frontend
app.use(SiswaRoute); // daftarkan rute API siswa

db.sync().then(() => console.log("Database & tabel siswa siap")); // buat tabel otomatis jika belum ada

app.listen(5000, () => console.log("Server berjalan di port 5000")); // nyalakan server di port 5000