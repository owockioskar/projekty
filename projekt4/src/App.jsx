import { Routes, Route, Link } from 'react-router-dom'
import { wydarzenia } from './wydarzenia.js'

function ListaWydarzenPage() {
  return (
    <div className="container mt-4">
      <h1>Wydarzenia i koncerty</h1>

      <div className="row g-3">
        {wydarzenia.map(wydarzenie => (
          <div key={wydarzenie.id} className="col-12 col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="card-title h5">{wydarzenie.nazwa}</h3>
                <p className="text-body-secondary mb-2">
                  {wydarzenie.miasto} — {wydarzenie.data}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="container mt-4">
      <h1>Nie ma takiej strony</h1>
      <Link to="/">Wróć do listy</Link>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<ListaWydarzenPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App