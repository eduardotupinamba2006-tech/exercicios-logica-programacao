const camposNomes = document.getElementById("camposNomes");
const btnOrdenar = document.getElementById("btnOrdenar");
const listaNomes = document.getElementById("listaNomes");
const btnPesquisar = document.getElementById("btnPesquisar");
const resultadoPesquisa = document.getElementById("resultadoPesquisa");

const TOTAL_NOMES = 20;
let vetorNomes = [];

for (let i = 1; i <= TOTAL_NOMES; i++) {
  const input = document.createElement("input");
  input.type = "text";
  input.id = `nome${i}`;
  input.placeholder = `Nome ${i}`;
  camposNomes.appendChild(input);
  camposNomes.appendChild(document.createElement("br"));
}

btnOrdenar.addEventListener("click", () => {
  vetorNomes = [];

  for (let i = 1; i <= TOTAL_NOMES; i++) {
    vetorNomes.push(document.getElementById(`nome${i}`).value);
  }

  vetorNomes.sort((a, b) => a.localeCompare(b));

  listaNomes.innerHTML = "";
  vetorNomes.forEach((nome) => {
    const item = document.createElement("li");
    item.textContent = nome;
    listaNomes.appendChild(item);
  });
});

btnPesquisar.addEventListener("click", () => {
  const nomePesquisa = document.getElementById("nomePesquisa").value;
  const indice = vetorNomes.indexOf(nomePesquisa);

  if (indice !== -1) {
    resultadoPesquisa.textContent = `Nome encontrado no índice: ${indice + 1}`;
  } else {
    resultadoPesquisa.textContent = "Nome não encontrado no vetor.";
  }
});
