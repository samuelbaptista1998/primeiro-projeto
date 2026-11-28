interface contadorProps {
  contador: number;
  setContador: () => void;
}
function Contador({ contador, setContador }: contadorProps) {
  return (
    <div>
      <h2>{contador}</h2>

      <button onClick={setContador}>Aumentar contador</button>
    </div>
  );
}
export default Contador;
