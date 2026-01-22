items = [
    ("mie", 15000),
    ("susu", 22000),
    ("roti", 12000),
    ("telur", 18000)
]

item_lolos = filter(lambda x: x[1] >= 15000, items)
harga_diskon = map(lambda x: x[1] * 0.9, item_lolos)
total_bayar = sum(harga_diskon)

print(total_bayar)