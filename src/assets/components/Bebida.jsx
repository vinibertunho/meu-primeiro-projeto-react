import './Bebida.css';

function Bebida() {
    const bebidas = [
        { id: 1, nome: 'Litrão', preco: '8,00' },
        {id: 2, nome: 'Coca-Cola', preco: '10,99' },
        {id: 3, nome: 'Suco de Goiaba da Fruta', preco: '5,99' }
    ];

   return (
        <ul className="menu-lista">
            {bebidas.map((item, index) => (
                <li key={index} className="menu-item">
                    <span className="nome">{item.nome}</span>
                    <span className="linha-pontilhada"></span>
                    <span className="preco">R$ {item.preco}</span>
                </li>
            ))}
        </ul>
    )
}

export default Bebida;