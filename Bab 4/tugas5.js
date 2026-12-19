
const fs = require("fs");

// Membaca file nilai.csv
fs.readFile("nilai.csv", "utf8", (err, data) => {

    if (err) {
        console.log("Gagal membaca file nilai.csv");
        return;
    }

    // Memisahkan data berdasarkan baris
    let baris = data.trim().split(/\r?\n/);

    // Menghapus baris pertama (header)
    baris.shift();

    console.log("===== DAFTAR MAHASISWA =====");
    console.log("Mahasiswa dengan nilai di atas 75:\n");

    // Membaca setiap baris data
    baris.forEach((item) => {

        let kolom = item.split(",");

        let nama = kolom[0];
        let nilai = Number(kolom[1]);

        // Mengecek nilai di atas 75
        if (nilai > 75) {
            console.log("Nama: " + nama + " | Nilai: " + nilai);
        }
    });
});
