import Header from './assets/components/Header.jsx'
import Footer from './assets/components/Footer.jsx' 
import Botao from './assets/components/Botao.jsx' 
import Bebida from './assets/components/Bebida.jsx';

import './App.css';
import Prato from './assets/components/Prato.jsx';

function App() {
  return (
    <>
      <Header /> 
      
      <main className="content"> 
        <div className="App">
          <h1>Olá, mundo</h1>
          <p>Editando o App.js</p>
        </div>

        <div className="testanto">
          <h2>Nosso Cardápio</h2>
          <Prato />
          <Bebida /> 
        </div>

        <div className="contador-secao">
          <h2>Teste do Contador</h2>
          <Botao />
        </div>
      </main>

      <Footer /> 
    </>
  );
}

export default App;