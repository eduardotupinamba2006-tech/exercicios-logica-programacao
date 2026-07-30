const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

btnCalcular.addEventListener("click", () => {
  const horaInicio = parseInt(document.getElementById("horaInicio").value);
  const horaFim = parseInt(document.getElementById("horaFim").value);

  if (horaInicio === horaFim) {
    resultado.textContent = "Horas iguais: a duração pode ser 0 ou 24 hora(s)";
  } else {
    let duracao;
    if (horaFim > horaInicio) {
      duracao = horaFim - horaInicio;
    } else {
      duracao = (24 - horaInicio) + horaFim;
    }

    resultado.textContent = `Duração do jogo: ${duracao} hora(s)`;
  }
});
