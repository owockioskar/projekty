import { useState } from 'react'
import { zdjeciaStartowe } from './zdjecia.js'

function App() {
  const [zdjecia, setZdjecia] = useState(zdjeciaStartowe)

  function pobierz(id) {
    setZdjecia(zdjecia.map(z => (z.id === id ? { ...z, downloads: z.downloads + 1 } : z)))
  }

  return (
    <div className="container mt-4">
      <h1>Kategorie zdjęć</h1>

      <div className="row g-3">
        {zdjecia.map(zdjecie => (
          <div key={zdjecie.id} className="col-12 col-sm-6 col-md-4">
            <img src={zdjecie.filename} alt={zdjecie.alt} className="img-fluid rounded" />
            <h4 className="h6 mt-2">Pobrań: {zdjecie.downloads}</h4>
            <button type="button" className="btn btn-success btn-sm" onClick={() => pobierz(zdjecie.id)}>
              Pobierz
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App