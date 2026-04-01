const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.onclick = () => {
    menu.style.display = menu.style.display === "flex" ? "none" : "flex";
};

function scrollParaProdutos() {
    document.getElementById("produtos").scrollIntoView({
        behavior: "smooth"
    });
}

function irParaPagamento(produto) {
    localStorage.setItem("produto", produto);
    window.location.href = "pagamento.html";
}