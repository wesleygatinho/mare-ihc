import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Marketplace from './pages/Marketplace'
import DetalheProjeto from './pages/DetalheProjeto'
import Certificados from './pages/Certificados'
import Conta from './pages/Conta'

// Layout das telas autenticadas (com header global).
function LayoutApp({ children }) {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen bg-branco-areia">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <LayoutApp>
            <Dashboard />
          </LayoutApp>
        }
      />
      <Route
        path="/marketplace"
        element={
          <LayoutApp>
            <Marketplace />
          </LayoutApp>
        }
      />
      <Route
        path="/projeto/:id"
        element={
          <LayoutApp>
            <DetalheProjeto />
          </LayoutApp>
        }
      />
      <Route
        path="/certificados"
        element={
          <LayoutApp>
            <Certificados />
          </LayoutApp>
        }
      />
      <Route
        path="/conta"
        element={
          <LayoutApp>
            <Conta />
          </LayoutApp>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
