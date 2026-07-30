const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

btnCalcular.addEventListener("click", () => {
  const fahrenheit = parseFloat(document.getElementById("fahrenheit").value);

  const celsius = (fahrenheit - 32) * 5 / 9;

  resultado.textContent = `Temperatura em Celsius: ${celsius.toFixed(2)} °C`;
});
