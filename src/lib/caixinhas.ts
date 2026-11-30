import type { Caixinha, InfoFamilia } from '../types'
import { chavePessoal } from './escopo'

/** "Você" para quem está usando; nome do membro para os demais. */
export function nomePessoa(uid: string | undefined, familia?: InfoFamilia, meuUid?: string): string | null {
  if (!uid) return null
  if (uid === meuUid) return 'Você'
  return familia?.membros.find((m) => m.uid === uid)?.nome ?? null
}

/**
 * Quem criou a caixinha.
 * Caixinhas novas guardam `criadoPor`; nas antigas só dá para saber quando é pessoal
 * (fica guardada na chave da pessoa).
 */
export function criadorDaCaixinha(c: Caixinha, familia?: InfoFamilia): string | undefined {
  if (c.criadoPor) return c.criadoPor
  const membro = familia?.membros.find((m) => c.userId === chavePessoal(m.uid) || (c.userId === m.uid && m.uid !== familia.ownerUid))
  return membro?.uid
}

/** Aportes do mês agrupados por pessoa (quem não foi registrado entra como "sem autor"). */
export function aportesPorPessoa(c: Caixinha, ano: number, mes: number): { uid?: string; valor: number }[] {
  const prefixo = `${ano}-${String(mes).padStart(2, '0')}`
  const mapa = new Map<string, number>()
  for (const m of c.historico ?? []) {
    if (m.tipo !== 'entrada' || !m.data.startsWith(prefixo)) continue
    const k = m.userId ?? ''
    mapa.set(k, (mapa.get(k) ?? 0) + m.valor)
  }
  return [...mapa.entries()]
    .map(([uid, valor]) => ({ uid: uid || undefined, valor }))
    .sort((a, b) => b.valor - a.valor)
}

// ─── Previsão de conclusão ───────────────────────────────────────────────────

export interface PrevisaoConclusao {
  /** Já bateu a meta */
  concluida: boolean
  falta: number
  /** Quanto a caixinha cresce por mês, em média, desde o primeiro movimento */
  ritmoMensal: number
  /** Meses de histórico usados na média */
  mesesHistorico: number
  /** Mês previsto ("AAAA-MM") no ritmo atual; null se não há ritmo (sem aportes) */
  noRitmo: string | null
  /** Mês previsto ("AAAA-MM") seguindo o aporte mensal definido; null se não há aporte mensal */
  pelaMeta: string | null
  /** Prazo da caixinha ("AAAA-MM"), se houver */
  prazo: string | null
  /** No ritmo atual: chega no prazo, atrasa, ou não há prazo */
  situacao: 'no-prazo' | 'atrasada' | 'sem-prazo' | 'sem-ritmo'
  /** Diferença em meses entre a previsão no ritmo e o prazo (positivo = atraso) */
  mesesDeAtraso: number
  /** Menos de 2 meses de histórico: previsão pouco confiável */
  poucosDados: boolean
  /** Quanto guardar por mês para chegar no prazo (se houver prazo e ainda der tempo) */
  necessarioPorMes: number | null
}

const mesISO = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
const somarMesesData = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, 1)
const diffMeses = (a: string, b: string) => {
  const [ya, ma] = a.split('-').map(Number), [yb, mb] = b.split('-').map(Number)
  return (yb - ya) * 12 + (mb - ma)
}

/**
 * Prevê quando a caixinha bate a meta.
 * O ritmo é o crescimento médio por mês desde o primeiro movimento
 * (depósitos + rendimentos − retiradas), contando o mês atual em fração.
 */
export function previsaoConclusao(c: Caixinha, hoje = new Date()): PrevisaoConclusao | null {
  if (!c.valorMeta) return null
  const falta = Math.max(0, c.valorMeta - (c.valorAtual ?? 0))
  const historico = [...(c.historico ?? [])].sort((a, b) => a.data.localeCompare(b.data))
  const inicio = historico[0]?.data ?? (c.criadoEm ? c.criadoEm.slice(0, 10) : null)
  const dias = inicio ? Math.max(0, (hoje.getTime() - new Date(inicio + 'T12:00:00').getTime()) / 86400000) : 0
  const mesesHistorico = Math.max(1, dias / 30.44)
  const cresceu = historico.length > 0
    ? historico.reduce((s, m) => s + (m.tipo === 'saida' ? -m.valor : m.valor), 0)
    : (c.valorAtual ?? 0)
  const ritmoMensal = Math.max(0, cresceu / mesesHistorico)
  const prazo = c.dataObjetivo ? c.dataObjetivo.slice(0, 7) : null

  const noRitmo = falta <= 0 ? mesISO(hoje) : ritmoMensal > 0.004 ? mesISO(somarMesesData(hoje, Math.ceil(falta / ritmoMensal))) : null
  const pelaMeta = falta <= 0 ? mesISO(hoje) : c.metaMensal ? mesISO(somarMesesData(hoje, Math.ceil(falta / c.metaMensal))) : null
  const mesesAtePrazo = prazo ? diffMeses(mesISO(hoje), prazo) : null
  const mesesDeAtraso = prazo && noRitmo ? diffMeses(prazo, noRitmo) : 0

  return {
    concluida: falta <= 0,
    falta,
    ritmoMensal: Math.round(ritmoMensal * 100) / 100,
    mesesHistorico: Math.round(mesesHistorico * 10) / 10,
    noRitmo,
    pelaMeta,
    prazo,
    situacao: falta <= 0 ? 'no-prazo' : !noRitmo ? 'sem-ritmo' : !prazo ? 'sem-prazo' : mesesDeAtraso > 0 ? 'atrasada' : 'no-prazo',
    mesesDeAtraso,
    poucosDados: mesesHistorico < 2,
    necessarioPorMes: falta > 0 && mesesAtePrazo !== null && mesesAtePrazo >= 1 ? Math.round((falta / mesesAtePrazo) * 100) / 100 : null,
  }
}

/** "mar/27" */
export function fmtMesAno(mes: string): string {
  const [a, m] = mes.split('-').map(Number)
  return new Date(a, m - 1, 1).toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' }).replace('.', '').replace(' de ', '/')
}

// ─── Divisão do aporte nas caixinhas da família ──────────────────────────────

/**
 * Quanto do aporte mensal cabe a esta pessoa. Nas caixinhas da família o aporte é
 * dividido pela renda, como as despesas (fracao = proporção da renda da pessoa no mês);
 * nas pessoais é o aporte inteiro. null quando não há aporte mensal definido.
 */
export function minhaParteDoAporte(c: Caixinha, fracao?: number): number | null {
  if (!c.metaMensal) return null
  if (c.escopo === 'pessoal' || fracao === undefined) return c.metaMensal
  return Math.round(c.metaMensal * fracao * 100) / 100
}

/** Quanto esta pessoa já depositou na caixinha no mês ("AAAA-MM"). */
export function aportadoPorMimNoMes(c: Caixinha, uid: string | undefined, mes: string): number {
  return (c.historico ?? [])
    .filter((m) => m.tipo === 'entrada' && m.data.startsWith(mes) && m.userId === uid)
    .reduce((s, m) => s + m.valor, 0)
}
