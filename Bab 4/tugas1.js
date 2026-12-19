
const readline = require("readline");

// Membuat interface input terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Fungsi untuk mengecek palindrom
function cekPalindrom(teks) {
    let teksBersih = teks.toLowerCase().replace(/\s/g, "");

    let teksTerbalik = teksBersih
        .split("")
        .reverse()
        .join("");

    return teksBersih === teksTerbalik;
}

// Input teks pertama
rl.question("Masukkan teks pertama: ", function(teks1) {

    // Input teks kedua
    rl.question("Masukkan teks kedua: ", function(teks2) {

        console.log("\n===== HASIL PENGECEKAN =====");

        if (cekPalindrom(teks1)) {
            console.log(`"${teks1}" adalah Palindrom`);
        } else {
            console.log(`"${teks1}" bukan Palindrom`);
        }

        if (cekPalindrom(teks2)) {
            console.log(`"${teks2}" adalah Palindrom`);
        } else {
            console.log(`"${teks2}" bukan Palindrom`);
        }

        rl.close();
    });
});
