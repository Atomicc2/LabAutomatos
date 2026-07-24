import { useState, useEffect, useRef } from 'react'
import './TransitionModal.css'

interface Props {
  aberto: boolean
  onConfirmar: (simbolo: string) => void
  onCancelar: () => void
}

export function TransitionModal({ aberto, onConfirmar, onCancelar }: Props) {
  const [simbolo, setSimbolo] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (aberto) {
      setSimbolo('')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [aberto])

  if (!aberto) return null

  const handleConfirmar = () => {
    if (simbolo.trim()) {
      onConfirmar(simbolo.trim())
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleConfirmar()
    if (e.key === 'Escape') onCancelar()
  }

  return (
    <div className="modal-overlay" onClick={onCancelar}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Símbolo da Transição</h3>
        <input
          ref={inputRef}
          type="text"
          value={simbolo}
          onChange={e => setSimbolo(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ex: a, b, ε"
          className="modal-input"
        />
        <div className="modal-actions">
          <button className="modal-btn cancelar" onClick={onCancelar}>
            Cancelar
          </button>
          <button className="modal-btn confirmar" onClick={handleConfirmar}>
            Confirmar
          </button>
        </div>
      </div>
    </div>
  )
}
