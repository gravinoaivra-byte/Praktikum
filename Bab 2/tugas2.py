
jumlah = 0

for i in range(10, 101, 2):
    if i % 4 != 0:
        print(i, end=" ")
        jumlah += 1

print("\nJumlah bilangan yang muncul adalah", jumlah)
