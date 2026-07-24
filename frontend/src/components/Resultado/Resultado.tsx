import { Automato } from '../../types/automato'
import './Resultado.css'

interface Props {
  resultado: Automato | null
  erro: string | null
  onCarregarResultado: () => void
  onFechar: () => void
}

export function Resultado({ resultado, erro, onCarregarResultado, onFechar }: Props) {
  if (!resultado && !erro) return null

  return (
    <div className="resultado">
      {erro && (
        <div className="resultado-erro">
          <span>Erro: {erro}</span>
          <button className="resultado-fechar" onClick={onFechar}>✕</button>
        </div>
      )}
      {resultado && (
        <div className="resultado-sucesso">
          <div className="resultado-info">
            <strong>Resultado</strong>
            <span>
              {resultado.estados.length} estados, {resultado.transicoes.length} transições
            </span>
            {resultado.alfabeto && resultado.alfabeto.size > 0 && (
              <span>Alfabeto: {'{'}{Array.from(resultado.alfabeto as Set<string>).join(', ')}{'}'}</span>
            )}
          </div>
          <div className="resultado-actions">
            <button className="resultado-btn carregar" onClick={onCarregarResultado}>
              Carregar no Canvas
            </button>
            <button className="resultado-btn fechar" onClick={onFechar}>
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
