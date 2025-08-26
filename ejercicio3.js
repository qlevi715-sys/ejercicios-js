const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let precios = [30, 52, 35, 1, 12, -3];

let precioMasBajo = Math.min(...precios);
let precioMasAlto = Math.max(...precios);

console.log(" Lista de precios:", precios);
console.log(` El precio más barato es: ${precioMasBajo}`);
console.log(` El precio más caro es: ${precioMasAlto}`);

rl.close();
