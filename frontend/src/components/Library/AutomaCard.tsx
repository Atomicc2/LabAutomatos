import { AutomaSalvo } from '../../types/automato'
import './AutomaCard.css'

interface Props {
  automa: AutomaSalvo
  selecionado: boolean
  onCarregar: () => void
  onRemover: () => void
  onSelecionar?: () => void
  modoSelecao: boolean
}

export function AutomaCard({ automa, selecionado, onCarregar, onRemover, onSelecionar, modoSelecao }: Props) {
  return (
    <div className={`automa-card ${selecionado ? 'selecionado' : ''}`}>
      <div className="automa-card-info">
        <strong>{automa.nome}</strong>
        <span>{automa.automato.estados.length} estados, {automa.automato.transicoes.length} transições</span>
      </div>
      <div className="automa-card-actions">
        {modoSelecao && onSelecionar && (
          <button className="automa-card-btn selecionar" onClick={onSelecionar}>
            {selecionado ? '✓' : '○'}
          </button>
        )}
        <button className="automa-card-btn carregar" onClick={onCarregar}>
          Carregar
        </button>
        <button className="automa-card-btn remover" onClick={onRemover}>
          ✕
        </button>
      </div>
    </div>
  )
}
