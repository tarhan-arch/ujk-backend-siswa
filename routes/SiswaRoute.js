import express from "express"; // panggil framework Express
import { getSiswa, getSiswaById, createSiswa, updateSiswa, deleteSiswa } from "../controllers/SiswaController.js"; // panggil fungsi CRUD

const router = express.Router(); // buat penampung rute URL

router.get("/siswa", getSiswa);          // GET semua data
router.get("/siswa/:id", getSiswaById);  // GET 1 data sesuai id
router.post("/siswa", createSiswa);        // POST tambah data baru
router.patch("/siswa/:id", updateSiswa); // PATCH ubah data sesuai id
router.delete("/siswa/:id", deleteSiswa); // DELETE hapus data sesuai id

export default router; // kirim rute ke index.js