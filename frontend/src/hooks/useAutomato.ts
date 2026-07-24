import { useState, useCallback } from 'react'
import { Automato, Estado, Transicao, AutomaSalvo, Ferramenta } from '../types/automato'
import * as api from '../api/automatos'

const ESTADO_INICIAL: Automato = {
  estados: [{ id: 0, nome: 'q0', x: 400, y: 300, inicial: true, fin: false }],
  transicoes: []
}

export function useAutomato() {
  const [automato, setAutomato] = useState<Automato>(ESTADO_INICIAL)
  const [biblioteca, setBiblioteca] = useState<AutomaSalvo[]>([])
  const [ferramenta, setFerramenta] = useState<Ferramenta>('selecionar')
  const [estadoSelecionado, setEstadoSelecionado] = useState<number | null>(null)
  const [resultado, setResultado] = useState<Automato | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [operacaoPendente, setOperacaoPendente] = useState<string | null>(null)
  const [selecionandoParaOperacao, setSelecionandoParaOperacao] = useState(false)
  const [automaSelecionados, setAutomaSelecionados] = useState<AutomaSalvo[]>([])

  const adicionarEstado = useCallback((x: number, y: number) => {
    const maxId = automato.estados.reduce((max, e) => Math.max(max, e.id), -1)
    const novoId = maxId + 1
    const novoEstado: Estado = {
      id: novoId,
      nome: `q${novoId}`,
      x,
      y,
      inicial: automato.estados.length === 0,
      fin: false
    }
    setAutomato(prev => ({
      ...prev,
      estados: [...prev.estados, novoEstado]
    }))
  }, [automato.estados])

  const removerEstado = useCallback((id: number) => {
    setAutomato(prev => ({
      estados: prev.estados.filter(e => e.id !== id),
      transicoes: prev.transicoes.filter(t => t.de !== id && t.para !== id)
    }))
  }, [])

  const moverEstado = useCallback((id: number, x: number, y: number) => {
    setAutomato(prev => ({
      ...prev,
      estados: prev.estados.map(e => e.id === id ? { ...e, x, y } : e)
    }))
  }, [])

  const adicionarTransicao = useCallback((de: number, para: number, simbolo: string) => {
    const maxId = automato.transicoes.reduce((max, t) => Math.max(max, t.id), -1)
    const novaTransicao: Transicao = {
      id: maxId + 1,
      de,
      para,
      simbolo
    }
    setAutomato(prev => ({
      ...prev,
      transicoes: [...prev.transicoes, novaTransicao]
    }))
  }, [automato.transicoes])

  const removerTransicao = useCallback((id: number) => {
    setAutomato(prev => ({
      ...prev,
      transicoes: prev.transicoes.filter(t => t.id !== id)
    }))
  }, [])

  const toggleFinal = useCallback((id: number) => {
    setAutomato(prev => ({
      ...prev,
      estados: prev.estados.map(e => e.id === id ? { ...e, fin: !e.fin } : e)
    }))
  }, [])

  const limparCanvas = useCallback(() => {
    setAutomato(ESTADO_INICIAL)
    setResultado(null)
    setErro(null)
  }, [])

  const salvarNaBiblioteca = useCallback((nome: string) => {
    const nova: AutomaSalvo = {
      id: Date.now().toString(),
      nome,
      automato: { ...automato }
    }
    setBiblioteca(prev => [...prev, nova])
  }, [automato])

  const carregarDaBiblioteca = useCallback((id: string) => {
    const salvo = biblioteca.find(a => a.id === id)
    if (salvo) {
      setAutomato({ ...salvo.automato })
      setResultado(null)
    }
  }, [biblioteca])

  const removerDaBiblioteca = useCallback((id: string) => {
    setBiblioteca(prev => prev.filter(a => a.id !== id))
  }, [])

  const executarOperacao = useCallback(async (operacao: string, a1?: Automato, a2?: Automato) => {
    setErro(null)
    setResultado(null)
    try {
      let result: Automato
      switch (operacao) {
        case 'minimizar':
          result = await api.minimizar(a1 || automato)
          break
        case 'uniao':
          if (!a1 || !a2) throw new Error('Selecione dois automatos')
          result = await api.uniao(a1, a2)
          break
        case 'diferenca':
          if (!a1 || !a2) throw new Error('Selecione dois automatos')
          result = await api.diferenca(a1, a2)
          break
        case 'interseccao':
          if (!a1 || !a2) throw new Error('Selecione dois automatos')
          result = await api.interseccao(a1, a2)
          break
        default:
          throw new Error('Operação desconhecida')
      }
      setResultado(result)
    } catch (e: any) {
      setErro(e.message)
    }
  }, [automato])

  const iniciarSelecaoOperacao = useCallback((operacao: string) => {
    setOperacaoPendente(operacao)
    setSelecionandoParaOperacao(true)
    setAutomaSelecionados([])
  }, [])

  const selecionarParaOperacao = useCallback((automa: AutomaSalvo) => {
    setAutomaSelecionados(prev => {
      if (prev.find(a => a.id === automa.id)) {
        return prev.filter(a => a.id !== automa.id)
      }
      if (prev.length >= 2) return prev
      return [...prev, automa]
    })
  }, [])

  const confirmarOperacao = useCallback(async () => {
    if (automaSelecionados.length !== 2 || !operacaoPendente) return
    setSelecionandoParaOperacao(false)
    setOperacaoPendente(null)
    await executarOperacao(operacaoPendente, automaSelecionados[0].automato, automaSelecionados[1].automato)
  }, [automaSelecionados, operacaoPendente, executarOperacao])

  const cancelarSelecao = useCallback(() => {
    setSelecionandoParaOperacao(false)
    setOperacaoPendente(null)
    setAutomaSelecionados([])
  }, [])

  return {
    automato,
    biblioteca,
    ferramenta,
    estadoSelecionado,
    resultado,
    erro,
    selecionandoParaOperacao,
    automaSelecionados,
    operacaoPendente,
    setFerramenta,
    setEstadoSelecionado,
    adicionarEstado,
    removerEstado,
    moverEstado,
    adicionarTransicao,
    removerTransicao,
    toggleFinal,
    limparCanvas,
    salvarNaBiblioteca,
    carregarDaBiblioteca,
    removerDaBiblioteca,
    executarOperacao,
    iniciarSelecaoOperacao,
    selecionarParaOperacao,
    confirmarOperacao,
    cancelarSelecao
  }
}
