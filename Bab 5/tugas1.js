
const readline = require('readline');

// Membuat input terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Fungsi rekursif faktorial
function faktorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }

    return n * faktorial(n - 1);
}

// Meminta input dari pengguna
rl.question("Masukkan angka: ", (input) => {
    let n = Number(input);

    if (!Number.isInteger(n) || n < 0) {
        console.log("Input harus berupa bilangan bulat positif!");
    } else {
        console.log("Hasil faktorial " + n + "! = " + faktorial(n));
    }

    rl.close();
});
