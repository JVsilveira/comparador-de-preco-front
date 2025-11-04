import './App.css';

function App() {
  return (
    <div className="App">
     <div className="SearchBox">
      <input type="text" placeholder="Digite o produto que deseja buscar..." />
      <button>Buscar</button>
     </div>
     <div className="resultsBox">
      {/* Resultados da busca serão exibidos aqui */}
     </div>
    </div>
  );
}

export default App;
