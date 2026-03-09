import './Prato.css';

function Prato() {
  const pratos = ['Parmeggiana', 'Bife a Cavalo', 'Lasanha'];

  return (
    <div className="cardapio-pratos">
      <h3 className="titulo-secao">Pratos Principais</h3>
      <div className="lista-pratos">
        {pratos.map((prato, index) => (
          <div key={index} className="prato-card">
            <span className="prato-nome">{prato}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Prato;