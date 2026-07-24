import { AutomaSalvo } from '../../types/automato'
import './SelectModal.css'

interface Props {
  aberto: boolean
  operacao: string
  biblioteca: AutomaSalvo[]
  selecionados: AutomaSalvo[]
  onSelecionar: (automa: AutomaSalvo) => void
  onConfirmar: () => void
  onCancelar: () => void
}

export function SelectModal({
  aberto,
  operacao,
  biblioteca,
  selecionados,
  onSelecionar,
  onConfirmar,
  onCancelar
}: Props) {
  if (!aberto) return null

  return (
    <div className="modal-overlay" onClick={onCancelar}>
      <div className="select-modal" onClick={e => e.stopPropagation()}>
        <h3>Selecionar Automatos para {operacao}</h3>
        <p className="select-modal-info">
          Selecione exatamente 2 automatos da biblioteca
        </p>
        <div className="select-modal-lista">
          {biblioteca.map(a => (
            <div
              key={a.id}
              className={`select-modal-item ${selecionados.some(s => s.id === a.id) ? 'selecionado' : ''}`}
              onClick={() => onSelecionar(a)}
            >
              <span className="select-modal-check">
                {selecionados.some(s => s.id === a.id) ? '✓' : '○'}
              </span>
              <div className="select-modal-item-info">
                <strong>{a.nome}</strong>
                <span>{a.automato.estados.length} estados</span>
              </div>
            </div>
          ))}
        </div>
        <div className="modal-actions">
          <button className="modal-btn cancelar" onClick={onCancelar}>
            Cancelar
          </button>
          <button
            className="modal-btn confirmar"
            onClick={onConfirmar}
            disabled={selecionados.length !== 2}
          >
            Confirmar ({selecionados.length}/2)
          </button>
        </div>
      </div>
    </div>
  )
}
