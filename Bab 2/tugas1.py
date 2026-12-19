
# Program Menghitung Nilai Rata-rata

N = int(input("Masukkan jumlah bilangan: "))

total = 0

for i in range(1, N + 1):
    bilangan = float(input(f"Masukkan bilangan ke-{i}: "))
    total += bilangan

if N > 0:
    rata_rata = total / N
    print("Rata-rata =", rata_rata)
else:
    print("Jumlah bilangan harus lebih dari 0!")
