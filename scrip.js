// 1. Pegando elementos do HTML
const inputPedido = document.getElementById("inputPedido");
const btnAdicionar = document.getElementById("btnAdicionar");
const listaPedidos = document.getElementById("listaPedidos");
const btnAtender = document.getElementById("btnAtender");
const pedidoAtual = document.getElementById("pedidoAtual");

// 2. Função para adicionar pedido
function adicionarPedido() {
    const texto = inputPedido.value.trim();

    // DESAFIO 5: Não permitir vazio
    if (texto === "") {
        return;
    }

    // 3. Criar <li>
    const li = document.createElement("li");

    // Texto do pedido
    const span = document.createElement("span");
    span.innerText = texto;

    // DESAFIO 3: Marcar como pronto
    span.addEventListener("click", () => {
        span.style.textDecoration =
            span.style.textDecoration === "line-through"
                ? "none"
                : "line-through";
    });

    // DESAFIO 2: Botão remover
    const btnRemover = document.createElement("button");
    btnRemover.innerText = "❌";

    btnRemover.addEventListener("click", () => {
        li.remove();
    });

    // Montando o item
    li.appendChild(span);
    li.appendChild(btnRemover);

    // 4. Adicionar na lista
    listaPedidos.appendChild(li);

    // Limpar input
    inputPedido.value = "";
}

// Evento do botão adicionar
btnAdicionar.addEventListener("click", adicionarPedido);

// DESAFIO 4: Atender próximo pedido
btnAtender.addEventListener("click", () => {
    const primeiro = listaPedidos.firstElementChild;

    if (!primeiro) {
        pedidoAtual.innerText = "Nenhum pedido na fila";
        return;
    }

    const texto = primeiro.querySelector("span").innerText;

    // Mostrar pedido atual
    pedidoAtual.innerText = "Atendendo: " + texto;

    // Remover da lista
    primeiro.remove();
});