for i in range(1, 11):
    print(" " * (10 - i), end="")
    for j in range(1, 2 * i):
        print((j - 1) % 10 + 1, end=" ")
    print()
    