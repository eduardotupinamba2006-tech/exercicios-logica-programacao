const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");
const conta = document.getElementById("conta");

btnCalcular.addEventListener("click", () => {
  let soma = 0;
  const pares = [];

  for (let i = 1; i <= 500; i++) {
    if (i % 2 === 0) {
      soma += i;
      pares.push(i);
    }
  }

  resultado.textContent = `Somatório dos pares de 1 a 500: ${soma}`;
  conta.textContent = `Conta: ${pares.join(" + ")} = ${soma}`;
});
