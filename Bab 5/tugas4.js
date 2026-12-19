
const readline = require('readline');

// Membuat input terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Fungsi operasi
function operasi(a, b) {
    return {
        penjumlahan: a + b,
        pengurangan: a - b,
        perkalian: a * b
    };
}

// Meminta input angka pertama
rl.question("Masukkan angka pertama: ", (inputA) => {
    rl.question("Masukkan angka kedua: ", (inputB) => {

        let a = Number(inputA);
        let b = Number(inputB);

        if (inputA.trim() === "" || inputB.trim() === "" ||
            !Number.isFinite(a) || !Number.isFinite(b)) {
            console.log("Input harus berupa angka!");
        } else {
            let hasil = operasi(a, b);

            console.log("Hasil Penjumlahan: " + hasil.penjumlahan);
            console.log("Hasil Pengurangan: " + hasil.pengurangan);
            console.log("Hasil Perkalian: " + hasil.perkalian);
        }

        rl.close();
    });
});
