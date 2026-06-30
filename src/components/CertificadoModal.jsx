import { motion, AnimatePresence } from 'framer-motion'
import { X, Printer, Waves, ShieldCheck } from 'lucide-react'
import { garrafasEquivalentes } from '../data/kpis'
import { formatarBRL, formatarData, formatarNumero } from '../utils/formato'

// Prévia visual do certificado + impressão para PDF (window.print + @media print).
export default function CertificadoModal({ cert, empresa, aberto, onFechar }) {
  return (
    <AnimatePresence>
      {aberto && cert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-azul-profundo/60 p-4 backdrop-blur-sm sm:items-center"
          onClick={onFechar}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="my-8 w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Documento (área imprimível) */}
            <div className="area-impressao overflow-hidden rounded-2xl bg-white shadow-card-hover">
              {/* Cabeçalho oceânico */}
              <div className="relative overflow-hidden bg-gradiente-profundidade px-8 py-8 text-white">
                <div
                  className="pointer-events-none absolute inset-0 opacity-40"
                  style={{
                    background:
                      'radial-gradient(circle at 15% 20%, #0077be 0%, transparent 45%), radial-gradient(circle at 85% 80%, #00b4d8 0%, transparent 40%)',
                  }}
                />
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                      <Waves size={22} />
                    </span>
                    <span className="text-xl font-bold tracking-tight">Maré</span>
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-verde-agua">
                    {cert.id}
                  </span>
                </div>
                <p className="relative mt-6 text-xs font-bold uppercase tracking-[0.2em] text-turquesa">
                  Certificado de remoção de plástico
                </p>
                <h2 className="relative mt-1 text-2xl font-bold">{cert.projetoNome}</h2>
              </div>

              {/* Corpo */}
              <div className="px-8 py-7">
                <p className="text-sm text-cinza-texto">Este certificado atesta que</p>
                <p className="text-lg font-bold text-azul-profundo">{empresa.nome}</p>
                <p className="mt-1 text-sm text-cinza-texto">
                  financiou a remoção de plástico de rios e oceanos por meio do operador{' '}
                  <span className="font-semibold text-azul-profundo">{cert.operador}</span> em{' '}
                  {cert.local}.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <Dado rotulo="Plástico removido" valor={`${formatarNumero(cert.kg)} kg`} forte />
                  <Dado
                    rotulo="Garrafas PET"
                    valor={`≈ ${formatarNumero(garrafasEquivalentes(cert.kg))}`}
                  />
                  <Dado rotulo="Investido" valor={formatarBRL(cert.valor)} />
                  <Dado rotulo="Emissão" valor={formatarData(cert.data)} />
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-azul-profundo/10 pt-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-verde-sucesso">
                    <ShieldCheck size={18} /> 1 crédito = 1 kg removido
                  </div>
                  <div className="text-right">
                    <p className="font-[cursive] text-lg text-azul-profundo">Maré</p>
                    <p className="text-xs text-cinza-texto">Assinatura digital</p>
                  </div>
                </div>

                <p className="mt-5 text-center text-[11px] text-cinza-texto">
                  Documento simulado para fins de demonstração (MVP acadêmico — IHC/UFMA).
                </p>
              </div>
            </div>

            {/* Ações (não imprimem) */}
            <div className="nao-imprimir mt-4 flex items-center justify-end gap-3">
              <button
                onClick={onFechar}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/90 px-4 py-2.5 text-sm font-semibold text-azul-profundo transition-colors hover:bg-white"
              >
                <X size={16} /> Fechar
              </button>
              <button
                onClick={() => window.print()}
                className="btn-primario"
              >
                <Printer size={16} /> Baixar PDF
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Dado({ rotulo, valor, forte = false }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-cinza-texto">{rotulo}</p>
      <p className={`mt-0.5 font-bold ${forte ? 'text-lg text-verde-sucesso' : 'text-azul-profundo'}`}>
        {valor}
      </p>
    </div>
  )
}
