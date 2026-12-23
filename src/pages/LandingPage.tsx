import '@fontsource-variable/rethink-sans'
import { ArrowRight, CreditCard, Lock, Plus, Users } from 'lucide-react'
import GrifoMascote from '../components/landing/GrifoMascote'
import CalculadoraDivisao from '../components/landing/CalculadoraDivisao'
import telaInicio from '../assets/landing/inicio.webp'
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

function Celular({ src, alt, className = '', prioridade = false }: { src: string; alt: string; className?: string; prioridade?: boolean }) {
  return (
    <div className={`lp-celular ${className}`}>
      <img src={src} alt={alt} width={640} height={1280} loading={prioridade ? 'eager' : 'lazy'} />
    </div>
  )
}

/** O tesouro que o grifo guarda: uma pilha de moedas. */
function Moedas({ quantidade }: { quantidade: number }) {
  const altura = 62 + quantidade * 40
  return (
    <svg className="lp-moedas" viewBox={`0 0 260 ${altura}`} aria-hidden="true">
      {Array.from({ length: quantidade }, (_, i) => quantidade - 1 - i).map((i) => {
        const x = 130 + [0, 7, -5, 3, -8, 5][i % 6]
        const y = 32 + i * 40
        return (
          <g key={i}>
            <path d={`M${x - 118} ${y} v34 a118 28 0 0 0 236 0 v-34 Z`} fill="#D0932A" />
            <path d={`M${x + 40} ${y + 26} v34 a118 28 0 0 0 78 -26 v-34 Z`} fill="#A9711B" />
            <ellipse cx={x} cy={y} rx="118" ry="28" fill="#F0B93A" />
            <ellipse cx={x} cy={y} rx="98" ry="20" fill="none" stroke="#D0932A" strokeWidth="4" />
          </g>
        )
      })}
    </svg>
  )
}

export default function LandingPage() {
  return (
    <div className="lp" id="topo">
      <a className="lp-pular" href="#conteudo">Pular para o conteúdo</a>

      <header className="lp-topo lp-uva">
        <div className="lp-miolo">
          <a className="lp-marca" href="#topo"><img src="/favicon.svg" alt="" width={36} height={36} />Grifo</a>
          <nav aria-label="Seções">{LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</nav>
          <a className="lp-entrar" href="#entrar">Entrar</a>
          <a className="lp-btn lp-btn-topo" href="#criar-conta">Criar conta</a>
        </div>
      </header>

      <main id="conteudo">
        <section className="lp-hero lp-uva">
          <div className="lp-miolo lp-duas">
            <div className="lp-texto">
              <h1>As contas da casa, divididas do jeito justo</h1>
              <p>Despesas, cartões, parcelas e metas em um só lugar. Para você e para quem mora com você.</p>
              <div className="lp-acoes">
                <a className="lp-btn" href="#criar-conta">Criar conta grátis</a>
                <a className="lp-link" href="#divisao">Ver como funciona</a>
              </div>
              <p className="lp-nota">Sem cartão de crédito. Sem conectar o banco.</p>
            </div>
            <div className="lp-palco">
              <div className="lp-disco" />
              <Celular src={telaInicio} alt="Tela inicial do Grifo com gastos previstos e o fluxo do mês" prioridade />
              <Moedas quantidade={11} />
              <GrifoMascote className="lp-mascote" />
            </div>
          </div>
        </section>

        <section className="lp-secao lp-ouro lp-rasgo" id="divisao">
          <div className="lp-miolo lp-duas">
            <div className="lp-texto">
              <h2>Quem ganha mais, paga mais</h2>
              <p>O Grifo divide as despesas da família na proporção da renda de cada um. No fim do mês, mostra quem transfere quanto para quem.</p>
              <CalculadoraDivisao />
            </div>
            <Celular src={telaFamilia} className="lp-gira-d" alt="Divisão da família: Marina com 60%, Caio com 40%, e Caio transfere R$ 228 para Marina" />
          </div>
        </section>

        <section className="lp-secao lp-coral lp-rasgo" id="planejar">
          <div className="lp-miolo lp-duas lp-inverte">
            <div className="lp-texto">
              <h2>O IPVA não chega mais de surpresa</h2>
              <p>Cadastre o que volta de tempos em tempos: imposto, revisão, dentista. O Grifo calcula quanto reservar por mês e avisa quando a data está perto.</p>
            </div>
            <Celular src={telaPrevistos} className="lp-gira-e" alt="Gastos previstos: IPVA, troca de óleo e dentista, com o valor já reservado" />
          </div>
        </section>

        <section className="lp-secao lp-creme lp-rasgo">
          <div className="lp-miolo lp-duas">
            <div className="lp-texto">
              <h2>Cada plano na sua caixinha</h2>
              <p>Viagem, reserva de emergência, notebook novo. Defina a meta, registre o que guardou e veja quanto falta.</p>
            </div>
            <Celular src={telaCaixinhas} className="lp-gira-d" alt="Caixinhas de viagem, reserva de emergência e notebook com barras de progresso" />
          </div>
        </section>

        <section className="lp-secao lp-uva lp-rasgo">
          <div className="lp-miolo lp-duas lp-inverte">
            <div className="lp-texto">
              <h2>Os próximos seis meses, hoje</h2>
              <p>Parcelas, contas fixas e previstos entram na projeção. No cartão, você vê o limite já comprometido e o melhor dia de compra.</p>
            </div>
            <div className="lp-par">
              <Celular src={telaProjecao} alt="Gráfico de projeção com gastos, receitas e valor guardado" />
              <Celular src={telaCartoes} alt="Cartão com limite de R$ 5.000 e R$ 1.500 disponíveis" />
            </div>
          </div>
        </section>

        <section className="lp-secao lp-ouro lp-rasgo" id="privacidade">
          <div className="lp-miolo">
            <h2>Dividir a casa não é dividir tudo</h2>
            <p className="lp-sub">Convide a família por um link, que vale por 48 horas. Em cada gasto, você escolhe quem vê.</p>
            <ul className="lp-tiras">
              <li className="lp-uva"><Users size={30} /><h3>Familiar</h3><p>Aluguel, mercado, luz. Todos da família veem, e entra na divisão junto com a renda de cada um.</p></li>
              <li className="lp-coral"><Lock size={30} /><h3>Pessoal</h3><p>Seus gastos e caixinhas pessoais. Só você vê, nem quem criou a família tem acesso.</p></li>
              <li className="lp-creme"><CreditCard size={30} /><h3>Contas e cartões</h3><p>Sempre privados. Limite, banco e vencimento aparecem só para você.</p></li>
            </ul>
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
            <div className="lp-ninho"><div className="lp-disco" /><Moedas quantidade={2} /><GrifoMascote dormindo className="lp-mascote" /></div>
            <h2>Comece pela conta de luz</h2>
            <p>Lance um gasto hoje. O resto entra aos poucos.</p>
            <a className="lp-btn" href="#criar-conta">Criar conta grátis <ArrowRight size={18} /></a>
          </div>
        </section>
      </main>

      <footer className="lp-rodape lp-uva">
        <div className="lp-miolo">
          <a className="lp-marca" href="#topo"><img src="/favicon.svg" alt="" width={30} height={30} />Grifo</a>
          <nav aria-label="Rodapé">{LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}<a href="#entrar">Entrar</a></nav>
          <p>Telas reais do app, com dados de demonstração.</p>
        </div>
      </footer>
    </div>
  )
}
