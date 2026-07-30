const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

btnCalcular.addEventListener("click", () => {
  const custoFabrica = parseFloat(document.getElementById("custoFabrica").value);

  const percentualDistribuidor = 0.28;
  const percentualImpostos = 0.45;

  const valorDistribuidor = custoFabrica * percentualDistribuidor;
  const valorImpostos = custoFabrica * percentualImpostos;

  const custoFinal = custoFabrica + valorDistribuidor + valorImpostos;

  resultado.textContent = `Custo final ao consumidor: R$ ${custoFinal.toFixed(2)}`;
});
