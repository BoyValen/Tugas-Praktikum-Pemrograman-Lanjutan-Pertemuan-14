const nilai = [70, 85, 40, 90, 60, 55, 100];

const nilaiLulus = nilai.filter(x => x >= 60);

function tentukanGrade(n) {
    if (n >= 85 && n <= 100) return "A";
    else if (n >= 70 && n <= 84) return "B";
    else if (n >= 60 && n <= 69) return "C";
}

const hasilGrade = nilaiLulus.map(tentukanGrade);

console.log("Hasil Grade:", hasilGrade);