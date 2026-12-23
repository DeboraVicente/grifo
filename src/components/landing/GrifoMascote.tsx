import mascote from '../../assets/landing/mascote.webp'

/** Mascote do Grifo: cabeça, asas e garras de águia, corpo de leão, sobre o tesouro que ele guarda. */
export default function GrifoMascote({ className, alt = '' }: { className?: string; alt?: string }) {
  return <img className={className} src={mascote} alt={alt} />
}
