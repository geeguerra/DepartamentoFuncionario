const formCadastro = document.getElementById("form-departamento");
const apiURLDepartamentos = "http://localhost:5226/api/Departamentos";
const divCards = document.getElementById("cardsDepartamentos");

async function buscarDepartamento() {
  try {
    divCards.innerHTML = "";
    const resposta = await fetch(apiURLDepartamentos);
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }
    const dados = await resposta.json();

    dados.forEach((dado) => {
      //criar elementos HTML para exibir os dados

      let div = document.createElement("div");
      div.innerHTML = `<h2>${dado.nome}</h2>
                             <p>Funcionários: ${dado.totalFuncionarios}</p>`;

      divCards.appendChild(div);
    });
  } catch (error) {
    console.log("Erro ao buscar os dados:", error);
  }
}

async function cadastrarDepartamento(event) {
  event.preventDefault();
  const nome = document.getElementById("nomeDepartamento").value;
  try {
    const resposta = await fetch(apiURLDepartamentos, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nome: nome,
      }),
    });

        if (!resposta.ok) {
            throw new Error("Erro ao cadastrar departamento");
        }

        formDepartamento.reset();

        buscarDepartamento();

    } catch (erro) {

        console.log("Erro:", erro);

    }

}

formCadastro.addEventListener("submit", cadastrarDepartamento);

buscarDepartamento();