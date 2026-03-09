import "./Botao.css";
import { useState } from "react";

function Botao() {
  const [contador, setContador] = useState(0);

  return (
    <div className="contador-container">
      <p className="valor-texto">
        Valor atual: <strong>{contador}</strong>
      </p>

      <div className="botoes-flex">

        <button className="btn-custom" onClick={() => setContador(contador + 1)}>
          Aumentar +1
        </button>

        <button className="btn-decrementar" onClick={() => setContador(contador - 1)}>
          Diminuir -1
        </button>


        <button className="btn-reset" onClick={() => setContador(0)}>
          Resetar
        </button>
      </div>
    </div>
  );
}

export default Botao;