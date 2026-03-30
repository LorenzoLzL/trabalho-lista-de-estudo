// Lista de disciplinas
let disciplinas = JSON.parse(localStorage.getItem("disciplinas")) || [];
let selecionado = null;

// Salvar
function salvar() {
  localStorage.setItem("disciplinas", JSON.stringify(disciplinas));
}

// Adicionar disciplina
document.getElementById("btnAdicionar").addEventListener("click", () => {
  const nome = document.getElementById("nome").value;
  const professor = document.getElementById("professor").value;
  const carga = document.getElementById("carga").value;
  const area = document.getElementById("area").value;

  if (!nome || !professor || !carga || !area) {
    alert("Preencha todos os campos!");
    return;
  }

  disciplinas.push({
    nome,
    professor,
    carga: Number(carga),
    area,
    horas: 0
  });

  document.getElementById("nome").value = "";
  document.getElementById("professor").value = "";
  document.getElementById("carga").value = "";
  document.getElementById("area").value = "";

  salvar();
  render();
});

// Registrar horas
document.getElementById("btnRegistrar").addEventListener("click", () => {
  const horas = Number(document.getElementById("horas").value);

  if (selecionado === null || !horas) {
    alert("Selecione uma disciplina e informe as horas!");
    return;
  }

  disciplinas[selecionado].horas += horas;

  document.getElementById("horas").value = "";

  salvar();
  render();
});

// Render
function render() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  if (disciplinas.length === 0) {
    const msg = document.createElement("p");
    msg.textContent = "Nenhuma disciplina cadastrada";
    lista.appendChild(msg);
    return;
  }

  disciplinas.forEach((d, index) => {

    const div = document.createElement("div");
    div.className = "disciplina";

    div.addEventListener("click", () => {
      selecionado = index;
    });

    const nome = document.createElement("h3");
    nome.textContent = d.nome;

    const prof = document.createElement("p");
    prof.textContent = "Professor: " + d.professor;

    const carga = document.createElement("p");
    carga.textContent = "Carga: " + d.carga + "h";

    const area = document.createElement("p");
    area.textContent = "Área: " + d.area;

    const horas = document.createElement("p");
    horas.textContent = "Estudado: " + d.horas + "h";

    // Progresso %
    const porcentagem = Math.min((d.horas / d.carga) * 100, 100);

    const progresso = document.createElement("div");
    progresso.className = "progresso";

    const barra = document.createElement("div");
    barra.className = "barra";
    barra.style.width = porcentagem + "%";

    progresso.appendChild(barra);

    // Botões
    const actions = document.createElement("div");
    actions.className = "actions";

    const btnE = document.createElement("button");
    btnE.textContent = "✏";
    btnE.addEventListener("click", (e) => {
      e.stopPropagation();
      const novoNome = prompt("Nome:", d.nome);
      if (novoNome) {
        d.nome = novoNome;
        salvar();
        render();
      }
    });

    const btnX = document.createElement("button");
    btnX.textContent = "🗑";
    btnX.addEventListener("click", (e) => {
      e.stopPropagation();
      disciplinas.splice(index, 1);
      salvar();
      render();
    });

    actions.appendChild(btnE);
    actions.appendChild(btnX);

    div.appendChild(nome);
    div.appendChild(prof);
    div.appendChild(carga);
    div.appendChild(area);
    div.appendChild(horas);
    div.appendChild(progresso);
    div.appendChild(actions);

    lista.appendChild(div);
  });
}

// Inicializa
render();