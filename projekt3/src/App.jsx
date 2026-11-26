import { useEffect, useState } from 'react'

function App() {
  const [rowery, setRowery] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function wczytaj() {
      try {
        const odpowiedz = await fetch('/rowery.json')
        const dane = await odpowiedz.json()
        setRowery(dane)
      } catch (e) {
        setError(e.message)
      } finally {
        setIsLoading(false)
      }
    }

    wczytaj()
  }, [])

  if (isLoading) {
    return (
      <div className="container mt-4">
        <div className="spinner-border" role="status" />
        <span className="ms-2">Ładowanie...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{error}</div>
      </div>
    )
  }

  return (
    <div className="container mt-4">
      <h1>Wypożyczalnia rowerów</h1>
    </div>
  )
}

export default App