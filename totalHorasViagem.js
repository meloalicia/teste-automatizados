const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Quantos dias dura a viagem? ', (diasInput) => {
  rl.question('Quantas horas além dos dias? ', (horasInput) => {
    const dias = parseInt(diasInput);
    const horas = parseInt(horasInput);

    if (isNaN(dias) || isNaN(horas)) {
      console.log('Por favor, insira números válidos.');
    } else {
      const totalHoras = (dias * 24) + horas;
      console.log(`A viagem dura um total de ${totalHoras} horas.`);
    }
    
    rl.close();
  });
});
