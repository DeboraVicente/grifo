import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import mascote from '../assets/landing/mascote.webp'
import { useAuthContext } from '../lib/AuthContext'

interface AuthPageProps {
  modoInicial?: 'login' | 'cadastro'
  /** Link para a página de apresentação */
  mostrarVoltar?: boolean
}

export default function AuthPage({ modoInicial = 'login', mostrarVoltar = false }: AuthPageProps) {
  const { signIn, signUp, error, setError } = useAuthContext()
  const [mode, setMode] = useState<'login' | 'cadastro'>(modoInicial)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ nome: '', email: '', senha: '' })
  const [mostrarSenha, setMostrarSenha] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (mode === 'login') await signIn(form.email, form.senha)
      else await signUp(form.nome, form.email, form.senha)
    } catch { } finally { setLoading(false) }
  }

  const toggle = () => {
    setMode((m) => (m === 'login' ? 'cadastro' : 'login'))
    setError(null)
    setForm({ nome: '', email: '', senha: '' })
    setMostrarSenha(false)
  }

  return (
    <div className="auth-page">
      <img className="auth-grifo" src={mascote} alt="" width={230} height={248} />
      <div className="auth-card">
        <div className="auth-logo">
          <img src="/favicon.svg" alt="Grifo" className="header-logo" width={32} height={32} />
          <span className="auth-brand">Grifo</span>
        </div>
        <p className="auth-tagline">seu financeiro, sob controle</p>

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'cadastro' && (
            <div className="field">
              <label>Nome</label>
              <input type="text" placeholder="Seu nome" value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })} required />
            </div>
          )}
          <div className="field">
            <label>E-mail</label>
            <input type="email" placeholder="seu@email.com" value={form.email} autoComplete="email"
              onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div className="field">
            <label>Senha</label>
            <div className="senha-wrap">
              <input type={mostrarSenha ? 'text' : 'password'} placeholder="••••••••" value={form.senha}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                onChange={(e) => setForm({ ...form, senha: e.target.value })} required minLength={mode === 'cadastro' ? 8 : 6} />
              <button type="button" className="btn-ver-senha" onClick={() => setMostrarSenha((v) => !v)}
                aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'} aria-pressed={mostrarSenha}>
                {mostrarSenha ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {mode === 'cadastro' && <span className="senha-dica">Mínimo de 8 caracteres.</span>}
          </div>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Aguarde...' : mode === 'login' ? 'Entrar' : 'Criar conta'}
          </button>
        </form>
        <button className="auth-toggle" onClick={toggle}>
          {mode === 'login' ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Entre'}
        </button>
        {mostrarVoltar && <a className="auth-voltar" href="#topo">Conhecer o Grifo</a>}
      </div>

      <style>{`
        .auth-page {
          min-height: 100vh;
          background: radial-gradient(circle at 50% max(150px, calc(50% - 330px)), #FF9A82 0 min(38vw, 190px), #0000 calc(min(38vw, 190px) + 1px)), #35112E;
          display: flex; flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }
        .auth-grifo { width: min(44vw, 200px); height: auto; margin-bottom: -26px; position: relative; }
        @media (prefers-reduced-motion: no-preference) {
          .auth-grifo { animation: grifoPousa .7s cubic-bezier(.2, 1.2, .4, 1); }
          @keyframes grifoPousa { from { transform: translateY(60px) scale(.9); opacity: 0; } }
        }

        .auth-card {
          width: 100%;
          max-width: 420px;
          background: #FFFFFF;
          /* Sombra profunda e suave em vez de bordas escuras */
          box-shadow: 0 20px 60px rgba(53,17,46,0.05);
          border-radius: 24px;
          padding: 2.4rem clamp(1.4rem, 6vw, 2.5rem) 1.8rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          border: 1px solid rgba(53,17,46,0.02);
        }

        .auth-logo {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.5rem;
        }

        .auth-brand {
          font-size: 2.2rem;
          font-weight: 800;
          color: #35112E;
          letter-spacing: -0.03em;
        }

        .auth-tagline {
          color: #806878;
          font-size: 1rem;
          font-weight: 500;
          margin-bottom: 1.5rem;
        }

        .auth-form {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .field label {
          color: #35112E;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding-left: 4px;
        }

        .field input {
          background: #FFF9EE;
          border: 1px solid #F6EBDD;
          border-radius: 12px;
          color: #35112E;
          padding: 1rem 1.2rem;
          font-size: 1rem;
          transition: all 0.2s ease;
          outline: none;
        }

        .senha-wrap { position: relative; display: flex; }
        .senha-wrap input { flex: 1; min-width: 0; padding-right: 3rem; }
        .btn-ver-senha {
          position: absolute; right: 0.35rem; top: 50%; transform: translateY(-50%);
          width: 40px; height: 40px; border: none; background: none; border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          color: #806878; cursor: pointer;
        }
        .btn-ver-senha:hover { color: #8A5A00; }
        .senha-dica { color: #806878; font-size: 0.75rem; padding-left: 4px; }

        .field input:focus {
          border-color: #F0B93A;
          background: #FFFFFF;
          box-shadow: 0 0 0 4px rgba(240,185,58,0.1);
        }

        .auth-error {
          color: #C93B2B;
          font-size: 0.85rem;
          font-weight: 600;
          text-align: center;
          background: #FFF5F5;
          padding: 0.75rem;
          border-radius: 10px;
          border: 1px solid rgba(231, 76, 60, 0.1);
        }

        .btn-primary {
          background: #F0B93A;
          color: #35112E;
          border: none;
          border-radius: 14px;
          padding: 1.1rem;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 10px 25px rgba(240,185,58,0.3);
          transition: all 0.3s ease;
          margin-top: 1rem;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 30px rgba(240,185,58,0.4);
        }

        .btn-primary:active { transform: translateY(0); }

        .btn-primary:disabled {
          background: #E3D3C4;
          box-shadow: none;
          cursor: not-allowed;
        }

        .auth-toggle {
          background: transparent;
          border: none;
          color: #806878;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          margin-top: 1rem;
          transition: color 0.2s;
        }

        .auth-toggle:hover { color: #8A5A00; }
        .auth-voltar { color: #806878; font-size: 0.85rem; padding: 0.5rem; }
        .auth-voltar:hover { color: #8A5A00; }
      `}</style>
    </div>
  )
}
