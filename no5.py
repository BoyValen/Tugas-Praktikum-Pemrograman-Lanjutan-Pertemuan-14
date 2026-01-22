kelompokA = ["A1", "A2", "A3"]
kelompokB = ["B1", "B2", "B3", "B4"]

jadwal = []
panjang_min = min(len(kelompokA), len(kelompokB))

for i in range(panjang_min):
    jadwal.append(kelompokA[i])
    jadwal.append(kelompokB[i])

jadwal.extend(kelompokA[panjang_min:])
jadwal.extend(kelompokB[panjang_min:])

print(jadwal)