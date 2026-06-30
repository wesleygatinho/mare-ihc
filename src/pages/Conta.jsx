import { useState } from 'react'
import { Building2, Pencil, Check, X, Target, Receipt } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { useToast } from '../context/ToastContext'
import { formatarBRL, formatarData, formatarNumero } from '../utils/formato'

export default function Conta() {
  const { empresa, atualizarEmpresa, compras, totalInvestido, totalRemovidoKg, percentualMeta } =
    useStore()
  const { toast } = useToast()
  const [editando, setEditando] = useState(false)
  const [form, setForm] = useState(empresa)

  const iniciarEdicao = () => {
    setForm(empresa)
    setEditando(true)
  }

  const salvar = () => {
    atualizarEmpresa({
      ...form,
      metaAnualKg: Number(form.metaAnualKg) || empresa.metaAnualKg,
    })
    setEditando(false)
    toast('Dados da empresa atualizados.', 'sucesso')
  }

  return (
    <div>
      <div className="animate-fade-up">
        <h1 className="text-2xl font-bold text-azul-profundo sm:text-3xl">Conta da empresa</h1>
        <p className="mt-1 text-cinza-texto">Gerencie os dados da sua organização e a meta anual.</p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Dados da empresa */}
        <div className="card animate-fade-up p-6 lg:col-span-2">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-azul-oceano/10 text-azul-oceano">
                <Building2 size={24} />
              </span>
              <div>
                <h2 className="text-lg font-bold text-azul-profundo">Dados cadastrais</h2>
                <p className="text-sm text-cinza-texto">Informações da organização</p>
              </div>
            </div>
            {!editando ? (
              <button onClick={iniciarEdicao} className="btn-secundario">
                <Pencil size={15} /> Editar
              </button>
            ) : (
              <div className="flex gap-2">
                <button onClick={salvar} className="btn-primario">
                  <Check size={15} /> Salvar
                </button>
                <button
                  onClick={() => setEditando(false)}
                  className="btn-secundario border-cinza-texto/30 text-cinza-texto"
                >
                  <X size={15} /> Cancelar
                </button>
              </div>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <CampoEditavel
              label="Razão social"
              valor={form.nome}
              editando={editando}
              onChange={(v) => setForm({ ...form, nome: v })}
            />
            <CampoEditavel label="CNPJ" valor={form.cnpj} editando={false} />
            <CampoEditavel
              label="Setor"
              valor={form.setor}
              editando={editando}
              onChange={(v) => setForm({ ...form, setor: v })}
            />
            <CampoEditavel
              label="Responsável"
              valor={form.responsavel}
              editando={editando}
              onChange={(v) => setForm({ ...form, responsavel: v })}
            />
            <CampoEditavel
              label="E-mail"
              valor={form.email}
              editando={editando}
              onChange={(v) => setForm({ ...form, email: v })}
            />
            <CampoEditavel
              label="Cidade"
              valor={form.cidade}
              editando={editando}
              onChange={(v) => setForm({ ...form, cidade: v })}
            />
            <CampoEditavel
              label="Meta anual (kg)"
              valor={editando ? form.metaAnualKg : formatarNumero(form.metaAnualKg)}
              editando={editando}
              type="number"
              onChange={(v) => setForm({ ...form, metaAnualKg: v })}
            />
          </div>
        </div>

        {/* Resumo / meta */}
        <div className="space-y-6">
          <div className="card animate-fade-up p-6" style={{ animationDelay: '60ms' }}>
            <div className="flex items-center gap-2">
              <Target size={18} className="text-verde-sucesso" />
              <h2 className="font-bold text-azul-profundo">Progresso da meta anual</h2>
            </div>
            <p className="mt-4 text-3xl font-bold text-azul-profundo">
              {Math.round(percentualMeta)}%
            </p>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-verde-agua/40">
              <div
                className="h-full rounded-full bg-verde-sucesso transition-all"
                style={{ width: `${percentualMeta}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-cinza-texto">
              {formatarNumero(totalRemovidoKg)} de {formatarNumero(empresa.metaAnualKg)} kg
            </p>
          </div>

          <div className="card animate-fade-up p-6" style={{ animationDelay: '120ms' }}>
            <div className="flex items-center gap-2">
              <Receipt size={18} className="text-azul-oceano" />
              <h2 className="font-bold text-azul-profundo">Resumo financeiro</h2>
            </div>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-cinza-texto">Compras realizadas</dt>
                <dd className="font-semibold text-azul-profundo">{compras.length}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-cinza-texto">Total investido</dt>
                <dd className="font-semibold text-azul-profundo">{formatarBRL(totalInvestido)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Faturas / histórico */}
      <div className="card mt-6 animate-fade-up overflow-hidden p-0" style={{ animationDelay: '160ms' }}>
        <div className="border-b border-azul-profundo/5 p-5">
          <h2 className="font-bold text-azul-profundo">Faturas e compras</h2>
        </div>
        {compras.length === 0 ? (
          <p className="p-8 text-center text-sm text-cinza-texto">
            Nenhuma compra registrada até o momento.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-azul-profundo/5 text-left text-xs uppercase tracking-wide text-cinza-texto">
                  <th className="px-5 py-3 font-semibold">Certificado</th>
                  <th className="px-5 py-3 font-semibold">Projeto</th>
                  <th className="px-5 py-3 font-semibold">Data</th>
                  <th className="px-5 py-3 text-right font-semibold">Kg</th>
                  <th className="px-5 py-3 text-right font-semibold">Valor</th>
                </tr>
              </thead>
              <tbody>
                {compras.map((c) => (
                  <tr key={c.id} className="border-b border-azul-profundo/5 last:border-0">
                    <td className="px-5 py-3 font-semibold text-azul-profundo">{c.id}</td>
                    <td className="px-5 py-3 text-cinza-texto">{c.projetoNome}</td>
                    <td className="px-5 py-3 text-cinza-texto">{formatarData(c.data)}</td>
                    <td className="px-5 py-3 text-right text-azul-profundo">
                      {formatarNumero(c.kg)}
                    </td>
                    <td className="px-5 py-3 text-right font-semibold text-azul-profundo">
                      {formatarBRL(c.valor)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

function CampoEditavel({ label, valor, editando, onChange, type = 'text' }) {
  return (
    <div>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-cinza-texto">
        {label}
      </span>
      {editando && onChange ? (
        <input
          type={type}
          value={valor}
          onChange={(e) => onChange(e.target.value)}
          className="input-base"
        />
      ) : (
        <p className="font-medium text-azul-profundo">{valor}</p>
      )}
    </div>
  )
}
