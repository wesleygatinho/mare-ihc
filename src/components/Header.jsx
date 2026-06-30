import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Store, Award, Building2, Waves, Menu, X, LogOut } from 'lucide-react'
import { useStore } from '../context/StoreContext'

const links = [
  { to: '/app/dashboard', rotulo: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/marketplace', rotulo: 'Marketplace', icon: Store },
  { to: '/app/certificados', rotulo: 'Certificados', icon: Award },
  { to: '/app/conta', rotulo: 'Conta', icon: Building2 },
]

export default function Header() {
  const { empresa } = useStore()
  const navigate = useNavigate()
  const [aberto, setAberto] = useState(false)

  const iniciais = empresa.responsavel
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <header className="sticky top-0 z-40 border-b border-azul-profundo/5 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Marca */}
        <Link to="/app/dashboard" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-azul-oceano text-white">
            <Waves size={20} strokeWidth={2.2} />
          </span>
          <span className="text-xl font-bold tracking-tight text-azul-profundo">Maré</span>
        </Link>

        {/* Navegação desktop */}
        <nav className="hidden items-center gap-1 md:flex">
          {links.map(({ to, rotulo, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-turquesa/10 text-turquesa'
                    : 'text-cinza-texto hover:bg-branco-areia hover:text-azul-profundo'
                }`
              }
            >
              <Icon size={16} /> {rotulo}
            </NavLink>
          ))}
        </nav>

        {/* Avatar + sair (desktop) */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => navigate('/app/login')}
            className="flex items-center gap-1 text-sm font-medium text-cinza-texto transition-colors hover:text-azul-profundo"
            title="Sair"
          >
            <LogOut size={16} /> Sair
          </button>
          <div className="flex items-center gap-2">
            <div className="text-right">
              <p className="text-sm font-semibold leading-tight text-azul-profundo">
                {empresa.responsavel}
              </p>
              <p className="text-xs leading-tight text-cinza-texto">{empresa.nome}</p>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-azul-profundo text-sm font-bold text-white">
              {iniciais}
            </span>
          </div>
        </div>

        {/* Botão mobile */}
        <button
          className="rounded-lg p-2 text-azul-profundo md:hidden"
          onClick={() => setAberto((v) => !v)}
          aria-label="Abrir menu"
        >
          {aberto ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Menu mobile */}
      {aberto && (
        <nav className="border-t border-azul-profundo/5 bg-white px-4 py-3 md:hidden">
          {links.map(({ to, rotulo, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setAberto(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                  isActive ? 'bg-turquesa/10 text-turquesa' : 'text-cinza-texto'
                }`
              }
            >
              <Icon size={18} /> {rotulo}
            </NavLink>
          ))}
          <button
            onClick={() => {
              setAberto(false)
              navigate('/app/login')
            }}
            className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-cinza-texto"
          >
            <LogOut size={18} /> Sair
          </button>
        </nav>
      )}
    </header>
  )
}
