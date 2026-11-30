import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts'
import type { Despesa, Receita } from '../../types'
import { calcForecastGastos, fmt } from '../../hooks/useRelatorios'
import { CORES_SERIE as C } from '../../lib/coresRelatorio'

interface Props {
  despesas: Despesa[]
  receitas: Receita[]
  userId: string
  mes: number
  ano: number
}

function fmtEixo(v: number): string {
  if (Math.abs(v) >= 1_000_000) return `R$${(v / 1_000_000).toFixed(1)}M`
  if (Math.abs(v) >= 1_000) return `R$${(v / 1_000).toFixed(0)}k`
  return `R$${v.toFixed(0)}`
}

export default function ForecastGastos({ despesas, receitas, userId }: Props) {
  const dados = calcForecastGastos(despesas, receitas, userId, 6)

  const chartData = dados.map((d) => ({
    nome: d.label,
    Receitas: d.receitas,
    Gastos: d.gastos,
    Saldo: d.saldo,
  }))

  const temDados = dados.some(d => d.gastos > 0 || d.receitas > 0)

  return (
    <div className="relatorio-section">
      <p className="forecast-aviso">
        Projeção dos próximos 6 meses: despesas já lançadas (parcelas e recorrências), gastos previstos
        e a sua cota das despesas da família, contra as suas receitas.
      </p>

      {!temDados ? (
        <div className="estado-vazio-rel">Nenhuma despesa ou receita futura encontrada.</div>
      ) : (
        <>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                <defs>
                  <linearGradient id="gradReceitas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={C.receitas.linha} stopOpacity={0.18} />
                    <stop offset="95%" stopColor={C.receitas.linha} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradGastos" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={C.despesas.linha} stopOpacity={0.18} />
                    <stop offset="95%" stopColor={C.despesas.linha} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F2F6" />
                <XAxis dataKey="nome" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={fmtEixo} width={70} />
                <Tooltip formatter={(v) => fmt(Number(v))} />
                <Legend />
                <ReferenceLine y={0} stroke="#E0E0E0" />
                <Area type="monotone" dataKey="Receitas" stroke={C.receitas.linha} fill="url(#gradReceitas)" strokeWidth={2} dot={{ r: 3, fill: C.receitas.linha }} />
                <Area type="monotone" dataKey="Gastos" stroke={C.despesas.linha} fill="url(#gradGastos)" strokeWidth={2} dot={{ r: 3, fill: C.despesas.linha }} />
                <Area type="monotone" dataKey="Saldo" stroke={C.saldo.linha} fill="none" strokeWidth={2} strokeDasharray="5 4" dot={{ r: 3, fill: C.saldo.linha }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="forecast-tabela">
            <div className="ft-header">
              <span>Mês</span>
              <span className="serie-th"><i className="serie-ponto" style={{ background: C.receitas.linha }} />Receitas</span>
              <span className="serie-th"><i className="serie-ponto" style={{ background: C.despesas.linha }} />Gastos</span>
              <span className="serie-th"><i className="serie-ponto" style={{ background: C.saldo.linha }} />Saldo</span>
            </div>
            {dados.map((d) => (
              <div key={`${d.mes}-${d.ano}`} className="ft-row">
                <span className="ft-mes">{d.label}</span>
                <span className="serie-val" style={{ color: C.receitas.texto }}>{fmt(d.receitas)}</span>
                <span className="serie-val" style={{ color: C.despesas.texto }}>{fmt(d.gastos)}</span>
                <span className={`serie-val ${d.saldo < 0 ? 'negativo' : ''}`} style={{ color: C.saldo.texto }}>
                  {d.saldo >= 0 ? '+' : ''}{fmt(d.saldo)}
                </span>
              </div>
            ))}
          </div>
        </>
      )}

      <style>{`
        .serie-th { display: inline-flex; align-items: center; gap: 5px; }
        .serie-ponto { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .serie-val { font-size: 0.8rem; font-weight: 600; font-variant-numeric: tabular-nums; }
        .serie-val.negativo { background: rgba(231,76,60,0.08); border-radius: 6px; padding: 1px 6px; width: fit-content; }
        .forecast-aviso { font-size: 0.8rem; color: #95A5A6; margin-bottom: 1.25rem; line-height: 1.5; }
        .chart-wrap { margin-bottom: 1.25rem; }
        .forecast-tabela { display: flex; flex-direction: column; gap: 0.4rem; }
        .ft-header {
          display: grid; grid-template-columns: 1.1fr 1fr 1fr 1.1fr; gap: 0.5rem;
          padding: 0 0.75rem; font-size: 0.65rem; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.06em; color: #95A5A6;
        }
        .ft-row {
          display: grid; grid-template-columns: 1.1fr 1fr 1fr 1.1fr; gap: 0.5rem;
          align-items: center; padding: 0.65rem 0.75rem;
          background: #F8F9FA; border-radius: 10px;
        }
        .ft-mes { font-size: 0.82rem; font-weight: 700; color: #2D3436; }

        @media (max-width: 500px) {
          .ft-header, .ft-row { grid-template-columns: 0.9fr 1fr 1fr 1fr; gap: 0.35rem; padding-left: 0.6rem; padding-right: 0.6rem; }
          .serie-val, .ft-mes { font-size: 0.74rem; }
        }
      `}</style>
    </div>
  )
}
