const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Numero aleatorio...");

let numeroAleatorio = Math.floor(Math.random() * 30); 
// Math.random() genera un número entre 0 y 1 (excluyendo 1).
// Lo multiplicamos por 30 → [0, 29.999..]
// Math.floor redondea hacia abajo → [0, 29]

console.log(`El número ganador es: ${numeroAleatorio}`);

rl.close();
