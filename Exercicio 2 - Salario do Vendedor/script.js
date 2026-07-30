const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

btnCalcular.addEventListener("click", () => {
  const salarioFixo = parseFloat(document.getElementById("salarioFixo").value);
  const comissaoCarro = parseFloat(document.getElementById("comissaoCarro").value);
  const numCarros = parseFloat(document.getElementById("numCarros").value);
  const totalVendas = parseFloat(document.getElementById("totalVendas").value);

  const percentualVendas = 0.05;

  const comissaoPorCarros = comissaoCarro * numCarros;
  const comissaoPorVendas = totalVendas * percentualVendas;

  const salarioFinal = salarioFixo + comissaoPorCarros + comissaoPorVendas;

  resultado.textContent = `Salário final do vendedor: R$ ${salarioFinal.toFixed(2)}`;
});
