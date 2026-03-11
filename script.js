const formCadastro = document.getElementById("formulario");
const apiURL = "http://localhost:5226/api/Funcionarios";
const apiURLDepartamentos = "http://localhost:5226/api/Departamentos";
const divCards = document.getElementById("cards");

async function buscarDepartamento() {
  try {
    const resposta = await fetch(apiURLDepartamentos);
    const dados = await resposta.json();

    const selectdepartamentos = document.getElementById("departamentos");
    //unica linha opicional//
    selectdepartamentos.innerHTML =
      "<option value = ''>Selecione um departamento</option>";
    dados.forEach((dado) => {
      const option = document.createElement("option");
      option.value = dado.id;
      option.textContent = dado.nome;
      selectdepartamentos.appendChild(option);
    });

    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }
  } catch (error) {
    console.log("Erro ao buscar os dados:", error);
  }
}

async function buscarFuncionarios() {
  try {
    divCards.innerHTML = "";
    const resposta = await fetch(apiURL);
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }
    const dados = await resposta.json();

    dados.forEach((dado) => {
      //criar elementos HTML para exibir os dados

      let div = document.createElement("div");
      div.innerHTML = `<h2>${dado.nome}</h2>
                             <p>Salario: ${dado.salario}</p>
                             <p>Departamento:${dado.nomeDepartamento}</p>`;

      divCards.appendChild(div);
    });
  } catch (error) {
    console.log("Erro ao buscar os dados:", error);
  }
}

async function cadastrarFuncionario(event) {
  event.preventDefault();
  const nome = document.getElementById("funcionario").value;
  const salario = document.getElementById("salario").value;
  try {
    const resposta = await fetch(apiURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nome: nome,
        salario: salario,
        departamentoId: 1,
      }),
    });
    console.log("Resposta da API: ", resposta);
    if (!resposta.ok) {
      throw new Error("Erro ao cadastrar o departamento");
    }
    //const dados = await resposta.json();
    // console.log("departamento cadastrado com sucesso:", dados);
    formCadastro.reset();
    await buscarDepartamento();
  } catch (error) {
    console.log("Erro ao cadastrar o departamento: ", error);
  }
}
formCadastro.addEventListener("submit", cadastrarFuncionario);

buscarDepartamento();
buscarFuncionarios()