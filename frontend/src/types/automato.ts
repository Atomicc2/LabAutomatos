export interface Estado {
  id: number
  nome: string
  x: number
  y: number
  inicial: boolean
  fin: boolean
}

export interface Transicao {
  id: number
  de: number
  para: number
  simbolo: string
}

export interface Automato {
  estados: Estado[]
  transicoes: Transicao[]
}

export interface AutomaSalvo {
  id: string
  nome: string
  automato: Automato
}

export type Ferramenta = 'selecionar' | 'estado' | 'transicao' | 'deletar'
