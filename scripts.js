// Função para buscar endereço pelo CEP usando Fetch API
document.getElementById("cep").addEventListener("blur", function () {
  const cep = this.value.replace(/\D/g, ""); // remove caracteres não numéricos
  if (cep.length === 8) {
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then(response => response.json())
      .then(data => {
        if (!data.erro) {
          document.getElementById("rua").value = data.logradouro;
          document.getElementById("bairro").value = data.bairro;
          document.getElementById("cidade").value = data.localidade;
          document.getElementById("estado").value = data.uf;
        } else {
          alert("CEP não encontrado!");
        }
      })
      .catch(() => alert("Erro ao buscar CEP!"));
  }
});

// Função para salvar dados no localStorage
document.getElementById("cadastroForm").addEventListener("submit", function (e) {
  e.preventDefault(); // evita recarregar a página

  const dados = {
    nome: document.getElementById("nome").value,
    email: document.getElementById("email").value,
    cep: document.getElementById("cep").value,
    rua: document.getElementById("rua").value,
    bairro: document.getElementById("bairro").value,
    cidade: document.getElementById("cidade").value,
    estado: document.getElementById("estado").value
  };

  localStorage.setItem("cadastroUsuario", JSON.stringify(dados));
  alert("Dados salvos com sucesso!");
});

// Função para restaurar dados ao carregar a página
window.addEventListener("load", function () {
  const dadosSalvos = localStorage.getItem("cadastroUsuario");
  if (dadosSalvos) {
    const dados = JSON.parse(dadosSalvos);
    document.getElementById("nome").value = dados.nome;
    document.getElementById("email").value = dados.email;
    document.getElementById("cep").value = dados.cep;
    document.getElementById("rua").value = dados.rua;
    document.getElementById("bairro").value = dados.bairro;
    document.getElementById("cidade").value = dados.cidade;
    document.getElementById("estado").value = dados.estado;
  }
});
