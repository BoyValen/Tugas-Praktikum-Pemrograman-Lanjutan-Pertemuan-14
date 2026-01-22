suhu = [30.1, 30.3, 30.2, 30.6, 30.5, 30.4]

avg3 = []

for i in range(len(suhu) - 2):
    jendela = suhu[i:i+3]
    rata_rata = sum(jendela) / 3
    avg3.append(round(rata_rata, 2))

print("avg3 = ", avg3)