import { useContagem } from '../../lib/movimento'
import { fmt } from '../../hooks/useRelatorios'

/** Valor em reais que conta até o total. Leitores de tela recebem só o valor final. */
export default function Valor({ v }: { v: number }) {
  const n = useContagem(v)
  return <><span aria-hidden="true">{fmt(n)}</span><span className="so-leitor">{fmt(v)}</span></>
}
