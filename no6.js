const kata = ["saya", "belajar", "struktur", "data", "fungsional"];

const kataPanjang = kata.filter(x => x.length >= 6);

const hasil = kataPanjang.map(x => x.toUpperCase());

console.log(hasil);