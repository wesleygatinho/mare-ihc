import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Waves, Mail, Lock, Building2, ArrowRight, Droplets, ArrowLeft } from 'lucide-react'
import Wave from '../components/Wave'
import { contextoOceano } from '../data/kpis'

export default function Login() {
  const navigate = useNavigate()
  const [aba, setAba] = useState('entrar') // 'entrar' | 'cadastrar'

  const enviar = (e) => {
    e.preventDefault()
    navigate('/app/dashboard')
  }

  return (
    <div className="flex min-h-screen flex-col bg-branco-areia lg:flex-row">
      {/* Painel de marca (oceânico) */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-azul-profundo px-8 py-10 text-white lg:w-1/2 lg:px-14 lg:py-16">
        <div className="absolute inset-0 opacity-30">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 20% 20%, #0077be 0%, transparent 45%), radial-gradient(circle at 80% 60%, #00b4d8 0%, transparent 40%)',
            }}
          />
        </div>

        <div className="relative">
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-azul-oceano">
              <Waves size={24} strokeWidth={2.2} />
            </span>
            <span className="text-2xl font-bold tracking-tight">Maré</span>
          </Link>
        </div>

        <div className="relative max-w-md animate-fade-up">
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
            Transforme metas de ESG em oceanos mais limpos.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-verde-agua">
            Compre créditos de remoção de plástico oceânico. 1 crédito = 1 kg retirado
            de rios e oceanos, financiando operadores certificados.
          </p>
          <div className="mt-8 flex items-start gap-3 rounded-xl bg-white/10 p-4 backdrop-blur">
            <Droplets className="mt-0.5 shrink-0 text-turquesa" size={20} />
            <p className="text-sm text-white/90">{contextoOceano}</p>
          </div>
        </div>

        <div className="relative hidden gap-8 lg:flex">
          <div>
            <p className="text-2xl font-bold text-turquesa">+460 mil kg</p>
            <p className="text-sm text-white/70">plástico já removido</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-turquesa">6 projetos</p>
            <p className="text-sm text-white/70">operadores certificados</p>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 lg:hidden">
          <Wave className="h-12 w-full" fill="#f8f9fa" />
        </div>
      </div>

      {/* Formulário */}
      <div className="flex flex-1 items-center justify-center px-6 py-12 lg:px-14">
        <div className="w-full max-w-md animate-fade-up">
          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cinza-texto transition-colors hover:text-azul-oceano"
          >
            <ArrowLeft size={16} /> Voltar para a página inicial
          </Link>
          <h2 className="text-2xl font-bold text-azul-profundo">
            {aba === 'entrar' ? 'Bem-vindo de volta' : 'Cadastre sua empresa'}
          </h2>
          <p className="mt-1 text-sm text-cinza-texto">
            {aba === 'entrar'
              ? 'Acesse o painel de impacto da sua empresa.'
              : 'Comece a neutralizar o plástico da sua operação.'}
          </p>

          {/* Abas */}
          <div className="mt-6 flex rounded-xl bg-branco-areia p-1">
            <button
              onClick={() => setAba('entrar')}
              className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-colors ${
                aba === 'entrar' ? 'bg-white text-azul-oceano shadow-sm' : 'text-cinza-texto'
              }`}
            >
              Entrar
            </button>
            <button
              onClick={() => setAba('cadastrar')}
              className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-colors ${
                aba === 'cadastrar' ? 'bg-white text-azul-oceano shadow-sm' : 'text-cinza-texto'
              }`}
            >
              Cadastrar empresa
            </button>
          </div>

          <form onSubmit={enviar} className="mt-6 space-y-4">
            {aba === 'cadastrar' && (
              <Campo icon={Building2} label="Nome da empresa" type="text" placeholder="Sua Empresa S.A." />
            )}
            <Campo icon={Mail} label="E-mail corporativo" type="email" placeholder="voce@empresa.com.br" />
            <Campo icon={Lock} label="Senha" type="password" placeholder="••••••••" />

            {aba === 'entrar' && (
              <div className="flex justify-end">
                <button type="button" className="text-sm font-medium text-azul-oceano hover:underline">
                  Esqueci minha senha
                </button>
              </div>
            )}

            <button type="submit" className="btn-primario w-full py-3 text-base">
              {aba === 'entrar' ? 'Entrar' : 'Criar conta'} <ArrowRight size={18} />
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-cinza-texto">
            Ambiente de demonstração — nenhuma credencial é validada ou armazenada em servidor.
          </p>
        </div>
      </div>
    </div>
  )
}

function Campo({ icon: Icon, label, ...props }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-azul-profundo">{label}</span>
      <span className="relative block">
        <Icon
          size={18}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-cinza-texto"
        />
        <input {...props} className="input-base pl-10" />
      </span>
    </label>
  )
}
