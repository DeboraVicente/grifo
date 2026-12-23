import { useRef, type CSSProperties, type ReactNode } from 'react'
import { ArrowRight, CalendarClock, Plus } from 'lucide-react'
import GrifoMascote from '../components/landing/GrifoMascote'
import CalculadoraDivisao from '../components/landing/CalculadoraDivisao'
import QuemVe from '../components/landing/QuemVe'
import { useCenasVivas, useRolagem } from '../components/landing/rolagem'
import { soltarMoedas } from '../lib/movimento'
import moeda from '../assets/landing/moeda.webp'
import bau from '../assets/landing/bau.webp'
import telaFamilia from '../assets/landing/familia.webp'
import telaPrevistos from '../assets/landing/previstos.webp'
import telaCaixinhas from '../assets/landing/caixinhas.webp'
import telaProjecao from '../assets/landing/projecao.webp'
import telaCartoes from '../assets/landing/cartoes.webp'
import './landing.css'

const LINKS = [
  { href: '#divisao', label: 'Divisão' },
  { href: '#planejar', label: 'Planejamento' },
  { href: '#privacidade', label: 'Privacidade' },
  { href: '#duvidas', label: 'Dúvidas' },
]

const DUVIDAS = [
  { p: 'Preciso pagar para usar?', r: 'Não. Para criar a conta bastam nome, e-mail e senha. O Grifo não pede cartão de crédito.' },
  { p: 'Preciso baixar em uma loja?', r: 'Não. O Grifo abre no navegador. Se quiser, adicione à tela de início do celular e ele passa a abrir como um app.' },
  { p: 'O Grifo se conecta ao meu banco?', r: 'Não. Você lança os gastos e as receitas. O Grifo nunca pede a senha do banco nem o número do cartão.' },
  { p: 'Posso usar sozinho?', r: 'Pode. Despesas, cartões, previstos, caixinhas e relatórios funcionam sem família. Convide alguém quando fizer sentido.' },
  { p: 'Como a divisão é calculada?', r: 'O Grifo soma as receitas de cada pessoa no mês e divide as despesas da família na mesma proporção. Se ninguém lançou receita, divide em partes iguais.' },
  { p: 'E se eu quiser sair?', r: 'Você exclui a conta dentro do próprio app, na tela Conta, confirmando com a sua senha.' },
]

interface Cena {
  id: string
  cor: string
  /** De onde a cena entra: rasga de baixo, da direita, ou tomba inclinada */
  entra: 'baixo' | 'direita' | 'tomba'
  titulo: string
  texto: string
  tela: string
  alt: string
  altura: number
  enfeite: ReactNode
}

function Moeda({ className = '' }: { className?: string }) {
  return (
    <button type="button" className={`lp-moeda ${className}`} aria-label="Moeda do grifo" onClick={(e) => soltarMoedas(e.currentTarget, 8)}>
      <img src={moeda} alt="" width={448} height={539} />
    </button>
  )
}

const CENAS: Cena[] = [
  {
    id: 'divisao', cor: 'lp-ouro', entra: 'baixo', titulo: 'Quem ganha mais, paga mais',
    texto: 'As despesas da família são divididas na proporção da renda. No fim do mês, o Grifo mostra quem transfere quanto para quem.',
    tela: telaFamilia, altura: 2051, alt: 'Divisão da família: Marina com 60%, Caio com 40%, e Caio transfere R$ 228 para Marina',
    enfeite: <><Moeda className="lp-e1" /><Moeda className="lp-e2 lp-mini" /></>,
  },
  {
    id: 'planejar', cor: 'lp-coral', entra: 'direita', titulo: 'O IPVA não chega mais de surpresa',
    texto: 'Imposto, revisão, dentista. O Grifo calcula quanto reservar por mês e avisa quando a data está perto.',
    tela: telaPrevistos, altura: 1280, alt: 'Gastos previstos: IPVA, troca de óleo e dentista, com o valor já reservado',
    enfeite: <><span className="lp-aviso lp-e1"><CalendarClock size={20} />IPVA em 28 dias</span><span className="lp-aviso lp-e2">Dentista: R$ 33 por mês</span></>,
  },
  {
    id: 'caixinhas', cor: 'lp-creme', entra: 'tomba', titulo: 'Cada plano na sua caixinha',
    texto: 'Viagem, reserva de emergência, notebook novo. Defina a meta e veja quanto falta.',
    tela: telaCaixinhas, altura: 1280, alt: 'Caixinhas de viagem, reserva de emergência e notebook com barras de progresso',
    enfeite: (
      <button type="button" className="lp-bau lp-e1" aria-label="Baú do tesouro" onClick={(e) => soltarMoedas(e.currentTarget, 22)}>
        <img src={bau} alt="" width={548} height={577} />
      </button>
    ),
  },
  {
    id: 'projecao', cor: 'lp-uva', entra: 'baixo', titulo: 'Os próximos seis meses, hoje',
    texto: 'Parcelas, contas fixas e previstos entram na projeção antes de chegarem na sua conta.',
    tela: telaProjecao, altura: 1641, alt: 'Gráfico de projeção com gastos, receitas e valor guardado, e o saldo de cada mês',
    enfeite: <GrifoMascote className="lp-empoleirado" />,
  },
  {
    id: 'cartoes', cor: 'lp-ouro', entra: 'direita', titulo: 'O limite que ainda é seu',
    texto: 'Veja quanto do cartão já está comprometido com parcelas e qual é o melhor dia para comprar.',
    tela: telaCartoes, altura: 1280, alt: 'Cartão com limite de R$ 5.000 e R$ 1.500 disponíveis',
    enfeite: <><div className="lp-cartao lp-e1" aria-hidden="true"><img src="/favicon.svg" alt="" width={44} height={44} /><b>R$ 1.500 livres</b><span>Melhor dia: 7</span></div><Moeda className="lp-e2 lp-mini" /></>,
  },
]

