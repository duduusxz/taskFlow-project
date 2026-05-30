const inputTarefa = document.getElementById("inputTarefa");
const dataTarefa = document.getElementById("dataTarefa");
const prioridadeTarefa = document.getElementById("prioridadeTarefa");

const tarefasPendentes = document.getElementById("tarefasPendentes");
const tarefasConcluidas = document.getElementById("tarefasConcluidas");

const vazioPendentes = document.getElementById("vazioPendentes");
const vazioConcluidas = document.getElementById("vazioConcluidas");

const pesquisaTarefa = document.getElementById("pesquisaTarefa");

const botaoTema = document.getElementById("botaoTema");

const totalTarefas = document.getElementById("totalTarefas");
const quantidadePendentes = document.getElementById("quantidadePendentes");
const quantidadeConcluidas = document.getElementById("quantidadeConcluidas");

const barraProgresso = document.getElementById("barraProgresso");
const textoProgresso = document.getElementById("textoProgresso");

let filtro = "todas";

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

const temaSalvo = localStorage.getItem("tema");

if(temaSalvo === "dark"){
  document.body.classList.add("dark-mode");
  botaoTema.innerText = "LightMode";
}

function salvarTarefas(){
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function renderizarTarefas(){

  tarefasPendentes.innerHTML = "";
  tarefasConcluidas.innerHTML = "";

  const pesquisa = pesquisaTarefa.value.toLowerCase();

  let tarefasFiltradas = tarefas.filter(tarefa =>
    tarefa.texto.toLowerCase().includes(pesquisa)
  );

  if(filtro === "pendentes"){
    tarefasFiltradas = tarefasFiltradas.filter(
      tarefa => !tarefa.concluida
    );
  }

  if(filtro === "concluidas"){
    tarefasFiltradas = tarefasFiltradas.filter(
      tarefa => tarefa.concluida
    );
  }

  tarefasFiltradas.forEach((tarefa, index) => {

    const li = document.createElement("li");

    li.classList.add("tarefa");

    if(tarefa.concluida){
      li.classList.add("tarefaConcluida");
    }

    const hoje = new Date()
      .toISOString()
      .split("T")[0];

    if(
      tarefa.data &&
      tarefa.data < hoje &&
      !tarefa.concluida
    ){
      li.classList.add("atrasada");
    }

    let classePrioridade = "";

    if(tarefa.prioridade === "Alta"){
      classePrioridade = "alta";
    }

    if(tarefa.prioridade === "Média"){
      classePrioridade = "media";
    }

    if(tarefa.prioridade === "Baixa"){
      classePrioridade = "baixa";
    }

    li.innerHTML = `
      <div class="infoTarefa">

        <span>${tarefa.texto}</span>

        <small>
           ${tarefa.data || "Sem data"}
        </small>

        <small>
          Criada em: ${tarefa.criadaEm}
        </small>

        <div class="prioridade ${classePrioridade}">
          ${tarefa.prioridade}
        </div>

      </div>

      <div class="botoesTarefa">

        <button 
          class="botaoEditar"
          onclick="editarTarefa(${index})"
        >
          ✏
        </button>

        <button 
          class="botaoConcluir"
          onclick="concluirTarefa(${index})"
        >
          ✔
        </button>

        <button 
          class="botaoDeletar"
          onclick="deletarTarefa(${index})"
        >
          🗑
        </button>

      </div>
    `;

    if(tarefa.concluida){
      tarefasConcluidas.appendChild(li);
    }else{
      tarefasPendentes.appendChild(li);
    }

  });

  atualizarEstatisticas();

  vazioPendentes.style.display =
    tarefasPendentes.children.length === 0
    ? "block"
    : "none";

  vazioConcluidas.style.display =
    tarefasConcluidas.children.length === 0
    ? "block"
    : "none";

  salvarTarefas();
}

function adicionarTarefa(){

  const texto = inputTarefa.value.trim();

  if(texto === ""){
    alert("Digite uma tarefa.");
    return;
  }

  const agora = new Date();

  tarefas.push({
    texto,
    data: dataTarefa.value,
    prioridade: prioridadeTarefa.value,
    concluida: false,
    criadaEm: agora.toLocaleString("pt-BR")
  });

  inputTarefa.value = "";
  dataTarefa.value = "";

  renderizarTarefas();
}

function concluirTarefa(index){

  tarefas[index].concluida =
    !tarefas[index].concluida;

  renderizarTarefas();
}

function deletarTarefa(index){

  tarefas.splice(index, 1);

  renderizarTarefas();
}

function editarTarefa(index){

  const novaTarefa = prompt(
    "Editar tarefa:",
    tarefas[index].texto
  );

  if(
    novaTarefa &&
    novaTarefa.trim() !== ""
  ){

    tarefas[index].texto = novaTarefa;

    renderizarTarefas();
  }
}

function filtrarTarefas(tipo){

  filtro = tipo;

  renderizarTarefas();
}

function limparConcluidas(){

  tarefas = tarefas.filter(
    tarefa => !tarefa.concluida
  );

  renderizarTarefas();
}

function atualizarEstatisticas(){

  const total = tarefas.length;

  const concluidas =
    tarefas.filter(
      tarefa => tarefa.concluida
    ).length;

  const pendentes = total - concluidas;

  totalTarefas.innerText = total;

  quantidadeConcluidas.innerText =
    concluidas;

  quantidadePendentes.innerText =
    pendentes;

  const porcentagem =
    total === 0
    ? 0
    : Math.round(
        (concluidas / total) * 100
      );

  barraProgresso.style.width =
    `${porcentagem}%`;

  textoProgresso.innerText =
    `${porcentagem}% concluído`;
}

botaoTema.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

  if(
    document.body.classList.contains(
      "dark-mode"
    )
  ){

    localStorage.setItem("tema", "dark");

    botaoTema.innerText = "LightMode";

  }else{

    localStorage.setItem("tema", "light");

    botaoTema.innerText = "DarkMode";
  }

});

pesquisaTarefa.addEventListener(
  "input",
  renderizarTarefas
);

renderizarTarefas();