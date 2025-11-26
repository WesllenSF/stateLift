import { useId } from 'react'

export default function SeuNome({ value, onChange }) {
  const inputId = useId()
  return (
    <div className="card">
      <label htmlFor={inputId}>Digite seu nome</label>
      <input
        id={inputId}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Seu nome"
        className="text-input"
      />
    </div>
  )
}

