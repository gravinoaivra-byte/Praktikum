
const readline = require("readline");

// Membuat interface terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Fungsi menghitung karakter paling sering muncul
function karakterTerbanyak(teks) {
    let frekuensi = {};
    let karakterMaks = "";
    let jumlahMaks = 0;

    // Menghitung jumlah setiap karakter
    for (let karakter of teks) {

        if (frekuensi[karakter] === undefined) {
            frekuensi[karakter] = 1;
        } else {
            frekuensi[karakter]++;
        }

        // Mencari karakter dengan jumlah terbanyak
        if (frekuensi[karakter] > jumlahMaks) {
            jumlahMaks = frekuensi[karakter];
            karakterMaks = karakter;
        }
    }

    return {
        karakter: karakterMaks,
        jumlah: jumlahMaks
    };
}

// Input dari pengguna melalui terminal
rl.question("Masukkan sebuah string: ", function(teks) {

    if (teks.length === 0) {
        console.log("String tidak boleh kosong!");
    } else {
        let hasil = karakterTerbanyak(teks);

        console.log("\n===== HASIL PERHITUNGAN =====");
        console.log("String             : " + teks);
        console.log("Karakter terbanyak : " + hasil.karakter);
        console.log("Jumlah kemunculan  : " + hasil.jumlah);
    }

    rl.close();
});
