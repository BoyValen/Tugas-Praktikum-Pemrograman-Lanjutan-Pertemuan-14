absen = ["Ali", "Budi", "Cici", "Ali", "Dedi", "Budi", "Euis"]

unik = []
double = []

for nama in absen:
    if absen.count(nama) == 1:
        unik.append(nama)
    elif nama not in double:
        double.append(nama)

print("unik =", unik)
print("duplikat =", double)