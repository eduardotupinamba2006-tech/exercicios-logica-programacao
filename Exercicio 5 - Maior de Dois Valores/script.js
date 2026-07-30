const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

btnCalcular.addEventListener("click", () => {
  const valor1 = parseFloat(document.getElementById("valor1").value);
  const valor2 = parseFloat(document.getElementById("valor2").value);

  if (valor1 === valor2) {
    resultado.textContent = `Os valores são iguais: ${valor1}`;
  } else {
    const maior = valor1 > valor2 ? valor1 : valor2;
    const qualValor = valor1 > valor2 ? "Valor 1" : "Valor 2";

    resultado.textContent = `O maior valor é: ${maior} (${qualValor})`;
  }
});
