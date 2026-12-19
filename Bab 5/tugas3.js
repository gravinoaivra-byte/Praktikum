
function info_mahasiswa(data) {
    for (let key in data) {
        console.log(key + " = " + data[key]);
    }
}

// Memanggil fungsi dengan data mahasiswa
info_mahasiswa({
    nama: "Indah",
    nim: 12345,
    prodi: "Informatika"
});
