import { CalendarCheck, CalendarClock, TrendingUp, AlertTriangle } from 'lucide-react'
import type { PrevisaoConclusao as Previsao } from '../../lib/caixinhas'
import { fmtMesAno } from '../../lib/caixinhas'

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

/** Frase curta da previsão, para cards e listas: "Conclui em mar/27 · 2 meses depois do prazo". */
function textoPrevisao(p: Previsao): string {
  if (p.concluida) return 'Meta batida'
  if (!p.noRitmo) return 'Sem aportes para prever a conclusão'
  const base = `Conclui em ${fmtMesAno(p.noRitmo)}`
  if (p.situacao === 'atrasada') return `${base} · ${p.mesesDeAtraso} ${p.mesesDeAtraso === 1 ? 'mês' : 'meses'} depois do prazo`
  if (p.situacao === 'no-prazo' && p.prazo) return `${base} · dentro do prazo`
  return base
}

/** Linha compacta com ícone (card da caixinha e Início). */
export function LinhaPrevisao({ previsao: p }: { previsao: Previsao }) {
  const tom = p.concluida ? 'ok' : p.situacao === 'atrasada' || p.situacao === 'sem-ritmo' ? 'alerta' : 'ok'
  return (
    <span className={`pc-linha ${tom}`}>
      {p.concluida ? <CalendarCheck size={12} /> : p.situacao === 'atrasada' ? <AlertTriangle size={12} /> : <CalendarClock size={12} />}
      {textoPrevisao(p)}
      <style>{`
        .pc-linha { display: inline-flex; align-items: center; gap: 4px; font-size: 0.72rem; font-weight: 600; }
        .pc-linha.ok { color: #1E8449; }
        .pc-linha.alerta { color: #B9690F; }
      `}</style>
    </span>
  )
}

/** Bloco completo da previsão (diálogo da caixinha). */
export function DetalhePrevisao({ previsao: p }: { previsao: Previsao }) {
  if (p.concluida) {
    return (
      <div className="pc-bloco ok">
        <CalendarCheck size={16} /> <strong>Meta batida!</strong>
        <style>{estilos}</style>
      </div>
    )
  }
  return (
    <div className={`pc-bloco ${p.situacao === 'atrasada' || p.situacao === 'sem-ritmo' ? 'alerta' : 'ok'}`}>
      <div className="pc-topo">
        <span className="pc-rotulo">Previsão de conclusão</span>
        <strong className="pc-data">{p.noRitmo ? fmtMesAno(p.noRitmo) : '—'}</strong>
      </div>
      <ul className="pc-lista">
        <li>
          <TrendingUp size={13} />
          {p.ritmoMensal > 0
            ? <>No ritmo dos aportes desde o início: <strong>{fmt(p.ritmoMensal)}/mês</strong>, faltam {fmt(p.falta)}.</>
            : <>Ainda não há aportes para calcular o ritmo. Faltam {fmt(p.falta)}.</>}
        </li>
        {p.pelaMeta && (
          <li><CalendarClock size={13} /> Seguindo o aporte mensal definido, conclui em <strong>{fmtMesAno(p.pelaMeta)}</strong>.</li>
        )}
        {p.prazo && (
          <li>
            <CalendarCheck size={13} />
            Prazo: <strong>{fmtMesAno(p.prazo)}</strong>
            {p.situacao === 'atrasada' && <> · no ritmo atual atrasa {p.mesesDeAtraso} {p.mesesDeAtraso === 1 ? 'mês' : 'meses'}</>}
            {p.situacao === 'no-prazo' && <> · no ritmo atual chega a tempo</>}
          </li>
        )}
        {p.necessarioPorMes !== null && p.situacao !== 'no-prazo' && (
          <li><AlertTriangle size={13} /> Para chegar no prazo, guarde <strong>{fmt(p.necessarioPorMes)}/mês</strong>.</li>
        )}
        {p.poucosDados && p.ritmoMensal > 0 && (
          <li className="pc-obs">Previsão com pouco histórico (menos de 2 meses): pode mudar bastante.</li>
        )}
      </ul>
      <style>{estilos}</style>
    </div>
  )
}

const estilos = `
  .pc-bloco { display: flex; flex-direction: column; gap: 0.5rem; border-radius: 14px; padding: 0.85rem 0.9rem; border: 1px solid; }
  .pc-bloco.ok { background: rgba(39,174,96,0.05); border-color: rgba(39,174,96,0.2); color: #1E8449; }
  .pc-bloco.alerta { background: rgba(230,126,34,0.06); border-color: rgba(230,126,34,0.25); }
  .pc-bloco.ok > strong { color: #1E8449; }
  .pc-topo { display: flex; justify-content: space-between; align-items: baseline; gap: 0.5rem; }
  .pc-rotulo { font-size: 0.72rem; font-weight: 700; color: #95A5A6; text-transform: uppercase; letter-spacing: 0.05em; }
  .pc-data { font-size: 1.15rem; font-weight: 800; color: #2D3436; }
  .pc-bloco.alerta .pc-data { color: #B9690F; }
  .pc-lista { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.35rem; }
  .pc-lista li { display: flex; align-items: flex-start; gap: 0.4rem; font-size: 0.8rem; color: #636E72; line-height: 1.4; }
  .pc-lista li svg { flex-shrink: 0; margin-top: 2px; color: #95A5A6; }
  .pc-lista strong { color: #2D3436; }
  .pc-lista .pc-obs { font-size: 0.74rem; color: #95A5A6; font-style: italic; }
`
