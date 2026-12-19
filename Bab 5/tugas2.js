
const readline = require('readline');

// Membuat input terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Fungsi salam dengan parameter default
function salam(pesan = "Selamat pagi") {
    console.log(pesan);
}

// Meminta input dari pengguna
rl.question("Masukkan pesan salam : ", (input) => {
    if (input.trim() === "") {
        salam();
    } else {
        salam(input);
    }

    rl.close();
});
