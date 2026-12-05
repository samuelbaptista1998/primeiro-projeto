interface produtoProps {
  produto: {
    nomeProduto: string;
    precoProduto: number;
    emEstoque: boolean;
  };
}
function ProdutoComponent({ produto }: produtoProps) {
  return (
    <div>
      <h3>{produto.nomeProduto}</h3>
      <p>Preço: R$ {produto.precoProduto}</p>
      <p>{produto.emEstoque ? "Em estoque!" : "Sem Estoque!"}</p>

      <button>Add ao carrinho</button>
    </div>
  );
}
export default ProdutoComponent;
