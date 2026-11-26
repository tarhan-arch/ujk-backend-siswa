import { Sequelize } from "sequelize"; // panggil library Sequelize

const db = new Sequelize("crud_db", "root", "098765", { // nama db, user, password MySQL
    host: "localhost", // alamat server database lokal
    dialect: "mysql"   // jenis database yang dipakai
});

export default db; // kirim koneksi db agar bisa dipakai file lain