import React, { useState } from "react"
import axios from "axios"
import "./App.css"

function App() {
  const [query, setQuery] = useState("")
  const [resultados, setResultados] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

const buscarProdutos = async () => {
  if (!query.trim()) return
  setLoading(true)
  setError(null)

  try {
    const response = await axios.get(`http://localhost:8000/products?query=${query}`)
    const data = response.data

    // Junta todos os produtos em um único array
    const todosProdutos = [
      ...(data.kabum || []),
      ...(data.terabyte || [])
    ]

    // Filtra e ordena
    const filtrados = todosProdutos
      .filter((p) =>
        p.title.toLowerCase().includes(query.trim().toLowerCase())
      )
      .sort((a, b) => a.current_price - b.current_price)

    setResultados(filtrados)
  } catch (err) {
    console.error(err)
    setError("Erro ao buscar produtos. Verifique se o servidor está ativo.")
  } finally {
    setLoading(false)
  }
}

  const handleSubmit = (e) => {
    e.preventDefault()
    buscarProdutos()
  }

  return (
    <div className="App">
      <form className="SearchBox" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Digite o produto que deseja buscar..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Buscar</button>
      </form>

      <div className="resultsBox">
        {loading && <p className="status">Carregando resultados...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && resultados.length > 0 && (
          <div className="grid-resultados">
            {resultados.map((produto) => (
              <div key={produto.id} className="card-produto">
                <img
                  src={produto.image}
                  alt={produto.title}
                  className="img-produto"
                />
                <h2 className="titulo-produto">{produto.title}</h2>
                <p className="preco">R$ {produto.current_price.toFixed(2)}</p>

                {produto.target_price && (
                  <p className="preco-alvo">
                    Alvo: R$ {produto.target_price.toFixed(2)}
                  </p>
                )}

                <a
                  href={produto.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link"
                >
                  Ver Produto
                </a>
              </div>
            ))}
          </div>
        )}

        {!loading && resultados.length === 0 && !error && (
          <p className="status">Nenhum resultado encontrado.</p>
        )}
      </div>
    </div>
  )
}

export default App
