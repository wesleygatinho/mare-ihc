import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Suspense, lazy, useEffect } from 'react'
import { motion } from 'framer-motion'
import Header from './components/Header'
import { CarregandoPagina, SkeletonTela } from './components/Carregando'

// Code-splitting por rota: reduz o bundle inicial e habilita estados de carregamento.
const Landing = lazy(() => import('./pages/Landing'))
const Login = lazy(() => import('./pages/Login'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Marketplace = lazy(() => import('./pages/Marketplace'))
const DetalheProjeto = lazy(() => import('./pages/DetalheProjeto'))
const Certificados = lazy(() => import('./pages/Certificados'))
const Conta = lazy(() => import('./pages/Conta'))
const NaoEncontrado = lazy(() => import('./pages/NaoEncontrado'))

// Layout das telas autenticadas (header global + transição de página + skeleton).
function LayoutApp({ children }) {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen bg-branco-areia">
      <Header />
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      >
        <Suspense fallback={<SkeletonTela />}>{children}</Suspense>
      </motion.main>
    </div>
  )
}

// Açúcar para registrar rotas do app dentro do layout.
const tela = (Componente) => (
  <LayoutApp>
    <Componente />
  </LayoutApp>
)

// Rotas de página inteira (sem header do app).
const pagina = (Componente) => (
  <Suspense fallback={<CarregandoPagina />}>
    <Componente />
  </Suspense>
)

export default function App() {
  return (
    <Routes>
      {/* Landing institucional pública */}
      <Route path="/" element={pagina(Landing)} />

      {/* App autenticado */}
      <Route path="/app" element={<Navigate to="/app/login" replace />} />
      <Route path="/app/login" element={pagina(Login)} />
      <Route path="/app/dashboard" element={tela(Dashboard)} />
      <Route path="/app/marketplace" element={tela(Marketplace)} />
      <Route path="/app/projeto/:id" element={tela(DetalheProjeto)} />
      <Route path="/app/certificados" element={tela(Certificados)} />
      <Route path="/app/conta" element={tela(Conta)} />

      {/* Compatibilidade: caminhos antigos sem prefixo */}
      <Route path="/dashboard" element={<Navigate to="/app/dashboard" replace />} />
      <Route path="/marketplace" element={<Navigate to="/app/marketplace" replace />} />
      <Route path="/projeto/:id" element={<Navigate to="/app/marketplace" replace />} />
      <Route path="/certificados" element={<Navigate to="/app/certificados" replace />} />
      <Route path="/conta" element={<Navigate to="/app/conta" replace />} />

      {/* 404 temática */}
      <Route path="*" element={pagina(NaoEncontrado)} />
    </Routes>
  )
}
