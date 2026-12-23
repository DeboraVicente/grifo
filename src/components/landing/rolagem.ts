import { useEffect, useState, type RefObject } from 'react'

const limitar = (n: number) => Math.min(1, Math.max(0, n))
const CONSULTA = '(prefers-reduced-motion: no-preference) and (min-height: 560px)'

/** Cenas só andam com a rolagem se a pessoa aceita movimento e a tela tem altura para elas. */
export function useCenasVivas() {
  const [vivas, setVivas] = useState(() => window.matchMedia(CONSULTA).matches)
  useEffect(() => {
    const mq = window.matchMedia(CONSULTA)
    const aoMudar = () => setVivas(mq.matches)
    mq.addEventListener('change', aoMudar)
    return () => mq.removeEventListener('change', aoMudar)
  }, [])
  return vivas
}

/** Quanto da rolagem (em alturas de palco) separa uma cena da outra. Igual ao --passo do CSS. */
export const PASSO = 1.3
const ENTRADA = 0.42

/**
 * Escreve o andamento da rolagem em variáveis CSS:
 *  - [data-abertura]: --p de 0 a 1
 *  - [data-cena]: --t (entrada da cena) e --q (rolagem da tela dentro do celular)
 *  - .lp: --mx e --my, posição do ponteiro de -1 a 1
 */
export function useRolagem(raiz: RefObject<HTMLElement | null>, vivas: boolean) {
  useEffect(() => {
    const el = raiz.current
    if (!el) return
    const abertura = el.querySelector<HTMLElement>('[data-abertura]')
    const palco = el.querySelector<HTMLElement>('[data-palco]')
    const cenas = [...el.querySelectorAll<HTMLElement>('[data-cena]')]
    let pedido = 0

    const pintar = () => {
      pedido = 0
      el.classList.toggle('lp-rolou', window.scrollY > 24)
      if (!vivas) return
      if (abertura) {
        const r = abertura.getBoundingClientRect()
        const fixo = abertura.firstElementChild as HTMLElement
        abertura.style.setProperty('--p', limitar(-r.top / (r.height - fixo.offsetHeight)).toFixed(4))
      }
      if (palco) {
        const alturaCena = (palco.firstElementChild as HTMLElement).offsetHeight
        const u = -palco.getBoundingClientRect().top / (alturaCena * PASSO)
        cenas.forEach((c, i) => {
          c.style.setProperty('--t', (i === 0 ? 1 : limitar((u - (i - ENTRADA)) / ENTRADA)).toFixed(4))
          c.style.setProperty('--q', limitar((u - i + 0.05) / (1 - ENTRADA)).toFixed(4))
        })
      }
    }
    const pedir = () => { if (!pedido) pedido = requestAnimationFrame(pintar) }
    const mover = (e: PointerEvent) => {
      if (!vivas || e.pointerType !== 'mouse') return
      el.style.setProperty('--mx', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3))
      el.style.setProperty('--my', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3))
    }

    pintar()
    window.addEventListener('scroll', pedir, { passive: true })
    window.addEventListener('resize', pedir)
    window.addEventListener('pointermove', mover, { passive: true })
    return () => {
      cancelAnimationFrame(pedido)
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', pedir)
      window.removeEventListener('pointermove', mover)
    }
  }, [raiz, vivas])
}
