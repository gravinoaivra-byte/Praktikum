
let matriks = [
    [2, 7, 4, 11],
    [6, 3, 0, 13],
    [12, 5, 8, 0],
    [8, 20, 11, 9]
];

let hasil = [];

// Menghitung jumlah setiap baris
for (let i = 0; i < 4; i++) {
    let jumlah = 0;

    for (let j = 0; j < 4; j++) {
        jumlah += matriks[i][j];
    }

    hasil[i] = [...matriks[i], jumlah];
}

// Menghitung jumlah setiap kolom
let jumlahKolom = [];

for (let j = 0; j < 4; j++) {
    let jumlah = 0;

    for (let i = 0; i < 4; i++) {
        jumlah += matriks[i][j];
    }

    jumlahKolom.push(jumlah);
}

// Menambahkan baris jumlah kolom
jumlahKolom.push("");

// Tampilkan matriks akhir
hasil.push(jumlahKolom);

console.log("Matriks akhir:");

for (let i = 0; i < hasil.length; i++) {
    console.log(hasil[i].join("\t"));
}
