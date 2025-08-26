const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa un número: ", (num) => {
  let numero = parseFloat(num);

  if (!isNaN(numero)) {
    let cuadrado = numero ** 2;
    let raiz = Math.sqrt(numero);

    console.log(`El cuadrado de ${numero} es: ${cuadrado}`);
    console.log(`La raíz cuadrada de ${numero} es: ${raiz}`);
  } else {
    console.log("Por favor, ingresa un número válido.");
  }

  rl.close();
});
