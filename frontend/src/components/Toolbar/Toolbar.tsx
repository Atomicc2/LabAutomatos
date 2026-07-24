import { Ferramenta } from '../../types/automato'
import './Toolbar.css'

interface Props {
  ferramenta: Ferramenta
  onMudarFerramenta: (f: Ferramenta) => void
  onLimpar: () => void
  onSalvar: () => void
  onMinimizar: () => void
  onUniao: () => void
  onDiferenca: () => void
  onInterseccao: () => void
}

export function Toolbar({
  ferramenta,
  onMudarFerramenta,
  onLimpar,
  onSalvar,
  onMinimizar,
  onUniao,
  onDiferenca,
  onInterseccao
}: Props) {
  return (
    <div className="toolbar">
      <div className="toolbar-group">
        <button
          className={`toolbar-btn ${ferramenta === 'selecionar' ? 'active' : ''}`}
          onClick={() => onMudarFerramenta('selecionar')}
          title="Selecionar/Arrastar"
        >
          ↖
        </button>
        <button
          className={`toolbar-btn ${ferramenta === 'estado' ? 'active' : ''}`}
          onClick={() => onMudarFerramenta('estado')}
          title="Adicionar Estado"
        >
          + Estado
        </button>
        <button
          className={`toolbar-btn ${ferramenta === 'transicao' ? 'active' : ''}`}
          onClick={() => onMudarFerramenta('transicao')}
          title="Adicionar Transição"
        >
          → Transição
        </button>
        <button
          className={`toolbar-btn ${ferramenta === 'deletar' ? 'active' : ''}`}
          onClick={() => onMudarFerramenta('deletar')}
          title="Deletar"
        >
          ✕ Deletar
        </button>
      </div>

      <div className="toolbar-separator" />

      <div className="toolbar-group">
        <button className="toolbar-btn" onClick={onLimpar} title="Limpar Canvas">
          Limpar
        </button>
        <button className="toolbar-btn" onClick={onSalvar} title="Salvar na Biblioteca">
          Salvar
        </button>
      </div>

      <div className="toolbar-separator" />

      <div className="toolbar-group">
        <button className="toolbar-btn operacao" onClick={onMinimizar} title="Minimizar">
          Minimizar
        </button>
        <button className="toolbar-btn operacao" onClick={onUniao} title="União">
          União
        </button>
        <button className="toolbar-btn operacao" onClick={onDiferenca} title="Diferença">
          Diferença
        </button>
        <button className="toolbar-btn operacao" onClick={onInterseccao} title="Interseção">
          Interseção
        </button>
      </div>
    </div>
  )
}
