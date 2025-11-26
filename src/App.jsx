import { useState } from 'react'
import './App.css'
import SeuNome from './components/SeuNome.jsx'
import Saudacao from './components/Saudacao.jsx'

function App() {
  const [nome, setNome] = useState('')

  return (
    <div className="container">
      <h1>State Lift com React</h1>
      <SeuNome value={nome} onChange={setNome} />
      {nome.trim() && <Saudacao nome={nome.trim()} />}
    </div>
  )
}

export default App
