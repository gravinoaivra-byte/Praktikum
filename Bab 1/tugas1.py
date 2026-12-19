
# Program Perkiraan Waktu Pengerjaan Lembar Kerja

# Input data
waktu_standar = int(input("Masukkan waktu standar per soal (detik): "))
jumlah_sulit = int(input("Masukkan jumlah soal sulit: "))
jumlah_mudah = int(input("Masukkan jumlah soal mudah: "))

# Menghitung total waktu
total_waktu = (waktu_standar * (jumlah_sulit + jumlah_mudah)) \
              + (jumlah_sulit * 30) \
              + (jumlah_mudah * 10)

# Menampilkan hasil
print("Total waktu pengerjaan:", total_waktu, "detik")
