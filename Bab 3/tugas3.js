
let matriks = [
    [2, 7, 4, 11],
    [4, 6, 5, 13],
    [12, 9, 8, 10],
    [87, 20, 11, 3]
];

let n = matriks.length;

// Mengubah elemen di atas diagonal menjadi 0
for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
        if (j > i) {
            matriks[i][j] = 0;
        }
    }
}

// Menampilkan matriks segitiga bawah
console.log("Matriks Segitiga Bawah:");

for (let i = 0; i < n; i++) {
    console.log(matriks[i].join("\t"));
}
