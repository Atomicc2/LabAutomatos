import { useState } from 'react'
import { AutomaSalvo } from '../../types/automato'
import { AutomaCard } from './AutomaCard'
import './Library.css'

interface Props {
  biblioteca: AutomaSalvo[]
  modoSelecao: boolean
  automaSelecionados: AutomaSalvo[]
  onSalvar: (nome: string) => void
  onCarregar: (id: string) => void
  onRemover: (id: string) => void
  onSelecionar: (automa: AutomaSalvo) => void
}

export function Library({
  biblioteca,
  modoSelecao,
  automaSelecionados,
  onSalvar,
  onCarregar,
  onRemover,
  onSelecionar
}: Props) {
  const [nome, setNome] = useState('')
  const [mostrarInput, setMostrarInput] = useState(false)

  const handleSalvar = () => {
    if (nome.trim()) {
      onSalvar(nome.trim())
      setNome('')
      setMostrarInput(false)
    }
  }

  return (
    <div className="library">
      <div className="library-header">
        <h3>Biblioteca</h3>
        {modoSelecao && (
          <span className="library-modo-selecao">
            Selecione 2 automatos
          </span>
        )}
      </div>

      <div className="library-salvar">
        {mostrarInput ? (
          <div className="library-input-group">
            <input
              type="text"
              value={nome}
              onChange={e => setNome(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSalvar()}
              placeholder="Nome do autômato"
              className="library-input"
            />
            <button className="library-btn salvar" onClick={handleSalvar}>
              OK
            </button>
            <button className="library-btn cancelar" onClick={() => setMostrarInput(false)}>
              ✕
            </button>
          </div>
        ) : (
          <button className="library-btn novo" onClick={() => setMostrarInput(true)}>
            + Salvar Atual
          </button>
        )}
      </div>

      <div className="library-lista">
        {biblioteca.length === 0 && (
          <p className="library-vazia">Nenhum autômato salvo</p>
        )}
        {biblioteca.map(a => (
          <AutomaCard
            key={a.id}
            automa={a}
            selecionado={automaSelecionados.some(s => s.id === a.id)}
            modoSelecao={modoSelecao}
            onCarregar={() => onCarregar(a.id)}
            onRemover={() => onRemover(a.id)}
            onSelecionar={() => onSelecionar(a)}
          />
        ))}
      </div>
    </div>
  )
}
