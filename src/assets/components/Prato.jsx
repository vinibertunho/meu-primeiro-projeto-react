import './Prato.css';

function Prato() {
  // Agora cada prato é um objeto com nome e preço
  const pratos = [
    { nome: 'Parmeggiana', preco: 45.90 },
    { nome: 'Bife a Cavalo', preco: 38.50 },
    { nome: 'Lasanha', preco: 42.00 }
  ];

  return (
    <div className="cardapio-pratos">
      <h3 className="titulo-secao">🍽️ Pratos Principais</h3>
      <ul className="lista-pratos">
        {pratos.map((item, index) => (
          <li key={index} className="prato-item">
            <span className="prato-nome">{item.nome}</span>
            {/* O toFixed(2) garante os dois zeros depois da vírgula */}
            <span className="prato-preco">R$ {item.preco.toFixed(2).replace('.', ',')}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Prato;