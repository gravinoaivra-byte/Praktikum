
# Program Menghitung Kebutuhan dan Biaya Pupuk Kebun Jagung

# Input luas kebun
Y = float(input("Masukkan luas kebun jagung (ha): "))

# Menghitung kebutuhan pupuk (kg)
pupuk_kandang = 1500 * Y
pupuk_urea = 200 * Y
pupuk_tsp = 80 * Y
pupuk_kcl = 50 * Y

# Harga pupuk per kg
harga_kandang = 2000
harga_urea = 9500
harga_tsp = 13000
harga_kcl = 14500

# Menghitung biaya setiap jenis pupuk
biaya_kandang = pupuk_kandang * harga_kandang
biaya_urea = pupuk_urea * harga_urea
biaya_tsp = pupuk_tsp * harga_tsp
biaya_kcl = pupuk_kcl * harga_kcl

# Menghitung total biaya
total_biaya = (biaya_kandang + biaya_urea +
               biaya_tsp + biaya_kcl)

# Menampilkan hasil
print("\n=== HASIL PERHITUNGAN PUPUK JAGUNG ===")
print("Luas kebun:", Y, "ha")

print("\nKebutuhan pupuk:")
print("Pupuk kandang:", pupuk_kandang, "kg")
print("Pupuk Urea:", pupuk_urea, "kg")
print("Pupuk TSP:", pupuk_tsp, "kg")
print("Pupuk KCL:", pupuk_kcl, "kg")

print("\nBiaya pupuk:")
print("Pupuk kandang: Rp", format(biaya_kandang, ",.0f"))
print("Pupuk Urea: Rp", format(biaya_urea, ",.0f"))
print("Pupuk TSP: Rp", format(biaya_tsp, ",.0f"))
print("Pupuk KCL: Rp", format(biaya_kcl, ",.0f"))

print("\nTotal biaya pupuk: Rp",
      format(total_biaya, ",.0f"))
