import { useState, type CSSProperties } from 'react'

/** Moedas repartidas entre as duas pilhas */
const MOEDAS = 10

const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

const CAMPOS = [
  { id: 'rendaA', label: 'Renda da Marina', max: 15000 },
  { id: 'rendaB', label: 'Renda do Caio', max: 15000 },
  { id: 'contas', label: 'Contas da casa', max: 12000 },
] as const

/** Demonstração da divisão proporcional à renda (mesma regra de lib/divisao.ts). */
export default function CalculadoraDivisao() {
  const [v, setV] = useState({ rendaA: 6000, rendaB: 4000, contas: 4000 })
  const total = v.rendaA + v.rendaB
  // Sem renda informada, o app divide em partes iguais
  const parteA = total > 0 ? v.rendaA / total : 0.5
  const pctA = Math.round(parteA * 100)
  const cotaA = Math.round(v.contas * parteA)

  return (
    <div className="lp-recibo">
      <p className="lp-recibo-titulo">Faça a conta</p>
      {CAMPOS.map(({ id, label, max }) => (
        <div className="lp-campo" key={id}>
          <label htmlFor={`calc-${id}`}>{label}</label>
          <output htmlFor={`calc-${id}`}>{brl(v[id])}</output>
          <input id={`calc-${id}`} type="range" min={0} max={max} step={100} value={v[id]}
            aria-valuetext={brl(v[id])}
            onChange={(e) => setV({ ...v, [id]: Number(e.target.value) })} />
        </div>
      ))}
      <div className="lp-pilhas" aria-hidden="true">
        {[pctA, 100 - pctA].map((pct, lado) => (
          <div className="lp-pilha" key={lado}>
            {Array.from({ length: MOEDAS }, (_, i) => (
              <i key={i} className={i < Math.round((pct / 100) * MOEDAS) ? 'on' : ''} style={{ '--i': i } as CSSProperties} />
            ))}
          </div>
        ))}
      </div>
      <div className="lp-cotas" aria-live="polite">
        <div><span>Marina paga {pctA}%</span><strong>{brl(cotaA)}</strong></div>
        <div><span>Caio paga {100 - pctA}%</span><strong>{brl(v.contas - cotaA)}</strong></div>
      </div>
    </div>
  )
}
