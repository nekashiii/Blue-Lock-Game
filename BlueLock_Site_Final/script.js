
const botoes = document.querySelectorAll(".btn-plataforma");

botoes.forEach(botao => {
  botao.addEventListener("click", () => {
    const lista = botao.querySelector(".plataformas");
    lista.classList.toggle("ativo");
  });
});
