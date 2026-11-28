import "./App.css";
import Header from "./components/header/";
import NameUser from "./components/name-user";
import Contador from "./components/contador";
import { useState } from "react";

function App() {
  const [contadorPai, setContadorPai] = useState(0);

  let nome1 = "Samuel";

  function aumentarContador() {
    setContadorPai(contadorPai + 1);
  }

  return (
    <>
      <Header />
      <NameUser name={nome1} />

      <Contador contador={contadorPai} setContador={aumentarContador} />

      <Contador contador={contadorPai} setContador={aumentarContador} />
    </>
  );
}

export default App;
