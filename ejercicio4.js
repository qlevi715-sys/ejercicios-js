const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa el número de habitación: ", (num) => {
  let habitacion = parseInt(num);

  if (!isNaN(habitacion) && habitacion > 0) {
    let piso = Math.ceil(habitacion / 10); 
    console.log(` La habitación ${habitacion} está en el piso ${piso}`);
  } else {
    console.log("Por favor, ingresa un número de habitación válido (mayor que 0).");
  }

  rl.close();
});
