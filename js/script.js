const conteudo = document.getElementById("conteudo");

// Categorias
const categorias = [
  { nome: "Batom", imagem: "https://images.unsplash.com/photo-1585386959984-a4155224a1f1" },
  { nome: "Base", imagem: "https://images.unsplash.com/photo-1596462502278-27bfdc403348" },
  { nome: "Sombras", imagem: "https://images.unsplash.com/photo-1583001809873-a128495da465" }
];

// Produtos
const produtos = {
  Batom: [
    { nome: "Batom MAC", preco: 79.9, imagem: "https://images.unsplash.com/photo-1585386959984-a4155224a1f1" },
    { nome: "Batom Maybelline", preco: 39.9, imagem: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519" }
  ],
  Base: [
    { nome: "Base Fenty", preco: 129.9, imagem: "https://images.unsplash.com/photo-1596462502278-27bfdc403348" },
    { nome: "Base Vult", preco: 49.9, imagem: "https://images.unsplash.com/photo-1596704017254-9752f2c2b9a5" }
  ],
  Sombras: [
    { nome: "Paleta Ruby Rose", preco: 59.9, imagem: "https://images.unsplash.com/photo-1583001809873-a128495da465" },
    { nome: "Paleta Huda Beauty", preco: 199.9, imagem: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796" }
  ]
};

// Mostrar categorias
function mostrarCategorias() {
  conteudo.innerHTML = "";

  categorias.forEach(cat => {
    conteudo.innerHTML += `
      <div class="card" onclick="abrirCategoria('${cat.nome}')">
        <img src="${cat.imagem}">
        <h3>${cat.nome}</h3>
      </div>
    `;
  });
}

// Abrir categoria
function abrirCategoria(nome) {
  conteudo.innerHTML = `<button class="botao-voltar" onclick="mostrarCategorias()">⬅ Voltar</button>`;

  produtos[nome].forEach(prod => {
    conteudo.innerHTML += `
      <div class="card">
        <img src="${prod.imagem}">
        <h3>${prod.nome}</h3>
        <p class="preco">R$ ${prod.preco.toFixed(2)}</p>
      </div>
    `;
  });
}

// Iniciar
mostrarCategorias();