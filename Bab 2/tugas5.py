
# Program mencari pasangan elemen dengan jumlah tertentu

array = [1, 4, 6, 3, 2, 5, 8]
x = 7

print("Array:", array)
print("Nilai x:", x)
print("Pasangan elemen yang jumlahnya", x, ":")

for i in range(len(array)):
    for j in range(i + 1, len(array)):
        if array[i] + array[j] == x:
            print("(", array[i], ",", array[j], ")")
