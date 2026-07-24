import { Estado } from '../../types/automato'

interface Props {
  estado: Estado
}

const RAIO = 30

export function InitialArrow({ estado }: Props) {
  const x = estado.x - RAIO - 40
  const y = estado.y

  return (
    <line
      x1={x}
      y1={y}
      x2={estado.x - RAIO}
      y2={estado.y}
      stroke="#333"
      strokeWidth={2}
      markerEnd="url(#arrowhead)"
    />
  )
}
