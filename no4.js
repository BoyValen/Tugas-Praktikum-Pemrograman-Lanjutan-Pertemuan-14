const suhu = [30.1, 30.3, 30.2, 30.6, 30.5, 30.4];

const avg3 = [];

for (let i = 0; i < suhu.length - 2; i++) {
    const jendela = suhu.slice(i, i + 3);
    const rataRata = jendela.reduce((sum, x) => sum + x, 0) / 3;
    avg3.push(Math.round(rataRata * 100) / 100);
}

console.log("avg3 =", avg3);