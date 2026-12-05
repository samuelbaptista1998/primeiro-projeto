interface produtoProps {
  produto: {
    nomeProduto: string;
    precoProduto: number;
    emEstoque: boolean;
  };
}
function Produto({ produto }: produtoProps) {
  return (
    <div>
      <h1>Produtos</h1>

      <h3>{produto.nomeProduto}</h3>
      <p>Preço: R$ {produto.precoProduto}</p>
      <p>{produto.emEstoque ? "Em estoque!" : "Sem Estoque!"}</p>

      <button>Add ao carrinho</button>
    </div>
  );
}
export default Produto;
