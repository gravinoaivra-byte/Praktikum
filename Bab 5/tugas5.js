
function jalankan(f, x) {
    return f(x);
}

// Membuat fungsi
function kuadrat(x) {
    return x * x;
}

// Memanggil fungsi jalankan
let hasil = jalankan(kuadrat, 5);

console.log("Hasil: " + hasil);
