import type { ReactNode } from 'react'
import mascote from '../../assets/landing/mascote.webp'

/** Estado vazio com o grifo de guarda. */
export default function Vazio({ children }: { children: ReactNode }) {
  return (
    <div className="estado-vazio">
      <img className="vazio-grifo" src={mascote} alt="" width={150} height={162} />
      {children}
    </div>
  )
}
