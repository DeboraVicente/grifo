import type { Caixinha, GastoPrevisto, MovimentoCaixinha, MovimentoPrevisto } from '../types'

/*
 * Dinheiro guardado = saldo das caixinhas + o que está reservado nos gastos previstos.
 *
 * O saldo de cada mês é reconstruído repetindo os movimentos em ordem, com as mesmas
 * regras usadas ao salvar:
 *  - caixinha: entrada/rendimento somam; saída subtrai sem deixar negativo
 *  - previsto: reserva/ajuste somam (ajuste pode ser negativo), sem deixar negativo;
 *              uso consome o que estava reservado (até o valor gasto)
 * Se o saldo atual não bater com a soma dos movimentos (dados antigos), a diferença
 * entra como saldo inicial.
 */

export interface ItemGuardado {
  id: string
  nome: string
  tipo: 'caixinha' | 'previsto'
  saldoAtual: number
  /** Saldo no fim do mês selecionado */
  saldoNoMes: number
  /** Quanto entrou (guardou) no mês selecionado */
  entrouNoMes: number
  /** Quanto saiu (retirou/usou) no mês selecionado */
  saiuNoMes: number
  /** Rendimentos no mês (só caixinhas) */
  rendeuNoMes: number
}

export interface PontoGuardado {
  label: string
  mes: number
  ano: number
  caixinhas: number
  previstos: number
  total: number
}

export interface RelatorioGuardado {
  totalAtual: number
  totalCaixinhas: number
  totalPrevistos: number
  guardadoNoMes: number
  retiradoNoMes: number
  rendimentosNoMes: number
  itens: ItemGuardado[]
  evolucao: PontoGuardado[]
}

interface Mov { data: string; delta: (saldo: number) => number; entrou: number; saiu: number; rendeu: number }

const fimDoMes = (mes: number, ano: number) => {
  const ultimo = new Date(ano, mes + 1, 0).getDate()
  return `${ano}-${String(mes + 1).padStart(2, '0')}-${String(ultimo).padStart(2, '0')}`
}
const chaveMes = (mes: number, ano: number) => `${ano}-${String(mes + 1).padStart(2, '0')}`
const mesLabel = (mes: number, ano: number) =>
  new Date(ano, mes, 1).toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' })

function movimentosCaixinha(c: Caixinha): Mov[] {
  return (c.historico ?? []).map((m) => ({
    data: m.data,
    delta: (s: number) => (m.tipo === 'saida' ? Math.max(0, s - m.valor) : s + m.valor),
    entrou: m.tipo === 'entrada' ? m.valor : 0,
    saiu: m.tipo === 'saida' ? m.valor : 0,
    rendeu: m.tipo === 'rendimento' ? m.valor : 0,
  }))
}

function movimentosPrevisto(g: GastoPrevisto): Mov[] {
  return (g.historico ?? []).map((m) => {
    if (m.tipo === 'uso') {
      return { data: m.data, delta: (s: number) => s - Math.min(s, m.valor), entrou: 0, saiu: m.valor, rendeu: 0 }
    }
    return {
      data: m.data,
      delta: (s: number) => Math.max(0, s + m.valor),
      entrou: m.valor > 0 ? m.valor : 0,
      saiu: m.valor < 0 ? -m.valor : 0,
      rendeu: 0,
    }
  })
}

/** Saldo ao fim de cada data de corte, repetindo os movimentos em ordem. */
function saldosEm(movs: Mov[], saldoAtual: number, cortes: string[]): number[] {
  const ordenados = [...movs].sort((a, b) => a.data.localeCompare(b.data))
  const finalSemBase = ordenados.reduce((s, m) => m.delta(s), 0)
  const base = Math.max(0, saldoAtual - finalSemBase) // diferença de dados antigos
  return cortes.map((corte) => {
    let s = base
    for (const m of ordenados) {
      if (m.data > corte) break
      s = m.delta(s)
    }
    return s
  })
}

/**
 * Quanto entrou, saiu e rendeu no mês, medido pela variação real do saldo em cada
 * movimento (ex.: um uso de R$ 900 com R$ 500 reservados tira só R$ 500).
 */
function movimentosDoMes(movs: Mov[], saldoAtual: number, chave: string) {
  const ordenados = [...movs].sort((a, b) => a.data.localeCompare(b.data))
  const finalSemBase = ordenados.reduce((s, m) => m.delta(s), 0)
  let s = Math.max(0, saldoAtual - finalSemBase)
  const r = { entrou: 0, saiu: 0, rendeu: 0 }
  for (const m of ordenados) {
    const depois = m.delta(s)
    if (m.data.startsWith(chave)) {
      const diff = depois - s
      if (m.rendeu > 0) r.rendeu += diff
      else if (diff > 0) r.entrou += diff
      else r.saiu += -diff
    }
    s = depois
  }
  return r
}

