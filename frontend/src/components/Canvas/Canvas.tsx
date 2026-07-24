import { useRef, useState, useCallback } from 'react'
import { Automato, Ferramenta } from '../../types/automato'
import { StateNode, RAIO } from './StateNode'
import { TransitionEdge } from './TransitionEdge'
import { InitialArrow } from './InitialArrow'
import './Canvas.css'

interface Props {
  automato: Automato
  ferramenta: Ferramenta
  estadoSelecionado: number | null
  onAdicionarEstado: (x: number, y: number) => void
  onRemoverEstado: (id: number) => void
  onMoverEstado: (id: number, x: number, y: number) => void
  onAdicionarTransicao: (de: number, para: number) => void
  onRemoverTransicao: (id: number) => void
  onToggleFinal: (id: number) => void
  onSelecionarEstado: (id: number | null) => void
}

export function Canvas({
  automato,
  ferramenta,
  estadoSelecionado,
  onAdicionarEstado,
  onRemoverEstado,
  onMoverEstado,
  onAdicionarTransicao,
  onRemoverTransicao,
  onToggleFinal,
  onSelecionarEstado
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [arrastando, setArrastando] = useState<number | null>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const obterPosicaoSVG = useCallback((e: React.MouseEvent) => {
    if (!svgRef.current) return { x: 0, y: 0 }
    const rect = svgRef.current.getBoundingClientRect()
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    }
  }, [])

  const handleClickCanvas = useCallback((e: React.MouseEvent) => {
    if (ferramenta !== 'estado') return
    const target = e.target as SVGElement
    if (target.tagName !== 'svg' && target.tagName !== 'rect') return
    const pos = obterPosicaoSVG(e)
    onAdicionarEstado(pos.x, pos.y)
  }, [ferramenta, obterPosicaoSVG, onAdicionarEstado])

  const handleClickEstado = useCallback((id: number) => {
    if (ferramenta === 'deletar') {
      onRemoverEstado(id)
      return
    }
    if (ferramenta === 'transicao') {
      if (estadoSelecionado === null) {
        onSelecionarEstado(id)
      } else if (estadoSelecionado !== id) {
        onAdicionarTransicao(estadoSelecionado, id)
        onSelecionarEstado(null)
      } else {
        onSelecionarEstado(null)
      }
      return
    }
    if (ferramenta === 'selecionar') {
      onSelecionarEstado(id)
    }
  }, [ferramenta, estadoSelecionado, onRemoverEstado, onSelecionarEstado, onAdicionarTransicao])

  const handleDoubleClickEstado = useCallback((id: number) => {
    onAdicionarTransicao(id, id)
  }, [onAdicionarTransicao])

  const handleMouseDownEstado = useCallback((id: number, e: React.MouseEvent) => {
    if (ferramenta !== 'selecionar') return
    e.stopPropagation()
    const estado = automato.estados.find(e => e.id === id)
    if (!estado) return
    const pos = obterPosicaoSVG(e)
    setArrastando(id)
    setOffset({ x: pos.x - estado.x, y: pos.y - estado.y })
  }, [ferramenta, automato.estados, obterPosicaoSVG])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (arrastando === null) return
    const pos = obterPosicaoSVG(e)
    onMoverEstado(arrastando, pos.x - offset.x, pos.y - offset.y)
  }, [arrastando, offset, obterPosicaoSVG, onMoverEstado])

  const handleMouseUp = useCallback(() => {
    setArrastando(null)
  }, [])

  const handleClickTransicao = useCallback((id: number) => {
    if (ferramenta === 'deletar') {
      onRemoverTransicao(id)
    }
  }, [ferramenta, onRemoverTransicao])

  const handleDoubleClickCanvas = useCallback((e: React.MouseEvent) => {
    const target = e.target as SVGElement
    if (target.tagName !== 'svg' && target.tagName !== 'rect') return
    if (ferramenta !== 'selecionar') return
    const pos = obterPosicaoSVG(e)
    const estado = automato.estados.find(e => {
      const dx = e.x - pos.x
      const dy = e.y - pos.y
      return Math.sqrt(dx * dx + dy * dy) < RAIO
    })
    if (estado) {
      onToggleFinal(estado.id)
    }
  }, [ferramenta, automato.estados, obterPosicaoSVG, onToggleFinal])

  return (
    <svg
      ref={svgRef}
      className="canvas"
      onClick={handleClickCanvas}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onDoubleClick={handleDoubleClickCanvas}
    >
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 10 3.5, 0 7" fill="#555" />
        </marker>
      </defs>
      <rect width="100%" height="100%" fill="white" />
      {automato.estados.map(estado => (
        <InitialArrow key={`init-${estado.id}`} estado={estado} />
      ))}
      {automato.transicoes.map(t => (
        <TransitionEdge
          key={t.id}
          transicao={t}
          estados={automato.estados}
          onClick={() => handleClickTransicao(t.id)}
        />
      ))}
      {automato.estados.map(estado => (
        <StateNode
          key={estado.id}
          estado={estado}
          selecionado={estadoSelecionado === estado.id}
          onClick={() => handleClickEstado(estado.id)}
          onDoubleClick={() => handleDoubleClickEstado(estado.id)}
          onMouseDown={(e) => handleMouseDownEstado(estado.id, e)}
        />
      ))}
    </svg>
  )
}
