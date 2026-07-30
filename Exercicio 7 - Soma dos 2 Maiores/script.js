const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

btnCalcular.addEventListener("click", () => {
  const valor1 = parseFloat(parseFloat(document.getElementById("valor1").value).toFixed(2));
  const valor2 = parseFloat(parseFloat(document.getElementById("valor2").value).toFixed(2));
  const valor3 = parseFloat(parseFloat(document.getElementById("valor3").value).toFixed(2));

  const menor = Math.min(valor1, valor2, valor3);
  const somaDoisMaiores = (valor1 + valor2 + valor3) - menor;

  resultado.textContent = `Soma dos 2 maiores valores: ${somaDoisMaiores.toFixed(2)}`;
});
