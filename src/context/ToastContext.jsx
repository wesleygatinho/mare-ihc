import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react'

const ToastContext = createContext(null)

const estilos = {
  sucesso: { icon: CheckCircle2, cor: 'text-verde-sucesso', borda: 'border-verde-sucesso/30' },
  info: { icon: Info, cor: 'text-azul-oceano', borda: 'border-azul-oceano/30' },
  alerta: { icon: AlertTriangle, cor: 'text-alerta', borda: 'border-alerta/30' },
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)

  const remover = useCallback((id) => {
    setToasts((atual) => atual.filter((t) => t.id !== id))
  }, [])

  const toast = useCallback(
    (mensagem, tipo = 'sucesso', duracao = 4000) => {
      const id = ++idRef.current
      setToasts((atual) => [...atual, { id, mensagem, tipo }])
      if (duracao) setTimeout(() => remover(id), duracao)
      return id
    },
    [remover],
  )

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 px-4 sm:bottom-6">
        <AnimatePresence>
          {toasts.map((t) => {
            const { icon: Icon, cor, borda } = estilos[t.tipo] ?? estilos.info
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                role="status"
                className={`pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-xl border ${borda} bg-white p-4 shadow-card-hover`}
              >
                <Icon className={`shrink-0 ${cor}`} size={20} />
                <p className="flex-1 text-sm font-medium text-azul-profundo">{t.mensagem}</p>
                <button
                  onClick={() => remover(t.id)}
                  className="shrink-0 rounded-lg p-1 text-cinza-texto transition-colors hover:bg-branco-areia hover:text-azul-profundo"
                  aria-label="Fechar notificação"
                >
                  <X size={16} />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast deve ser usado dentro de <ToastProvider>')
  return ctx
}
