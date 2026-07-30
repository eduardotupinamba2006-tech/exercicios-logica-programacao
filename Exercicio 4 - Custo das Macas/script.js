const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

btnCalcular.addEventListener("click", () => {
  const numMacas = parseInt(document.getElementById("numMacas").value);

  const precoUnitario = numMacas < 12 ? 1.30 : 1.00;
  const custoTotal = numMacas * precoUnitario;

  resultado.textContent = `Custo total da compra: R$ ${custoTotal.toFixed(2)}`;
});
