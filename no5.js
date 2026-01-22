const kelompokA = ["A1", "A2", "A3"];

const kelompokB = ["B1", "B2", "B3", "B4"];

const jadwal = [];

const panjangMin = Math.min(kelompokA.length, kelompokB.length);

for (let i = 0; i < panjangMin; i++) {
    jadwal.push(kelompokA[i]);
    jadwal.push(kelompokB[i]);
}

jadwal.push(...kelompokA.slice(panjangMin));
jadwal.push(...kelompokB.slice(panjangMin));

console.log(jadwal);