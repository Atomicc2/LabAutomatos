import { Automato } from '../types/automato'

const BASE_URL = '/api/automatos'

async function request<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })

  if (!response.ok) {
    const erro = await response.json()
    throw new Error(erro.erro || 'Erro na operação')
  }

  return response.json()
}

function toApiAutomato(automato: Automato) {
  return {
    estados: automato.estados.map(e => ({
      id: e.id,
      nome: e.nome,
      inicial: e.inicial,
      fin: e.fin
    })),
    transicoes: automato.transicoes.map(t => ({
      de: t.de,
      para: t.para,
      simbolo: t.simbolo
    }))
  }
}

function fromApiAutomato(data: Automato): Automato {
  return {
    estados: data.estados.map((e: any) => ({
      id: e.id,
      nome: e.nome,
      x: 0,
      y: 0,
      inicial: e.inicial,
      fin: e.fin
    })),
    transicoes: data.transicoes.map((t: any) => ({
      id: Date.now() + Math.random(),
      de: t.de,
      para: t.para,
      simbolo: t.simbolo
    }))
  }
}

export async function minimizar(automato: Automato): Promise<Automato> {
  const data = await request<any>(`${BASE_URL}/minimizar`, toApiAutomato(automato))
  return fromApiAutomato(data)
}

export async function uniao(a1: Automato, a2: Automato): Promise<Automato> {
  const data = await request<any>(`${BASE_URL}/uniao`, [toApiAutomato(a1), toApiAutomato(a2)])
  return fromApiAutomato(data)
}

export async function diferenca(a1: Automato, a2: Automato): Promise<Automato> {
  const data = await request<any>(`${BASE_URL}/diferenca`, [toApiAutomato(a1), toApiAutomato(a2)])
  return fromApiAutomato(data)
}

export async function interseccao(a1: Automato, a2: Automato): Promise<Automato> {
  const data = await request<any>(`${BASE_URL}/interseccao`, [toApiAutomato(a1), toApiAutomato(a2)])
  return fromApiAutomato(data)
}
