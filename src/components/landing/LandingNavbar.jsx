import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Waves, Menu, X } from 'lucide-react'
import Container from '../Container'
import Button from '../Button'

const ancoras = [
  { href: '#como-funciona', rotulo: 'Como funciona' },
  { href: '#impacto', rotulo: 'Impacto' },
  { href: '#planos', rotulo: 'Planos' },
  { href: '#sobre', rotulo: 'Sobre' },
]

export default function LandingNavbar() {
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState(false)

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        rolou ? 'glass shadow-glass' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        {/* Marca */}
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradiente-oceano text-white shadow-sm">
            <Waves size={20} strokeWidth={2.2} />
          </span>
          <span
            className={`text-xl font-bold tracking-tight transition-colors ${
              rolou ? 'text-azul-profundo' : 'text-white'
            }`}
          >
            Maré
          </span>
        </Link>

        {/* Âncoras desktop */}
        <nav className="hidden items-center gap-1 md:flex">
          {ancoras.map((a) => (
            <a
              key={a.href}
              href={a.href}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                rolou
                  ? 'text-texto-medio hover:bg-azul-profundo/5 hover:text-azul-profundo'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              {a.rotulo}
            </a>
          ))}
        </nav>

        {/* CTAs desktop */}
        <div className="hidden items-center gap-2 md:flex">
          <Button
            to="/app/login"
            variante={rolou ? 'ghost' : 'ghost-claro'}
            tamanho="sm"
          >
            Entrar
          </Button>
          <Button to="/app/login" variante="primario" tamanho="sm">
            Começar agora
          </Button>
        </div>

        {/* Botão mobile */}
        <button
          className={`rounded-lg p-2 md:hidden ${rolou ? 'text-azul-profundo' : 'text-white'}`}
          onClick={() => setAberto((v) => !v)}
          aria-label="Abrir menu"
          aria-expanded={aberto}
        >
          {aberto ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {/* Menu mobile */}
      {aberto && (
        <div className="glass border-t border-white/40 md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {ancoras.map((a) => (
              <a
                key={a.href}
                href={a.href}
                onClick={() => setAberto(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-azul-profundo hover:bg-azul-profundo/5"
              >
                {a.rotulo}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <Button to="/app/login" variante="secundario" tamanho="md">
                Entrar
              </Button>
              <Button to="/app/login" variante="primario" tamanho="md">
                Começar agora
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}
