
let matriks = [
    [4, 3, 7, 2],
    [6, 1, 5, 0],
    [4, 7, 9, 3],
    [2, 2, 5, 6]
];

// Simpan baris terakhir
let temp = matriks[3];

// Geser semua baris ke bawah
for (let i = 3; i > 0; i--) {
    matriks[i] = matriks[i - 1];
}

// Pindahkan baris terakhir ke baris pertama
matriks[0] = temp;

// Tampilkan matriks akhir
console.log("Matriks akhir:");

for (let i = 0; i < 4; i++) {
    console.log(matriks[i].join(" "));
}
