import { motion } from 'framer-motion'
import { Waves, Home, LifeBuoy } from 'lucide-react'
import Button from '../components/Button'
import WaveDivider from '../components/WaveDivider'

export default function NaoEncontrado() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradiente-profundidade px-6 text-center text-white">
      {/* Brilhos de profundidade */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 25% 20%, #0077be 0%, transparent 45%), radial-gradient(circle at 80% 70%, #00b4d8 0%, transparent 40%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10"
      >
        <span className="mx-auto mb-6 flex h-20 w-20 animate-flutuar items-center justify-center rounded-2xl bg-white/10 text-turquesa backdrop-blur">
          <LifeBuoy size={40} strokeWidth={1.8} />
        </span>
        <p className="text-7xl font-bold tracking-tight sm:text-8xl">404</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Esta página foi levada pela maré</h1>
        <p className="mx-auto mt-3 max-w-md text-verde-agua">
          O endereço que você procurou não existe ou foi movido. Vamos te levar de volta para
          águas conhecidas.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button to="/" variante="branco" tamanho="lg">
            <Home size={18} /> Voltar à página inicial
          </Button>
          <Button to="/app/dashboard" variante="ghost-claro" tamanho="lg">
            <Waves size={18} /> Ir ao painel
          </Button>
        </div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0">
        <WaveDivider fill="#0a2540" animado />
      </div>
    </div>
  )
}
