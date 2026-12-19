
# Program Rotasi Array ke Kanan

array = [1, 2, 3, 4, 5, 6, 7]
k = 3

print("Array sebelum rotasi:", array)

# Menghitung jumlah rotasi
k = k % len(array)

# Melakukan rotasi ke kanan
for i in range(k):
    elemen_terakhir = array.pop()
    array.insert(0, elemen_terakhir)

print("Array setelah rotasi:", array)
