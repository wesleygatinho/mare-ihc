import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Waves, Mail, Linkedin, Instagram, Twitter, Globe, ShieldCheck } from 'lucide-react'
import Container from '../Container'
import { useToast } from '../../context/ToastContext'
import { footerLinks } from '../../data/landing'

export default function Footer() {
  const { toast } = useToast()
  const [email, setEmail] = useState('')

  const inscrever = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    toast('Inscrição recebida! Em breve você recebe novidades da Maré.', 'sucesso')
    setEmail('')
  }

  return (
    <footer className="bg-azul-profundo pt-16 text-white">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          {/* Marca + newsletter */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradiente-oceano text-white">
                <Waves size={20} strokeWidth={2.2} />
              </span>
              <span className="text-xl font-bold tracking-tight">Maré</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-verde-agua/80">
              Créditos de remoção de plástico oceânico. Conectamos empresas a operadores
              certificados e transformamos investimento em impacto comprovável.
            </p>

            <form onSubmit={inscrever} className="mt-6 max-w-sm">
              <label htmlFor="news" className="text-sm font-semibold text-white">
                Receba novidades de impacto
              </label>
              <div className="mt-2 flex gap-2">
                <div className="relative flex-1">
                  <Mail
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-verde-agua/60"
                  />
                  <input
                    id="news"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-verde-agua/50 focus:border-turquesa focus:outline-none focus:ring-2 focus:ring-turquesa/30"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-azul-oceano px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-turquesa hover:text-azul-profundo"
                >
                  Inscrever
                </button>
              </div>
            </form>
          </div>

          {/* Colunas de links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerLinks.map((col) => (
              <div key={col.titulo}>
                <p className="text-sm font-bold text-white">{col.titulo}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-sm text-verde-agua/70 transition-colors hover:text-turquesa"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Selo + redes */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/10 py-7 sm:flex-row">
          <div className="flex items-center gap-2 rounded-full border border-verde-sucesso/30 bg-verde-sucesso/10 px-4 py-1.5 text-sm font-semibold text-verde-sucesso">
            <ShieldCheck size={16} /> Empresa oceano-positivo
          </div>

          <div className="flex items-center gap-3">
            {[Linkedin, Instagram, Twitter, Globe].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-verde-agua/70 transition-colors hover:bg-azul-oceano hover:text-white"
                aria-label="Rede social"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 py-6 text-center text-xs text-verde-agua/60">
          © {new Date().getFullYear()} Maré — Créditos de remoção de plástico oceânico. Projeto
          acadêmico de demonstração (IHC/UFMA).
        </div>
      </Container>
    </footer>
  )
}
