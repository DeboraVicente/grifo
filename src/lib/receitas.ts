import type { Receita, CategoriaReceita } from '../types'
import { receitasDoMes } from '../hooks/useRelatorios'

export const CATEGORIA_RECEITA_LABEL: Record<CategoriaReceita, string> = {
  salario: 'Salário',
  freelance: 'Freelance',
  investimento: 'Investimento',
  outros: 'Outros',
}

export type FiltroReceita = 'todas' | 'recorrentes' | 'avulsas'

/** Uma receita como ela aparece num mês (recorrentes ganham a data daquele mês). */
export interface LinhaReceita {
  receita: Receita
  dataNoMes: string
}

/** Receitas que entram no mês, com a data em que caem nele. */
export function linhasDoMes(receitas: Receita[], mes: number, ano: number): LinhaReceita[] {
  return receitasDoMes(receitas, mes, ano).map((r) => {
    if (!r.recorrente) return { receita: r, dataNoMes: r.data }
    const dia = Number(r.data.split('-')[2]) || 1
    const ultimo = new Date(ano, mes + 1, 0).getDate()
    const d = String(Math.min(dia, ultimo)).padStart(2, '0')
    return { receita: r, dataNoMes: `${ano}-${String(mes + 1).padStart(2, '0')}-${d}` }
  }).sort((a, b) => a.dataNoMes.localeCompare(b.dataNoMes))
}

export function filtrarReceitas(linhas: LinhaReceita[], filtro: FiltroReceita): LinhaReceita[] {
  if (filtro === 'recorrentes') return linhas.filter((l) => l.receita.recorrente)
  if (filtro === 'avulsas') return linhas.filter((l) => !l.receita.recorrente)
  return linhas
}

export function resumoReceitas(linhas: LinhaReceita[]) {
  const recorrente = linhas.filter((l) => l.receita.recorrente).reduce((s, l) => s + l.receita.valor, 0)
  const avulso = linhas.filter((l) => !l.receita.recorrente).reduce((s, l) => s + l.receita.valor, 0)
  return { total: recorrente + avulso, recorrente, avulso }
}

/** "AAAA-MM" de uma data ISO */
export const mesDe = (iso: string) => iso.slice(0, 7)

/** Mês anterior a "AAAA-MM" */
export function mesAnterior(mes: string): string {
  const [a, m] = mes.split('-').map(Number)
  const d = new Date(a, m - 2, 1)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

/** "nov/26" */
export const fmtMesCurto = (mes: string) => {
  const [a, m] = mes.split('-').map(Number)
  return new Date(a, m - 1, 1).toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' }).replace('.', '').replace(' de ', '/')
}

/** Valores da mesma receita ao longo do tempo, do mais antigo ao mais novo. */
export function historicoDaReceita(r: Receita, todas: Receita[]): Receita[] {
  if (!r.serieId) return [r]
  return todas.filter((x) => x.serieId === r.serieId).sort((a, b) => a.data.localeCompare(b.data))
}

/** "R$ 5.000 até out/26 · R$ 5.800 desde nov/26" */
export function descreverHistorico(serie: Receita[]): string {
  return serie.map((x) => x.fimMes
    ? `${fmtBRL(x.valor)} até ${fmtMesCurto(x.fimMes)}`
    : `${fmtBRL(x.valor)} desde ${fmtMesCurto(mesDe(x.data))}`).join(' · ')
}

export const fmtBRL = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
export const fmtDiaMes = (data: string) =>
  new Date(data + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
