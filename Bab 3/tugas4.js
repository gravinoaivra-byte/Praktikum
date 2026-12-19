
let matriks = [
    [2, 7, 4, 11],
    [4, 6, 5, 13],
    [12, 9, 8, 10],
    [87, 20, 11, 3]
];

let n = matriks.length;

// Menampilkan matriks awal
console.log("Matriks Awal:");
for (let i = 0; i < n; i++) {
    console.log(matriks[i].join("\t"));
}

// Menampilkan diagonal utama
console.log("\nDiagonal Utama:");
let diagonalUtama = [];

for (let i = 0; i < n; i++) {
    diagonalUtama.push(matriks[i][i]);
}

console.log(diagonalUtama.join(" "));

// Menampilkan diagonal sekunder
console.log("\nDiagonal Sekunder:");
let diagonalSekunder = [];

for (let i = 0; i < n; i++) {
    diagonalSekunder.push(matriks[i][n - 1 - i]);
}

console.log(diagonalSekunder.join(" "));
