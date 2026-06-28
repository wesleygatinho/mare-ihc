import { ShieldCheck, ShieldAlert } from 'lucide-react'

// Selo "Verificado" / "Em verificação".
export default function Badge({ verificado }) {
  if (verificado) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-verde-sucesso/10 px-2.5 py-1 text-xs font-semibold text-verde-sucesso">
        <ShieldCheck size={14} strokeWidth={2.4} />
        Verificado
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-cinza-texto/10 px-2.5 py-1 text-xs font-semibold text-cinza-texto">
      <ShieldAlert size={14} strokeWidth={2.4} />
      Em verificação
    </span>
  )
}
