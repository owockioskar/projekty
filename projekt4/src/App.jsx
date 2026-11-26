import { Routes, Route, Link } from 'react-router-dom'
import { wydarzenia } from './wydarzenia.js'

function ListaWydarzenPage() {
  return (
    <div className="container mt-4">
      <h1>Wydarzenia i koncerty</h1>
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