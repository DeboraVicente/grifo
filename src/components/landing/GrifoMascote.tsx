import { useRef } from 'react'
import mascote from '../../assets/landing/mascote.webp'
import { semMovimento, soltarMoedas } from '../../lib/movimento'

/** Mascote do Grifo. Ao toque, ele salta e solta moedas do tesouro. */
export default function GrifoMascote({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLButtonElement>(null)
  const tocar = () => {
    if (semMovimento()) return
    ref.current?.firstElementChild?.animate([
      { transform: 'none' },
      { transform: 'scale(1.06,.92)', offset: 0.18 },
      { transform: 'translateY(-13%) scale(.97,1.05)', offset: 0.5, easing: 'ease-in' },
      { transform: 'scale(1.04,.95)', offset: 0.8 },
      { transform: 'none' },
    ], { duration: 720, easing: 'ease-out' })
    soltarMoedas(ref.current, 18)
  }
  return (
    <button type="button" ref={ref} className={`lp-mascote ${className}`} onClick={tocar} aria-label="Grifo, o guardião do tesouro. Toque para ele saltar.">
      <img src={mascote} alt="" width={1001} height={1080} />
    </button>
  )
}
