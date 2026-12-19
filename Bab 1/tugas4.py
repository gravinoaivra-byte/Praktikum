
# PROGRAM PENGHITUNGAN PEMBAYARAN RUMAH

print("====================================")
print("     PROGRAM PEMBAYARAN RUMAH")
print("====================================")
print("PILIH TIPE RUMAH")
print("1. Tipe 36")
print("2. Tipe 45")

tipe = int(input("Masukkan pilihan tipe rumah: "))

# Menentukan harga rumah dan administrasi
if tipe == 1:
    harga = 250000000
    persen_admin = 0.02
    nama_tipe = "Tipe 36"

elif tipe == 2:
    harga = 300000000
    persen_admin = 0.025
    nama_tipe = "Tipe 45"

else:
    print("Pilihan tipe rumah tidak valid!")
    exit()

# Menghitung administrasi
administrasi = harga * persen_admin

print("\nPILIH JENIS PEMBAYARAN")
print("1. Tunai")
print("2. Kredit")

metode = int(input("Masukkan pilihan pembayaran: "))

print("\n====================================")
print("DETAIL PEMBAYARAN RUMAH", nama_tipe)
print("====================================")

if metode == 1:

    # PEMBAYARAN TUNAI
    total = harga + administrasi

    print("Metode pembayaran : TUNAI")
    print("Harga pokok rumah : Rp", format(harga, ",.0f"))
    print("Uang administrasi : Rp", format(administrasi, ",.0f"))
    print("------------------------------------")
    print("Total pembayaran  : Rp", format(total, ",.0f"))

elif metode == 2:

    # PEMBAYARAN KREDIT
    dp = float(input("Masukkan uang muka (DP): Rp "))
    tahun = int(input("Masukkan jangka cicilan (tahun): "))

    if dp < 0 or dp >= harga or tahun <= 0:
        print("Input DP atau jangka cicilan tidak valid!")

    else:
        # Menghitung pembayaran kredit
        bulan = tahun * 12
        hutang = harga - dp

        cicilan = hutang / bulan
        bunga = hutang * 0.01
        tagihan = cicilan + bunga

        total = dp + administrasi + (tagihan * bulan)

        # Menampilkan detail pembayaran
        print("\nDETAIL PEMBAYARAN KREDIT")
        print("------------------------------------")
        print("Tipe rumah          :", nama_tipe)
        print("Harga pokok rumah   : Rp", format(harga, ",.0f"))
        print("Uang muka           : Rp", format(dp, ",.0f"))
        print("Jangka cicilan      :", tahun, "tahun")
        print("Jumlah bulan        :", bulan, "bulan")

        print("\nDETAIL PERHITUNGAN")
        print("Uang administrasi   : Rp", format(administrasi, ",.0f"))
        print("Hutang pokok        : Rp", format(hutang, ",.0f"))
        print("Cicilan per bulan   : Rp", format(cicilan, ",.0f"))
        print("Bunga per bulan     : Rp", format(bunga, ",.0f"))
        print("Tagihan per bulan   : Rp", format(tagihan, ",.0f"))

        print("------------------------------------")
        print("Total pembayaran    : Rp", format(total, ",.0f"))

else:
    print("Pilihan metode pembayaran tidak valid!")

print("====================================")