export function calcGuardado(
  caixinhas: Caixinha[],
  previstos: GastoPrevisto[],
  mes: number,
  ano: number,
  mesesEvolucao = 12,
): RelatorioGuardado {
  const meses: { mes: number; ano: number }[] = []
  for (let i = mesesEvolucao - 1; i >= 0; i--) {
    const d = new Date(ano, mes - i, 1)
    meses.push({ mes: d.getMonth(), ano: d.getFullYear() })
  }
  const cortes = meses.map((m) => fimDoMes(m.mes, m.ano))
  const corteSelecionado = fimDoMes(mes, ano)
  const chave = chaveMes(mes, ano)

  const fontes = [
    ...caixinhas.map((c) => ({ id: c.id, nome: c.nome, tipo: 'caixinha' as const, atual: c.valorAtual ?? 0, movs: movimentosCaixinha(c) })),
    ...previstos.map((g) => ({ id: g.id, nome: g.nome, tipo: 'previsto' as const, atual: g.valorReservado ?? 0, movs: movimentosPrevisto(g) })),
  ]

  const evolucao: PontoGuardado[] = meses.map((m) => ({ label: mesLabel(m.mes, m.ano), mes: m.mes, ano: m.ano, caixinhas: 0, previstos: 0, total: 0 }))
  const itens: ItemGuardado[] = fontes.map((f) => {
    const serie = saldosEm(f.movs, f.atual, [...cortes, corteSelecionado])
    serie.slice(0, cortes.length).forEach((v, i) => {
      if (f.tipo === 'caixinha') evolucao[i].caixinhas += v
      else evolucao[i].previstos += v
    })
    const mesSel = movimentosDoMes(f.movs, f.atual, chave)
    return {
      id: f.id, nome: f.nome, tipo: f.tipo, saldoAtual: f.atual,
      saldoNoMes: serie[serie.length - 1],
      entrouNoMes: mesSel.entrou,
      saiuNoMes: mesSel.saiu,
      rendeuNoMes: mesSel.rendeu,
    }
  })
  evolucao.forEach((p) => { p.total = p.caixinhas + p.previstos })

  const totalCaixinhas = itens.filter((i) => i.tipo === 'caixinha').reduce((s, i) => s + i.saldoAtual, 0)
  const totalPrevistos = itens.filter((i) => i.tipo === 'previsto').reduce((s, i) => s + i.saldoAtual, 0)
  return {
    totalAtual: totalCaixinhas + totalPrevistos,
    totalCaixinhas,
    totalPrevistos,
    guardadoNoMes: itens.reduce((s, i) => s + i.entrouNoMes, 0),
    retiradoNoMes: itens.reduce((s, i) => s + i.saiuNoMes, 0),
    rendimentosNoMes: itens.reduce((s, i) => s + i.rendeuNoMes, 0),
    itens: itens.sort((a, b) => b.saldoAtual - a.saldoAtual),
    evolucao,
  }
}

// ─── Guardado de uma pessoa (dentro de uma família) ──────────────────────────

interface MovGenerico { id: string; data: string; userId?: string; tipo: 'deposito' | 'retirada' | 'rendimento' | 'uso'; valor: number }

/**
 * Só o que ESTA pessoa movimentou: depósitos dela somam, retiradas dela subtraem.
 * Depósitos de outros membros, rendimentos e usos do pote não entram
 * (são da família, não aportes dela). Movimentos antigos sem autor também não.
 */
function aportesDaPessoa(movs: MovGenerico[], uid: string): { data: string; id: string; delta: number }[] {
  return [...movs]
    .sort((a, b) => a.data.localeCompare(b.data))
    .filter((m) => m.userId === uid && (m.tipo === 'deposito' || m.tipo === 'retirada'))
    .map((m) => ({ data: m.data, id: m.id, delta: m.tipo === 'deposito' ? m.valor : -m.valor }))
}

const doCaixinha = (m: MovimentoCaixinha): MovGenerico => ({
  id: m.id, data: m.data, userId: m.userId, valor: m.valor,
  tipo: m.tipo === 'entrada' ? 'deposito' : m.tipo === 'saida' ? 'retirada' : 'rendimento',
})
const doPrevisto = (m: MovimentoPrevisto): MovGenerico => ({
  id: m.id, data: m.data, userId: m.userId, valor: Math.abs(m.valor),
  tipo: m.tipo === 'uso' ? 'uso' : m.valor >= 0 ? 'deposito' : 'retirada',
})
const soma = (ds: { delta: number }[]) => Math.max(0, Math.round(ds.reduce((s, d) => s + d.delta, 0) * 100) / 100)

/**
 * Caixinhas e previstos vistos como "o que ESTA pessoa guardou", para a Evolução.
 * Caixinhas pessoais ficam como estão; nas da família e nos previstos entram só os
 * aportes (e retiradas) que ela mesma fez.
 */
export function guardadoDaPessoa(caixinhas: Caixinha[], previstos: GastoPrevisto[], uid: string) {
  const caixas: Caixinha[] = caixinhas.map((c) => {
    if (c.escopo === 'pessoal') return c
    const ds = aportesDaPessoa((c.historico ?? []).map(doCaixinha), uid)
    return {
      ...c, valorAtual: soma(ds),
      historico: ds.map((d) => ({ id: d.id, data: d.data, tipo: d.delta > 0 ? 'entrada' as const : 'saida' as const, valor: Math.abs(d.delta) })),
    }
  })
  const prevs: GastoPrevisto[] = previstos.map((g) => {
    const ds = aportesDaPessoa((g.historico ?? []).map(doPrevisto), uid)
    return {
      ...g, valorReservado: soma(ds),
      historico: ds.map((d) => ({ id: d.id, data: d.data, tipo: 'ajuste' as const, valor: d.delta })),
    }
  })
  return { caixinhas: caixas, previstos: prevs }
}

// ─── Guardado mês a mês ──────────────────────────────────────────────────────

const arred = (v: number) => Math.round(v * 100) / 100

/**
 * Quanto foi guardado em cada um dos últimos `meses` (até mes/ano, do mais antigo ao
 * mais novo): variação do saldo no mês = depósitos + rendimentos − retiradas/usos.
 */
export function guardadoPorMes(caixinhas: Caixinha[], previstos: GastoPrevisto[], mes: number, ano: number, meses: number): number[] {
  const totais = calcGuardado(caixinhas, previstos, mes, ano, meses + 1).evolucao.map((p) => p.total)
  return totais.slice(1).map((t, i) => arred(t - totais[i]))
}
