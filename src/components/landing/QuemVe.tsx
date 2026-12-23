import { useState } from 'react'
import { CreditCard, Lock, Users } from 'lucide-react'

type Pessoa = 'Marina' | 'Caio'
const ITENS: { nome: string; valor: string; tipo: 'Familiar' | 'Pessoal' | 'Cartão'; dono?: Pessoa }[] = [
  { nome: 'Aluguel', valor: 'R$ 2.200', tipo: 'Familiar' },
  { nome: 'Academia', valor: 'R$ 110', tipo: 'Pessoal', dono: 'Marina' },
  { nome: 'Mercado do mês', valor: 'R$ 980', tipo: 'Familiar' },
  { nome: 'Cartão da Marina', valor: 'R$ 5.000', tipo: 'Cartão', dono: 'Marina' },
  { nome: 'Futebol', valor: 'R$ 90', tipo: 'Pessoal', dono: 'Caio' },
]
const ICONE = { Familiar: Users, Pessoal: Lock, Cartão: CreditCard }

/** Demonstração: o que cada pessoa da família enxerga. */
export default function QuemVe() {
  const [quem, setQuem] = useState<Pessoa>('Marina')
  const outro: Pessoa = quem === 'Marina' ? 'Caio' : 'Marina'
  const ocultos = ITENS.filter((i) => i.dono === outro).length

  return (
    <div className="lp-quemve">
      <div className="lp-troca" role="group" aria-label="Ver o app como">
        <i style={{ transform: `translateX(${quem === 'Marina' ? 0 : 100}%)` }} aria-hidden="true" />
        {(['Marina', 'Caio'] as const).map((p) => (
          <button key={p} type="button" aria-pressed={quem === p} onClick={() => setQuem(p)}>{p} vê</button>
        ))}
      </div>
      <ul>
        {ITENS.map(({ nome, valor, tipo, dono }) => {
          const Icone = ICONE[tipo]
          const some = dono === outro
          return (
            <li key={nome} className={some ? 'some' : ''} aria-hidden={some}>
              <div><Icone size={20} /><span><strong>{nome}</strong>{tipo}</span><b>{valor}</b></div>
            </li>
          )
        })}
      </ul>
      <p aria-live="polite">{ocultos === 1 ? `1 item é só de ${outro}` : `${ocultos} itens são só de ${outro}`}. Para {quem}, nem aparece.</p>
    </div>
  )
}
