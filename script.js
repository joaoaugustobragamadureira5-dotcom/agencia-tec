function buscar() {
  console.log("Botão buscar clicado");

  fetch("http://localhost:3000/pacotes")
    .then(response => response.json())
    .then(dados => {
      console.log("Dados recebidos:", dados);

      const resultado = document.getElementById("resultado");
      resultado.innerHTML = "";

      dados.forEach(pacote => {
        const div = document.createElement("div");
        div.innerHTML = `
          <h3>${pacote.destino}</h3>
          <p>Preço: R$ ${pacote.preco}</p>
          <hr>
        `;
        resultado.appendChild(div);
      });
    })
    .catch(erro => {
      console.error("Erro:", erro);
      alert("Erro ao buscar pacotes");
    });
}
