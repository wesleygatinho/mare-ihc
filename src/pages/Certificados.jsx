import { useEffect, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import {
  Award,
  Download,
  CheckCircle2,
  Waves,
  ArrowRight,
  Recycle,
  Trash2,
  Eye,
} from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { useToast } from '../context/ToastContext'
import CertificadoModal from '../components/CertificadoModal'
import { garrafasEquivalentes } from '../data/kpis'
import { formatarBRL, formatarData, formatarNumero } from '../utils/formato'

export default function Certificados() {
  const location = useLocation()
  const { compras, empresa, totalRemovidoKg, totalInvestido, removerCompra } = useStore()
  const { toast } = useToast()
  const [sucesso, setSucesso] = useState(location.state?.sucesso ?? null)
  const [certAberto, setCertAberto] = useState(null)

  useEffect(() => {
    if (sucesso) {
      const t = setTimeout(() => setSucesso(null), 6000)
      // limpa o state da navegação para não reaparecer ao voltar
      window.history.replaceState({}, document.title)
      return () => clearTimeout(t)
    }
  }, [sucesso])

  const baixarRelatorio = (cert) => {
    const conteudo = montarRelatorio(cert, empresa)
    const blob = new Blob([conteudo], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `relatorio-${cert.id}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast('Relatório em texto baixado.', 'info')
  }

  return (
    <div>
      {/* Toast de sucesso */}
      {sucesso && (
        <div className="mb-6 flex animate-fade-up items-center gap-3 rounded-xl border border-verde-sucesso/30 bg-verde-sucesso/10 p-4">
          <CheckCircle2 className="shrink-0 text-verde-sucesso" size={22} />
          <div>
            <p className="font-semibold text-verde-sucesso">Compra finalizada com sucesso!</p>
            <p className="text-sm text-azul-profundo/70">
              Certificado <span className="font-semibold">{sucesso}</span> gerado e adicionado ao seu
              impacto.
            </p>
          </div>
        </div>
      )}

      <div className="animate-fade-up">
        <h1 className="text-2xl font-bold text-azul-profundo sm:text-3xl">
          Certificados &amp; Relatórios
        </h1>
        <p className="mt-1 text-cinza-texto">
          Cada compra gera um certificado de remoção pronto para seus relatórios de ESG.
        </p>
      </div>

      {/* Selo de impacto consolidado */}
      <div
        className="mt-6 grid animate-fade-up grid-cols-1 gap-4 rounded-xl bg-azul-profundo p-6 text-white sm:grid-cols-3"
        style={{ animationDelay: '60ms' }}
      >
        <div className="flex items-center gap-3 sm:col-span-1">
          <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-azul-oceano">
            <Award size={28} />
          </span>
          <div>
            <p className="text-sm text-verde-agua">Selo de impacto</p>
            <p className="text-lg font-bold">{empresa.nome}</p>
          </div>
        </div>
        <ImpactoNumero icon={Trash2} valor={`${formatarNumero(totalRemovidoKg)} kg`} rotulo="plástico removido" />
        <ImpactoNumero
          icon={Recycle}
          valor={`≈ ${formatarNumero(garrafasEquivalentes(totalRemovidoKg))}`}
          rotulo="garrafas PET equivalentes"
        />
      </div>

      {/* Lista de certificados */}
      {compras.length === 0 ? (
        <div className="card mt-6 flex flex-col items-center justify-center p-12 text-center">
          <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-verde-agua/40 text-azul-oceano">
            <Waves size={26} />
          </span>
          <p className="font-semibold text-azul-profundo">Você ainda não tem certificados</p>
          <p className="mt-1 text-sm text-cinza-texto">
            Apoie um projeto no marketplace para gerar seu primeiro certificado.
          </p>
          <Link to="/app/marketplace" className="btn-primario mt-4">
            Explorar projetos <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {compras.map((cert, i) => (
            <div
              key={cert.id}
              className="card animate-fade-up flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-verde-sucesso/10 text-verde-sucesso">
                <Award size={24} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-azul-profundo/5 px-2.5 py-0.5 text-xs font-semibold text-azul-profundo">
                    {cert.id}
                  </span>
                  <span className="text-xs text-cinza-texto">{formatarData(cert.data)}</span>
                </div>
                <p className="mt-1 truncate font-bold text-azul-profundo">{cert.projetoNome}</p>
                <p className="text-sm text-cinza-texto">{cert.operador}</p>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-lg font-bold text-verde-sucesso">
                    {formatarNumero(cert.kg)} kg
                  </p>
                  <p className="text-sm text-cinza-texto">{formatarBRL(cert.valor)}</p>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    onClick={() => setCertAberto(cert)}
                    className="btn-primario whitespace-nowrap"
                  >
                    <Eye size={16} /> Ver certificado
                  </button>
                  <button
                    onClick={() => baixarRelatorio(cert)}
                    className="btn-secundario whitespace-nowrap"
                  >
                    <Download size={16} /> .txt
                  </button>
                </div>
              </div>
            </div>
          ))}

          <p className="pt-1 text-center text-xs text-cinza-texto">
            Relatórios gerados localmente em formato de texto — documento simulado para demonstração.
          </p>
        </div>
      )}

      <CertificadoModal
        cert={certAberto}
        empresa={empresa}
        aberto={Boolean(certAberto)}
        onFechar={() => setCertAberto(null)}
      />
    </div>
  )
}

function ImpactoNumero({ icon: Icon, valor, rotulo }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-turquesa">
        <Icon size={20} />
      </span>
      <div>
        <p className="text-xl font-bold">{valor}</p>
        <p className="text-sm text-verde-agua">{rotulo}</p>
      </div>
    </div>
  )
}

function montarRelatorio(cert, empresa) {
  const garrafas = garrafasEquivalentes(cert.kg)
  return [
    '====================================================',
    '        MARÉ — CERTIFICADO DE REMOÇÃO DE PLÁSTICO',
    '====================================================',
    '',
    `Certificado nº: ${cert.id}`,
    `Data de emissão: ${formatarData(cert.data)}`,
    '',
    '--- EMPRESA ---',
    `Razão social: ${empresa.nome}`,
    `CNPJ: ${empresa.cnpj}`,
    `Responsável: ${empresa.responsavel}`,
    '',
    '--- PROJETO APOIADO ---',
    `Projeto: ${cert.projetoNome}`,
    `Operador: ${cert.operador}`,
    `Local: ${cert.local}`,
    '',
    '--- IMPACTO ---',
    `Plástico removido: ${formatarNumero(cert.kg)} kg`,
    `Equivalência: aproximadamente ${formatarNumero(garrafas)} garrafas PET`,
    `Preço por crédito: ${formatarBRL(cert.precoPorCredito)} / kg`,
    `Valor total investido: ${formatarBRL(cert.valor)}`,
    '',
    '1 crédito = 1 kg de plástico removido de rios e oceanos.',
    '',
    'Documento simulado para fins de demonstração (MVP acadêmico).',
    '====================================================',
  ].join('\n')
}
