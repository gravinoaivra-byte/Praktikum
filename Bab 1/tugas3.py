
# Program Menentukan Jumlah Hari dalam Sebuah Bulan

# Input nomor bulan dan tahun
bulan = int(input("Masukkan nomor bulan (1-12): "))
tahun = int(input("Masukkan tahun: "))

# Menentukan jumlah hari
if bulan < 1 or bulan > 12:
    print("Nomor bulan tidak valid!")

elif bulan == 2:
    # Memeriksa apakah tahun kabisat
    if (tahun % 400 == 0) or (tahun % 4 == 0 and tahun % 100 != 0):
        jumlah_hari = 29
    else:
        jumlah_hari = 28

    print("Jumlah hari:", jumlah_hari)

elif bulan == 4 or bulan == 6 or bulan == 9 or bulan == 11:
    jumlah_hari = 30
    print("Jumlah hari:", jumlah_hari)

else:
    jumlah_hari = 31
    print("Jumlah hari:", jumlah_hari)
