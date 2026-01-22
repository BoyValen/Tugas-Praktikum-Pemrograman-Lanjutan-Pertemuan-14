const items = [
    ["mie", 15000],
    ["susu", 22000],
    ["roti", 12000],
    ["telur", 18000]
];

const itemLolos = items.filter(x => x[1] >= 15000);
const hargaDiskon = itemLolos.map(x => x[1] * 0.9);
const totalBayar = hargaDiskon.reduce((sum, x) => sum + x, 0);

console.log(totalBayar);