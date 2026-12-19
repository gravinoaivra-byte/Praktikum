
const readline = require("readline");

// Membuat interface terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Fungsi menghitung jumlah kata
function hitungKata(teks) {
    teks = teks.trim();

    if (teks === "") {
        return 0;
    }

    let kata = teks.split(/\s+/);

    return kata.length;
}

// Meminta input dari pengguna
rl.question("Masukkan sebuah kalimat: ", (teks) => {

    let jumlah = hitungKata(teks);

    console.log("\n===== HASIL =====");
    console.log("Kalimat       : " + teks);
    console.log("Jumlah kata   : " + jumlah);

    rl.close();
});
