nilai = [70, 85, 40, 90, 60, 55, 100]

nilai_lulus = list(filter(lambda x: x >= 60, nilai))

def tentukan_grade(n):
    if 85 <= n <= 100:
        return "A"
    elif 70 <= n <= 84:
        return "B"
    elif 60 <= n <= 69:
        return "C"

hasil_grade = list(map(tentukan_grade, nilai_lulus))

print("Hasil Grade : ", hasil_grade)