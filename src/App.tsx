import "./App.css";
import Header from "./components/header/";
import NameUser from "./components/name-user";
import Contador from "./components/contador";
import ProdutoComponent from "./components/produto";
import { useState } from "react";

function App() {
  const [contadorPai, setContadorPai] = useState(0);

  let nome1 = "Samuel";

  function aumentarContador() {
    setContadorPai(contadorPai + 1);
  }

  const produto1 = {
    nomeProduto: "Iphone 17 Pro max",
    precoProduto: 10000,
    emEstoque: true,
  };

  const produto2 = {
    nomeProduto: "Iphone 18 Pro max",
    precoProduto: 15000,
    emEstoque: false,
  };

  return (
    <>
      <Header />
      <NameUser name={nome1} />

      <Contador contador={contadorPai} setContador={aumentarContador} />

      <Contador contador={contadorPai} setContador={aumentarContador} />

      <h1>Produtos</h1>

      <ProdutoComponent produto={produto1} />
      <ProdutoComponent produto={produto2} />
    </>
  );
}

export default App;
