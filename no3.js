const absen = ["Ali", "Budi", "Cici", "Ali", "Dedi", "Budi", "Euis"];

const unik = [];

const double = [];

const count = {};

absen.forEach(nama => {
    count[nama] = (count[nama] || 0) + 1;
});

for (const nama in count) {
    if (count[nama] === 1) {
        unik.push(nama);
    } else {
        double.push(nama);
    }
}

console.log("unik =", unik);
console.log("duplikat =", double);