const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");
const campoAnoAtual = document.getElementById("anoAtual");

campoAnoAtual.value = new Date().getFullYear();

btnCalcular.addEventListener("click", () => {
  const codigo = document.getElementById("codigo").value;
  const anoNascimento = parseInt(document.getElementById("anoNascimento").value);
  const anoIngresso = parseInt(document.getElementById("anoIngresso").value);
  const anoAtual = parseInt(campoAnoAtual.value);

  const idade = anoAtual - anoNascimento;
  const tempoTrabalho = anoAtual - anoIngresso;

  const podeAposentar =
    idade >= 65 ||
    tempoTrabalho >= 30 ||
    (idade >= 60 && tempoTrabalho >= 25);

  const mensagem = podeAposentar ? "Requerer aposentadoria" : "Não requerer";

  resultado.textContent =
    `Empregado ${codigo}: idade ${idade} anos, tempo de trabalho ${tempoTrabalho} anos. ${mensagem}`;
});
