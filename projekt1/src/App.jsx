import { useState } from 'react'
import { ksiazkiStartowe } from './ksiazki.js'

function App() {
  const [ksiazki, setKsiazki] = useState(ksiazkiStartowe)

  return (
    <div className="container mt-4">
      <h1>Katalog biblioteki</h1>
    </div>
  )
}

export default App