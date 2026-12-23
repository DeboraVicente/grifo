import { useState } from 'react'
import { Pencil, Trash2, ArrowUp, ArrowDown, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react'
import type { Caixinha, MovimentoCaixinha } from '../../types'
import CategoryIcon from '../ui/CategoryIcon'

interface Props {
  caixinha: Caixinha
  onEditar: () => void
  onRemover: () => void
  onDepositar: () => void
  onRetirar: () => void
  onRendimento: () => void
  onRemoverMovimento?: (m: MovimentoCaixinha) => void
}

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function CaixinhaCard({ caixinha, onEditar, onRemover, onDepositar, onRetirar, onRendimento, onRemoverMovimento }: Props) {
  const [expandido, setExpandido] = useState(false)

  const progresso = caixinha.valorMeta
    ? Math.min((caixinha.valorAtual / caixinha.valorMeta) * 100, 100)
    : null

  const sugestaoMensal = (() => {
    if (!caixinha.valorMeta || !caixinha.dataObjetivo) return null
    const falta = caixinha.valorMeta - caixinha.valorAtual
    if (falta <= 0) return null
    const alvo = new Date(caixinha.dataObjetivo + 'T12:00:00')
    const hoje = new Date()
    const meses = Math.max(1, (alvo.getFullYear() - hoje.getFullYear()) * 12 + (alvo.getMonth() - hoje.getMonth()))
    return { valor: falta / meses, meses, data: alvo.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' }) }
  })()

  const ultimosMovimentos = [...(caixinha.historico ?? [])]
    .sort((a, b) => b.data.localeCompare(a.data))
    .slice(0, 5)

  return (
    <div className="caixinha-card">
      <div className="card-main" onClick={() => setExpandido((v) => !v)}>
        <div className="card-icon"><CategoryIcon categoria={caixinha.categoria} size={22} color="#6B4F63" /></div>
        <div className="card-info">
          <div className="card-nome">{caixinha.nome}</div>
          {caixinha.valorMeta && (
            <div className="card-meta">
              Meta: {fmt(caixinha.valorMeta)}
              {progresso !== null && <span className="pct"> · {progresso.toFixed(0)}%</span>}
              {caixinha.dataObjetivo && (
                <span className="data-objetivo"> · até {new Date(caixinha.dataObjetivo + 'T12:00:00').toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })}</span>
              )}
            </div>
          )}
          {sugestaoMensal && (
            <div className="card-sugestao">
              💡 {fmt(sugestaoMensal.valor)}/mês por {sugestaoMensal.meses} {sugestaoMensal.meses === 1 ? 'mês' : 'meses'}
            </div>
          )}
        </div>
        <div className="card-saldo">
          <span>{fmt(caixinha.valorAtual)}</span>
          {caixinha.valorMeta && caixinha.valorAtual >= caixinha.valorMeta && (
            <span className="badge-meta"><CheckCircle2 size={10} /> meta</span>
          )}
        </div>
      </div>

      {/* Barra de progresso */}
      {progresso !== null && (
        <div className="progresso-bar">
          <div className="progresso-fill" style={{ width: `${progresso}%` }} />
        </div>
      )}

      {expandido && (
        <div className="card-detalhes">
          {/* Ações rápidas */}
          <div className="acoes-rapidas">
            <button className="btn-depositar" onClick={onDepositar}><ArrowUp size={14} /> Depositar</button>
            <button className="btn-retirar" onClick={onRetirar} disabled={caixinha.valorAtual <= 0}><ArrowDown size={14} /> Retirar</button>
            <button className="btn-rendimento" onClick={onRendimento}><TrendingUp size={14} /> Rendimento</button>
          </div>

          {/* Histórico */}
          {ultimosMovimentos.length > 0 && (
            <div className="historico">
              <span className="historico-titulo">Últimos movimentos</span>
              {ultimosMovimentos.map((m) => (
                <div key={m.id} className="movimento-row">
                  <span className={`mov-tipo ${m.tipo}`}>
                    {m.tipo === 'entrada' ? <ArrowUp size={13} /> : m.tipo === 'rendimento' ? <Sparkles size={13} /> : <ArrowDown size={13} />}
                  </span>
                  <span className="mov-data">
                    {new Date(m.data + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                  </span>
                  {m.observacao && <span className="mov-obs">{m.observacao}</span>}
                  <span className={`mov-valor ${m.tipo}`}>{m.tipo === 'saida' ? '-' : '+'}{fmt(m.valor)}</span>
                  {onRemoverMovimento && (
                    <button type="button" className="mov-remover" aria-label={`Excluir movimento de ${fmt(m.valor)}`} title="Excluir movimento"
                      onClick={() => {
                        const tipo = m.tipo === 'entrada' ? 'depósito' : m.tipo === 'saida' ? 'retirada' : 'rendimento'
                        if (confirm(`Excluir o ${tipo} de ${fmt(m.valor)}? O saldo da caixinha será corrigido.`)) onRemoverMovimento(m)
                      }}>
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="card-acoes">
            <button className="acao-btn" onClick={onEditar}><Pencil size={14} /> Editar</button>
            <button className="acao-btn acao-remover" onClick={onRemover}><Trash2 size={14} /></button>
          </div>
        </div>
      )}

    <style>{`
      .caixinha-card { 
        background: #FFFFFF; 
        border: 1px solid #F6EBDD; 
        border-radius: 16px; 
        overflow: hidden; 
        transition: all 0.2s ease;
        box-shadow: 0 2px 8px rgba(53,17,46,0.02);
      }
      
      .caixinha-card:hover { 
        transform: translateY(-2px);
        box-shadow: 0 4px 16px rgba(53,17,46,0.06);
        border-color: #EFE2D0;
      }

      .card-main { 
        display: flex; 
        align-items: center; 
        gap: 1rem; 
        padding: 1.25rem; 
        cursor: pointer; 
      }

      .card-icon {
        width: 44px;
        height: 44px;
        background: #FFF9EE;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .card-info { flex: 1; min-width: 0; }
      
      .card-nome { 
        font-size: 1rem; 
        font-weight: 600; 
        color: #35112E; 
        margin-bottom: 2px;
      }

      .card-meta { color: #806878; font-size: 0.75rem; font-weight: 500; }
      .pct { color: #8A5A00; font-weight: 700; }
      .data-objetivo { color: #2F7DB8; font-weight: 600; }
      .card-sugestao {
        font-size: 0.72rem; color: #8A5A00; font-weight: 600; margin-top: 2px;
      }

      .card-saldo { 
        display: flex; 
        flex-direction: column; 
        align-items: flex-end; 
        gap: 4px; 
      }

      .card-saldo span { 
        color: #35112E; 
        font-size: 1.1rem; 
        font-weight: 700; 
        font-variant-numeric: tabular-nums; 
      }

      .badge-meta {
        font-size: 0.65rem !important;
        font-weight: 700;
        color: #1B7F4B !important;
        background: #E8F5E9;
        border-radius: 6px;
        padding: 2px 6px;
        text-transform: uppercase;
        display: inline-flex;
        align-items: center;
        gap: 3px;
      }

      /* Barra de progresso integrada */
      .progresso-bar { height: 4px; background: #F6EBDD; }
      .progresso-fill { 
        height: 100%; 
        background: linear-gradient(90deg, #F0B93A, #FFD06A); 
        border-radius: 0 2px 2px 0;
        transition: width 0.6s cubic-bezier(0.1, 0.5, 0.5, 1); 
      }

      .card-detalhes { 
        padding: 1.25rem; 
        background: #FFFBF3; 
        border-top: 1px solid #F6EBDD; 
        display: flex; 
        flex-direction: column; 
        gap: 1.25rem; 
      }

      .acoes-rapidas { display: flex; gap: 0.75rem; }

      .btn-depositar, .btn-retirar {
        flex: 1;
        display: flex; align-items: center; justify-content: center; gap: 0.4rem;
        padding: 0.75rem;
        border-radius: 12px;
        font-size: 0.85rem;
        cursor: pointer;
        transition: all 0.2s;
        font-family: inherit;
        font-weight: 700;
        border: none;
      }

      .btn-depositar {
        background: #E8F5E9;
        color: #1B7F4B;
      }
      .btn-depositar:hover { background: #1B7F4B; color: white; }

      .btn-retirar {
        background: #FFF5F5;
        color: #C93B2B;
      }
      .btn-retirar:hover:not(:disabled) { background: #C93B2B; color: white; }
      .btn-retirar:disabled { opacity: 0.4; cursor: not-allowed; }

      .btn-rendimento {
        background: #FFF5DC;
        color: #8A5A00;
        border: 1px solid rgba(240,185,58,0.25);
      }
      .btn-rendimento:hover { background: #F0B93A; color: #35112E; }

      .historico { display: flex; flex-direction: column; gap: 0.5rem; }
      
      .historico-titulo { 
        color: #806878; 
        font-size: 0.65rem; 
        font-weight: 700;
        letter-spacing: 0.05em; 
        text-transform: uppercase; 
      }

      .movimento-row { 
        display: flex; 
        align-items: center; 
        gap: 0.75rem; 
        font-size: 0.85rem; 
        padding: 0.6rem 0.75rem; 
        background: white;
        border-radius: 10px;
        border: 1px solid #F6EBDD;
      }

      .mov-data { color: #806878; font-size: 0.75rem; }
      .mov-obs { 
        color: #6B4F63; 
        flex: 1; 
        font-size: 0.8rem;
        font-style: italic; 
      }

      .mov-tipo.rendimento { color: #8A5A00; }
      .mov-valor { font-weight: 600; font-variant-numeric: tabular-nums; }
      .mov-valor.entrada { color: #1B7F4B; }
      .mov-valor.saida { color: #C93B2B; }
      .mov-valor.rendimento { color: #8A5A00; }
      .mov-remover { background: none; border: none; color: #A08A98; cursor: pointer; padding: 6px; margin: -6px -4px -6px 0; border-radius: 6px; display: flex; }
      .mov-remover:hover { color: #C93B2B; background: #FFF5F5; }

      .card-acoes { display: flex; gap: 0.5rem; }

      .acao-btn {
        flex: 1;
        display: flex; align-items: center; justify-content: center; gap: 0.4rem;
        background: white;
        border: 1px solid #E8D9C6;
        color: #6B4F63;
        border-radius: 10px;
        padding: 0.6rem;
        font-size: 0.75rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s;
      }
      
      .acao-btn:hover { background: #FFF9EE; border-color: #B09CAA; }
      .acao-remover { flex: 0; padding: 0.6rem 0.8rem; color: #C93B2B; }
      .acao-remover:hover { background: #FFF5F5; border-color: #FAB1A0; }
    `}</style>
    </div>
  )
}
