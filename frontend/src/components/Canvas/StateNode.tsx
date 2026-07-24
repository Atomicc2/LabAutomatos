import { Estado } from '../../types/automato'

interface Props {
  estado: Estado
  selecionado: boolean
  onClick: () => void
  onDoubleClick: () => void
  onMouseDown: (e: React.MouseEvent) => void
}

const RAIO = 30

export function StateNode({ estado, selecionado, onClick, onDoubleClick, onMouseDown }: Props) {
  const corPreenchimento = estado.fin ? '#27AE60' : '#4A90D9'
  const corBorda = selecionado ? '#F39C12' : '#333'

  return (
    <g
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      onMouseDown={onMouseDown}
      style={{ cursor: 'pointer' }}
    >
      <circle
        cx={estado.x}
        cy={estado.y}
        r={RAIO}
        fill={corPreenchimento}
        stroke={corBorda}
        strokeWidth={selecionado ? 4 : 2}
      />
      {estado.fin && (
        <circle
          cx={estado.x}
          cy={estado.y}
          r={RAIO - 6}
          fill="none"
          stroke={corBorda}
          strokeWidth={2}
        />
      )}
      <text
        x={estado.x}
        y={estado.y + 5}
        textAnchor="middle"
        fill="white"
        fontSize="14"
        fontWeight="bold"
        style={{ pointerEvents: 'none', userSelect: 'none' }}
      >
        {estado.nome}
      </text>
    </g>
  )
}

export { RAIO }
