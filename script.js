// objetos

const produto = {
    // chave: valor, -> caracteristica: valor;
    nome: 'Mouse Gamer',
    preco: 89.90,
    categoria: 'Informática'
}

console.log(produto);
console.log(produto.preco);

// array
const nomes = ['Laura', 'Bruce', 'Giovanna'];

console.log(nomes[2]);

const produtos = [
    {
        nome: 'Teclado Mecânico',
        preco: 199.90,
        categoria: 'Informática'
    },
    {
        nome: 'Cadeira Mecânico',
        preco: 899.90,
        categoria: 'Móveis'
    },
    {
        nome: 'Monitor 24"',
        preco: 749.90,
        categoria: 'Informática'
    }
]

produtos.forEach((produto) => {
    console.log(produto.nome);
});

produtos.forEach((produto) => {
    console.log(`${produto.nome} - R$${produto.preco.toFixed(2)}`);
});

// DOM - Document Object Model

// const listaProdutos = document.createElement("div");
// const listaProdutos = document.addEventListener("click", () => {});
const listaProdutos = document.getElementById("lista-produtos");
// const listaProdutos = document.getElementsByClassName("classe");
// const listaProdutos = document.querySelector("p #id .class");
// const listaProdutos = document.querySelectorAll("p #id .class");
// const listaProdutos = document.getElementsByTagName("div");

produtos.forEach((produto) => {
    listaProdutos.innerHTML += `
        <div class='card'>
            <h2>${produto.nome}</h2>
            <p><strong>Preço: </strong>R$ ${produto.preco.toFixed(2)}</p>
            <p><strong>Categoria: </strong>${produto.categoria}</p>
        </div>
    `;
});