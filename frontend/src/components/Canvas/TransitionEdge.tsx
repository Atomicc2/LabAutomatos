import { Transicao, Estado } from '../../types/automato'

interface Props {
  transicao: Transicao
  estados: Estado[]
  onClick: () => void
}

function calcularPontoBorda(x1: number, y1: number, x2: number, y2: number, raio: number) {
  const dx = x2 - x1
  const dy = y2 - y1
  const dist = Math.sqrt(dx * dx + dy * dy)
  if (dist === 0) return { x: x1, y: y1 }
  return {
    x: x1 + (dx / dist) * raio,
    y: y1 + (dy / dist) * raio
  }
}

function calcularCurva(x1: number, y1: number, x2: number, y2: number) {
  const dx = x2 - x1
  const dy = y2 - y1
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const offset = 30
  const nx = -dy / Math.sqrt(dx * dx + dy * dy) * offset
  const ny = dx / Math.sqrt(dx * dx + dy * dy) * offset
  return `M ${x1} ${y1} Q ${mx + nx} ${my + ny} ${x2} ${y2}`
}

export function TransitionEdge({ transicao, estados, onClick }: Props) {
  const origem = estados.find(e => e.id === transicao.de)
  const destino = estados.find(e => e.id === transicao.para)

  if (!origem || !destino) return null

  const RAIO = 30

  if (transicao.de === transicao.para) {
    const cx = origem.x
    const cy = origem.y - RAIO
    return (
      <g onClick={onClick} style={{ cursor: 'pointer' }}>
        <path
          d={`M ${cx - 15} ${cy} C ${cx - 40} ${cy - 50} ${cx + 40} ${cy - 50} ${cx + 15} ${cy}`}
          fill="none"
          stroke="#555"
          strokeWidth={2}
          markerEnd="url(#arrowhead)"
        />
        <text
          x={cx}
          y={cy - 45}
          textAnchor="middle"
          fill="#333"
          fontSize="14"
          fontWeight="bold"
          style={{ pointerEvents: 'none' }}
        >
          {transicao.simbolo}
        </text>
      </g>
    )
  }

  const pontoInicio = calcularPontoBorda(origem.x, origem.y, destino.x, destino.y, RAIO)
  const pontoFim = calcularPontoBorda(destino.x, destino.y, origem.x, origem.y, RAIO)
  const caminho = calcularCurva(pontoInicio.x, pontoInicio.y, pontoFim.x, pontoFim.y)

  const mx = (pontoInicio.x + pontoFim.x) / 2
  const my = (pontoInicio.y + pontoFim.y) / 2
  const dx = destino.x - origem.x
  const dy = destino.y - origem.y
  const nx = -dy / Math.sqrt(dx * dx + dy * dy) * 20
  const ny = dx / Math.sqrt(dx * dx + dy * dy) * 20

  return (
    <g onClick={onClick} style={{ cursor: 'pointer' }}>
      <path
        d={caminho}
        fill="none"
        stroke="#555"
        strokeWidth={2}
        markerEnd="url(#arrowhead)"
      />
      <text
        x={mx + nx}
        y={my + ny}
        textAnchor="middle"
        fill="#333"
        fontSize="14"
        fontWeight="bold"
        style={{ pointerEvents: 'none' }}
      >
        {transicao.simbolo}
      </text>
    </g>
  )
}
