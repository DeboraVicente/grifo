/** Estilos compartilhados dos gastos previstos (cards, formulários e alerta do Início). */
export default function EstilosPrevistos() {
  return (
    <style>{`
      .gp-lista { display: grid; gap: 0.85rem; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); }

      .gp-card {
        background: #FFF; border: 1px solid #F6EBDD; border-radius: 18px; padding: 1rem;
        display: flex; flex-direction: column; gap: 0.7rem; box-shadow: 0 4px 12px rgba(53,17,46,0.03);
      }
      .gp-card.gp-chegando { border-color: #F6E3B4; }
      .gp-card.gp-atrasado { border-color: #F5C6C6; }
      .gp-card-topo { display: flex; align-items: center; gap: 0.75rem; }
      .gp-card-icone { width: 40px; height: 40px; border-radius: 12px; background: #FFF9EE; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
      .gp-card-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
      .gp-card-info strong { color: #35112E; font-size: 0.98rem; }
      .gp-card-info span { color: #806878; font-size: 0.8rem; }

      .gp-menu-wrap { position: relative; }
      .gp-icone-btn { background: none; border: none; color: #806878; padding: 6px; border-radius: 8px; cursor: pointer; }
      .gp-menu { position: absolute; right: 0; top: 34px; z-index: 20; background: #FFF; border: 1px solid #F6EBDD; border-radius: 12px; box-shadow: 0 10px 30px rgba(53,17,46,0.1); padding: 0.35rem; min-width: 190px; }
      .gp-menu button { display: flex; align-items: center; gap: 0.5rem; width: 100%; padding: 0.65rem 0.7rem; border: none; background: none; border-radius: 8px; font-weight: 600; font-size: 0.86rem; color: #35112E; cursor: pointer; font-family: inherit; }
      .gp-menu button:hover { background: #FFF9EE; }
      .gp-menu .gp-perigo { color: #C93B2B; }

      .gp-prazo { display: flex; align-items: center; justify-content: space-between; }
      .gp-pill { font-size: 0.74rem; font-weight: 700; padding: 0.25rem 0.6rem; border-radius: 999px; }
      .gp-pill-em-dia { background: #F6EBDD; color: #6B4F63; }
      .gp-pill-chegando { background: #FFF4D6; color: #8A5A00; }
      .gp-pill-atrasado { background: #FDE8E8; color: #C0392B; }
      .gp-data { color: #806878; font-size: 0.8rem; }

      .gp-barra { height: 7px; background: #F6EBDD; border-radius: 4px; overflow: hidden; }
      .gp-barra div { height: 100%; background: #F0B93A; border-radius: 4px; transition: width 0.4s; }
      .gp-valores { display: flex; justify-content: space-between; font-size: 0.78rem; color: #6B4F63; }

      .gp-lembrete { display: flex; align-items: center; gap: 0.45rem; background: #FFF5DC; border: 1px solid #F3E7C9; color: #6B4F63; border-radius: 10px; padding: 0.55rem 0.7rem; font-size: 0.83rem; }
      .gp-lembrete strong { color: #8A5A00; }
      .gp-lembrete svg { color: #8A5A00; flex-shrink: 0; }

      .gp-card-acoes { display: flex; gap: 0.5rem; }
      .gp-card-acoes button { flex: 1; justify-content: center; }

      .gp-btn, .gp-btn-sec, .gp-btn-ghost {
        display: inline-flex; align-items: center; gap: 0.4rem; border-radius: 12px; padding: 0.7rem 1.1rem;
        font-weight: 700; font-size: 0.88rem; cursor: pointer; font-family: inherit;
      }
      .gp-btn { background: #F0B93A; color: #35112E; border: none; }
      .gp-btn:disabled { opacity: 0.5; }
      .gp-btn-sec { background: #FFF9EE; color: #35112E; border: 1px solid #F6EBDD; }
      .gp-btn-ghost { background: none; color: #6B4F63; border: 1px solid #F6EBDD; }

      .gp-form { display: flex; flex-direction: column; gap: 1.05rem; }
      .gp-linha { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
      .gp-field { display: flex; flex-direction: column; gap: 0.4rem; min-width: 0; }
      .gp-field label { color: #806878; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; }
      .gp-field input, .gp-field select, .gp-inline input {
        background: #FFF9EE; border: 1px solid #F6EBDD; border-radius: 12px; color: #35112E;
        padding: 0.75rem 0.9rem; outline: none; width: 100%; min-width: 0;
      }
      .gp-field input:focus, .gp-field select:focus { border-color: #F0B93A; background: #FFF; }
      .gp-hint { font-size: 0.78rem; color: #806878; }
      .gp-chips, .gp-modelos { display: flex; flex-wrap: wrap; gap: 0.45rem; }
      .gp-chip { background: #FFF9EE; border: 1px solid #F6EBDD; color: #6B4F63; border-radius: 999px; padding: 0.45rem 0.85rem; font-size: 0.83rem; font-weight: 600; cursor: pointer; font-family: inherit; }
      .gp-chip.on { background: #FFF5DC; border-color: #F0B93A; color: #8A5A00; }
      .gp-inline { display: flex; align-items: center; gap: 0.5rem; color: #6B4F63; font-size: 0.88rem; margin-top: 0.35rem; }
      .gp-inline input { width: 80px; text-align: center; }
      .gp-dica { background: #FFF5DC; border: 1px solid #F3E7C9; border-radius: 12px; padding: 0.7rem 0.9rem; font-size: 0.85rem; color: #6B4F63; line-height: 1.45; }
      .gp-dica strong { color: #8A5A00; }
      .gp-acoes { display: flex; justify-content: flex-end; gap: 0.6rem; padding-top: 0.25rem; }

      .gp-segmento { display: flex; background: #F6EBDD; border-radius: 12px; padding: 3px; }
      .gp-segmento button { flex: 1; border: none; background: none; border-radius: 10px; padding: 0.55rem; font-weight: 700; color: #806878; cursor: pointer; font-family: inherit; font-size: 0.88rem; }
      .gp-segmento button.on { background: #FFF; color: #35112E; box-shadow: 0 1px 4px rgba(53,17,46,0.06); }

      .gp-resumo-conclusao { background: #FFF9EE; border-radius: 12px; padding: 0.75rem 0.9rem; display: flex; flex-direction: column; gap: 0.4rem; }
      .gp-resumo-conclusao div { display: flex; justify-content: space-between; font-size: 0.86rem; color: #6B4F63; }
      .gp-resumo-conclusao strong { color: #35112E; }
      .gp-neg { color: #C0392B !important; } .gp-pos { color: #1B7F4B !important; }
      .gp-check { display: flex; align-items: flex-start; gap: 0.55rem; font-size: 0.88rem; color: #35112E; cursor: pointer; }
      .gp-check input { width: 18px; height: 18px; accent-color: #F0B93A; margin-top: 1px; flex-shrink: 0; }

      /* Alerta no Início */
      .gp-alerta {
        position: relative; width: 100%; text-align: left; cursor: pointer; font-family: inherit;
        background: #FFF; border: 1px solid #F3E7C9; border-radius: 18px; padding: 0.9rem 2.4rem 0.9rem 1rem;
        display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem; box-shadow: 0 4px 12px rgba(240,185,58,0.08);
      }
      .gp-alerta:active { transform: scale(0.99); }
      .gp-alerta-topo { display: flex; justify-content: space-between; align-items: baseline; gap: 0.5rem; flex-wrap: wrap; }
      .gp-alerta-topo strong { color: #35112E; font-size: 0.95rem; }
      .gp-alerta-topo span { color: #8A5A00; font-size: 0.8rem; font-weight: 700; }
      .gp-alerta-item { display: flex; align-items: center; gap: 0.5rem; font-size: 0.86rem; color: #35112E; }
      .gp-alerta-nome { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .gp-alerta-det { color: #806878; font-size: 0.8rem; white-space: nowrap; }
      .gp-txt-chegando, .gp-ico-chegando { color: #8A5A00; }
      .gp-txt-atrasado, .gp-ico-atrasado { color: #C0392B; }
      .gp-ico-reserva { color: #8A5A00; }
      .gp-alerta-mais { font-size: 0.78rem; color: #806878; }
      .gp-alerta-seta { position: absolute; right: 0.8rem; top: 50%; transform: translateY(-50%); color: #B09CAA; }

      .gp-topo { display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 1rem; flex-wrap: wrap; }
      .gp-total { display: flex; flex-direction: column; }
      .gp-total span { font-size: 0.72rem; color: #806878; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; }
      .gp-total strong { font-size: 1.4rem; color: #35112E; }
      .gp-vazio { text-align: center; padding: 3rem 1rem; color: #806878; display: flex; flex-direction: column; align-items: center; gap: 0.75rem; }
      .gp-vazio p { max-width: 320px; line-height: 1.5; font-size: 0.9rem; }
    `}</style>
  )
}
