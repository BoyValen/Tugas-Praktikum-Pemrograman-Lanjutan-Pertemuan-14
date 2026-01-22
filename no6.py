kata = ["saya", "belajar", "struktur", "data", "fungsional"]

kata_panjang = filter(lambda x: len(x) >= 6, kata)
hasil = list(map(lambda x: x.upper(), kata_panjang))

print(hasil)