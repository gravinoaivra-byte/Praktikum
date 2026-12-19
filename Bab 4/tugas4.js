
const fs = require("fs");
const readline = require("readline");

// Membuat interface terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Meminta nomor baris yang ingin dihapus
rl.question("Masukkan nomor baris yang ingin dihapus: ", (nomor) => {

    const nomorBaris = parseInt(nomor);

    // Membaca file data.txt
    fs.readFile("data.txt", "utf8", (err, data) => {

        if (err) {
            console.log("Gagal membaca file data.txt");
            rl.close();
            return;
        }

        // Memisahkan isi file menjadi beberapa baris
        let baris = data.split(/\r?\n/);

        // Memeriksa nomor baris
        if (
            isNaN(nomorBaris) ||
            nomorBaris < 1 ||
            nomorBaris > baris.length
        ) {
            console.log("Nomor baris tidak valid!");
            rl.close();
            return;
        }

        // Menghapus baris berdasarkan nomor
        baris.splice(nomorBaris - 1, 1);

        // Menggabungkan kembali baris
        let hasil = baris.join("\n");

        // Menulis ulang file data.txt
        fs.writeFile("data.txt", hasil, "utf8", (err) => {

            if (err) {
                console.log("Gagal menulis file!");
            } else {
                console.log("\nBaris ke-" + nomorBaris + " berhasil dihapus!");
                console.log("File data.txt berhasil diperbarui.");
            }

            rl.close();
        });
    });
});
