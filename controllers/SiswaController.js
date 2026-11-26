import Siswa from "../models/SiswaModel.js"; // panggil model tabel siswa

export const getSiswa = async (req, res) => { // ambil semua data
    const data = await Siswa.findAll(); // SELECT * FROM siswa
    res.json(data); // kirim hasil dalam format JSON
};

export const getSiswaById = async (req, res) => { // ambil 1 data berdasarkan id
    const data = await Siswa.findByPk(req.params.id); // cari berdasarkan Primary Key (id)
    res.json(data); // kirim hasil JSON
};

export const createSiswa = async (req, res) => { // tambah data baru
    await Siswa.create(req.body); // INSERT INTO siswa dari input form (req.body)
    res.json({ msg: "Data berhasil ditambah" }); // kirim pesan sukses
};

export const updateSiswa = async (req, res) => { // ubah data
    await Siswa.update(req.body, { where: { id: req.params.id } }); // UPDATE siswa WHERE id = ...
    res.json({ msg: "Data berhasil diubah" }); // kirim pesan sukses
};

export const deleteSiswa = async (req, res) => { // hapus data
    await Siswa.destroy({ where: { id: req.params.id } }); // DELETE FROM siswa WHERE id = ...
    res.json({ msg: "Data berhasil dihapus" }); // kirim pesan sukses
};