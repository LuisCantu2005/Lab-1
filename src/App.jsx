import HolaMundo from './components/HolaMundo';
import ComponenteVariables from './components/ComponenteVariables';
import ComponenteBancos from './components/ComponenteBancos';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Lab 1 - Primer React</h1>
      </header>
      
      <main className="app-main">
        <section className="componente-section">
          <h2>Componente 1: Hola Mundo</h2>
          <div className="componente-box">
            <HolaMundo />
          </div>
        </section>

        <section className="componente-section">
          <h2>Componente 2: Con Variables</h2>
          <div className="componente-box">
            <ComponenteVariables />
          </div>
        </section>

        <section className="componente-section">
          <h2>Componente 3: Con Importación (bancos.js)</h2>
          <div className="componente-box">
            <ComponenteBancos />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