export default function LandingPage() {
  const raiz = useRef<HTMLDivElement>(null)
  const vivas = useCenasVivas()
  useRolagem(raiz, vivas)

  return (
    <div className={`lp ${vivas ? 'lp-viva' : ''}`} id="topo" ref={raiz}>
      <a className="lp-pular" href="#conteudo">Pular para o conteúdo</a>

      <header className="lp-topo">
        <div className="lp-barra-topo">
          <a className="lp-marca" href="#topo"><img src="/icons/icon.svg" alt="" width={40} height={40} />Grifo</a>
          <nav aria-label="Seções">{LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</nav>
          <a className="lp-entrar" href="#entrar">Entrar</a>
          <a className="lp-btn lp-btn-topo" href="#criar-conta">Criar conta</a>
        </div>
      </header>

      <main id="conteudo">
        <section className="lp-abertura" data-abertura>
          <div className="lp-fixo lp-uva">
            <div className="lp-sol" />
            <div className="lp-miolo">
              <div className="lp-texto lp-chamada">
                <h1>As contas da casa, divididas do jeito justo</h1>
                <p>Despesas, cartões, parcelas e metas em um só lugar. Para você e para quem mora com você.</p>
                <div className="lp-acoes">
                  <a className="lp-btn" href="#criar-conta">Criar conta grátis</a>
                  <a className="lp-link" href="#divisao">Ver como funciona</a>
                </div>
              </div>
            </div>
            <p className="lp-frase">O guardião do dinheiro da casa</p>
            <div className="lp-grifo"><GrifoMascote /></div>
            <div className="lp-medalha"><Moeda /></div>
          </div>
        </section>

        <section className="lp-palco" data-palco style={{ '--n': CENAS.length } as CSSProperties}>
          <div className="lp-fixo">
            {CENAS.map((c) => (
              <article key={c.titulo} className={`lp-cena ${c.cor}`} data-cena data-entra={c.entra}>
                <div className="lp-janela">
                  <div className="lp-dentro">
                    <div className="lp-miolo">
                      <div className="lp-texto"><h2>{c.titulo}</h2><p>{c.texto}</p></div>
                      <div className="lp-mostra">
                        <div className="lp-disco" />
                        <div className="lp-celular">
                          <div><img src={c.tela} alt={c.alt} width={640} height={c.altura} /></div>
                        </div>
                        {c.enfeite}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {CENAS.map((c, i) => <span key={c.id} id={c.id} className="lp-ancora" style={{ '--i': i } as CSSProperties} />)}
        </section>

        <section className="lp-secao lp-coral lp-rasgo">
          <div className="lp-miolo lp-duas">
            <div className="lp-texto">
              <h2>Mexa e veja quem paga quanto</h2>
              <p>Arraste a renda de cada um. As moedas mudam de pilha na mesma conta que o app faz.</p>
            </div>
            <CalculadoraDivisao />
          </div>
        </section>

        <section className="lp-secao lp-uva lp-rasgo" id="privacidade">
          <div className="lp-miolo lp-duas">
            <div className="lp-texto">
              <h2>Dividir a casa não é dividir tudo</h2>
              <p>Gasto familiar aparece para todos e entra na divisão. Gasto pessoal, conta e cartão ficam só com você.</p>
              <p>Convide a família por um link, que vale por 48 horas.</p>
            </div>
            <QuemVe />
          </div>
        </section>

        <section className="lp-secao lp-creme lp-rasgo" id="duvidas">
          <div className="lp-miolo lp-faq">
            <h2>Dúvidas comuns</h2>
            <div>
              {DUVIDAS.map(({ p, r }) => (
                <details key={p}><summary>{p}<Plus size={20} /></summary><p>{r}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-fim lp-uva lp-rasgo">
          <div className="lp-miolo">
            <div className="lp-ninho"><div className="lp-disco" /><GrifoMascote /></div>
            <h2>Comece pela conta de luz</h2>
            <p>Lance um gasto hoje. O resto entra aos poucos.</p>
            <a className="lp-btn" href="#criar-conta">Criar conta grátis <ArrowRight size={18} /></a>
          </div>
        </section>
      </main>

      <footer className="lp-rodape lp-uva">
        <div className="lp-miolo">
          <a className="lp-marca" href="#topo"><img src="/favicon.svg" alt="" width={36} height={36} />Grifo</a>
          <nav aria-label="Rodapé">{LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}<a href="#entrar">Entrar</a></nav>
          <p>Telas reais do app, com dados de demonstração.</p>
        </div>
      </footer>
    </div>
  )
}
