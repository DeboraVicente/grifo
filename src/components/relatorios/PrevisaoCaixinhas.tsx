import type { Caixinha } from '../../types'
import CategoryIcon from '../ui/CategoryIcon'
import { fmtMesAno, previsaoConclusao, type PrevisaoConclusao } from '../../lib/caixinhas'
import { LinhaPrevisao } from '../caixinhas/PrevisaoConclusao'

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

/**
 * Relatório "Caixinhas": quando cada caixinha com meta deve ser concluída, pelo ritmo
 * dos aportes desde o início. As que atrasam em relação ao prazo aparecem primeiro;
 * as já concluídas ficam no fim.
 */
export default function PrevisaoCaixinhas({ caixinhas }: { caixinhas: Caixinha[] }) {
  const peso = (p: PrevisaoConclusao) =>
    p.concluida ? 3 : p.situacao === 'atrasada' ? 0 : p.situacao === 'sem-ritmo' ? 1 : 2
  const itens = caixinhas
    .map((c) => ({ c, p: previsaoConclusao(c) }))
    .filter((x): x is { c: Caixinha; p: PrevisaoConclusao } => !!x.p)
    .sort((a, b) => peso(a.p) - peso(b.p) || (a.p.noRitmo ?? '9999').localeCompare(b.p.noRitmo ?? '9999'))

  if (itens.length === 0) {
    return (
      <div className="estado-vazio-rel">
        Nenhuma caixinha com meta.<br />Defina um valor de meta numa caixinha para ver quando ela fica pronta.
      </div>
    )
  }

  const atrasadas = itens.filter((x) => x.p.situacao === 'atrasada' && !x.p.concluida).length

  return (
    <div className="relatorio-section">
      <p className="pcx-aviso">
        Previsão pelo ritmo dos aportes desde o início de cada caixinha (depósitos + rendimentos − retiradas, por mês).
        {atrasadas > 0 && <> <strong>{atrasadas} {atrasadas === 1 ? 'caixinha atrasa' : 'caixinhas atrasam'}</strong> em relação ao prazo.</>}
      </p>

      <div className="pcx-lista">
        {itens.map(({ c, p }) => {
          const pct = c.valorMeta ? Math.min(100, (c.valorAtual / c.valorMeta) * 100) : 0
          return (
            <div key={c.id} className={`pcx-item ${p.concluida ? 'concluida' : ''}`}>
              <span className="pcx-icone"><CategoryIcon categoria={c.categoria} size={18} color="#636e72" /></span>
              <div className="pcx-info">
                <div className="pcx-linha">
                  <span className="pcx-nome">{c.nome}</span>
                  <span className="pcx-valor">{fmt(c.valorAtual)} <small>/ {fmt(c.valorMeta!)}</small></span>
                </div>
                <div className="pcx-barra"><span style={{ width: `${pct}%` }} /></div>
                <div className="pcx-linha">
                  <LinhaPrevisao previsao={p} />
                  <span className="pcx-pct">{pct.toFixed(0)}%</span>
                </div>
                {!p.concluida && (
                  <div className="pcx-detalhes">
                    <span>Ritmo <strong>{p.ritmoMensal > 0 ? `${fmt(p.ritmoMensal)}/mês` : '—'}</strong></span>
                    <span>Falta <strong>{fmt(p.falta)}</strong></span>
                    {p.pelaMeta && <span>Pelo aporte mensal <strong>{fmtMesAno(p.pelaMeta)}</strong></span>}
                    {p.prazo && <span>Prazo <strong>{fmtMesAno(p.prazo)}</strong></span>}
                    {p.necessarioPorMes !== null && p.situacao !== 'no-prazo' && (
                      <span className="alerta">Para o prazo <strong>{fmt(p.necessarioPorMes)}/mês</strong></span>
                    )}
                  </div>
                )}
                {p.poucosDados && !p.concluida && p.ritmoMensal > 0 && (
                  <span className="pcx-obs">Pouco histórico (menos de 2 meses): a previsão pode mudar bastante.</span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <style>{`
        .pcx-aviso { font-size: 0.8rem; color: #95A5A6; margin-bottom: 1rem; line-height: 1.5; }
        .pcx-aviso strong { color: #B9690F; }
        .pcx-lista { display: flex; flex-direction: column; gap: 0.6rem; }
        .pcx-item { display: flex; gap: 0.75rem; align-items: flex-start; background: #F8F9FA; border-radius: 14px; padding: 0.85rem 0.9rem; }
        .pcx-item.concluida { opacity: 0.65; }
        .pcx-icone { width: 38px; height: 38px; border-radius: 12px; background: #fff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .pcx-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
        .pcx-linha { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
        .pcx-nome { font-size: 0.9rem; font-weight: 600; color: #2D3436; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
        .pcx-valor { font-size: 0.85rem; font-weight: 700; color: #2D3436; white-space: nowrap; font-variant-numeric: tabular-nums; }
        .pcx-valor small { font-weight: 500; color: #95A5A6; }
        .pcx-barra { height: 6px; background: #ECEFF1; border-radius: 3px; overflow: hidden; }
        .pcx-barra > span { display: block; height: 100%; background: linear-gradient(90deg, #C8A45A, #D4AF37); border-radius: 3px; }
        .pcx-pct { font-size: 0.72rem; color: #95A5A6; font-variant-numeric: tabular-nums; }
        .pcx-detalhes { display: flex; flex-wrap: wrap; gap: 0.25rem 0.9rem; font-size: 0.74rem; color: #95A5A6; margin-top: 2px; }
        .pcx-detalhes strong { color: #2D3436; font-weight: 600; font-variant-numeric: tabular-nums; }
        .pcx-detalhes .alerta, .pcx-detalhes .alerta strong { color: #B9690F; }
        .pcx-obs { font-size: 0.72rem; color: #95A5A6; font-style: italic; }
      `}</style>
    </div>
  )
}
