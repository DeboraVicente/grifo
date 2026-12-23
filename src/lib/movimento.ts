import { useEffect, useRef, useState } from 'react'

export const semMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Número que corre até o novo valor em vez de trocar de repente. */
export function useContagem(alvo: number, duracao = 700) {
  const [valor, setValor] = useState(() => (semMovimento() ? alvo : 0))
  const atual = useRef(valor)

  useEffect(() => {
    const inicio = atual.current
    const t0 = performance.now()
    const tempo = semMovimento() ? 0 : duracao
    let quadro = 0
    const passo = (agora: number) => {
      const t = tempo ? Math.min(1, Math.max(0, (agora - t0) / tempo)) : 1
      atual.current = t === 1 ? alvo : inicio + (alvo - inicio) * (1 - (1 - t) ** 4)
      setValor(atual.current)
      if (t < 1) quadro = requestAnimationFrame(passo)
    }
    quadro = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(quadro)
  }, [alvo, duracao])

  return valor
}

/** Moedas saltam do ponto indicado (ou do meio da tela). Só enfeite: não bloqueia toques. */
export function soltarMoedas(origem?: Element | null, quantidade = 16) {
  if (semMovimento()) return
  const r = origem?.getBoundingClientRect()
  const x = r ? r.left + r.width / 2 : window.innerWidth / 2
  const y = r ? r.top + r.height / 2 : window.innerHeight * 0.55
  const caixa = document.createElement('div')
  caixa.className = 'moedas'
  caixa.setAttribute('aria-hidden', 'true')
  document.body.appendChild(caixa)

  const voos = Array.from({ length: quantidade }, () => {
    const m = document.createElement('i')
    const tam = 16 + Math.random() * 20
    m.style.cssText = `left:${x - tam / 2}px;top:${y - tam / 2}px;width:${tam}px;height:${tam}px`
    caixa.appendChild(m)
    const dx = (Math.random() - 0.5) * Math.min(620, window.innerWidth * 0.95)
    const alto = 140 + Math.random() * 220
    const giro = 360 + Math.random() * 720
    return m.animate([
      { transform: 'translate(0,0) rotateY(0) scale(.4)', opacity: 1, easing: 'cubic-bezier(.15,.7,.4,1)' },
      { transform: `translate(${dx * 0.6}px,${-alto}px) rotateY(${giro * 0.5}deg) scale(1)`, opacity: 1, offset: 0.4, easing: 'cubic-bezier(.5,0,.9,.6)' },
      { transform: `translate(${dx}px,${window.innerHeight - y + 60}px) rotateY(${giro}deg) scale(1)`, opacity: 1 },
    ], { duration: 1100 + Math.random() * 600, fill: 'forwards' }).finished
  })
  void Promise.allSettled(voos).then(() => caixa.remove())
}
