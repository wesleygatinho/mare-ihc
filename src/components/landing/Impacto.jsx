import { motion } from 'framer-motion'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import Container from '../Container'
import SectionHeading from '../SectionHeading'
import Counter from '../Counter'
import { impactoRede, impactoAcumulado } from '../../data/landing'

export default function Impacto() {
  return (
    <section id="impacto" className="relative overflow-hidden bg-gradiente-profundidade py-20 text-white sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 80% 10%, #0077be 0%, transparent 40%), radial-gradient(circle at 10% 90%, #00b4d8 0%, transparent 35%)',
        }}
      />
      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Impacto real"
          titulo="Números que sua empresa pode comprovar"
          subtitulo="O resultado agregado da rede de operadores parceiros da Maré."
          claro
        />

        {/* Cards de contadores */}
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {impactoRede.map((m, i) => (
            <motion.div
              key={m.rotulo}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-escuro rounded-2xl p-6 text-center"
            >
              <Counter
                valor={m.valor}
                sufixo={m.sufixo}
                casas={m.casas}
                className="text-3xl font-bold text-turquesa sm:text-4xl"
              />
              <p className="mt-2 text-sm text-verde-agua">{m.rotulo}</p>
            </motion.div>
          ))}
        </div>

        {/* Gráfico de impacto acumulado */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="glass-escuro mt-6 rounded-2xl p-6 sm:p-8"
        >
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Plástico removido acumulado</h3>
              <p className="text-sm text-verde-agua">Toneladas retiradas de rios e oceanos em 2025</p>
            </div>
            <span className="hidden text-sm font-semibold text-turquesa sm:block">
              +283% no semestre
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={impactoAcumulado} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradImpacto" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00b4d8" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#00b4d8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="mes" tickLine={false} axisLine={false} tick={{ fill: '#90e0ef', fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#90e0ef', fontSize: 12 }} />
                <Tooltip
                  cursor={{ stroke: '#00b4d8', strokeWidth: 1 }}
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid rgba(255,255,255,0.15)',
                    background: '#0a2540',
                    color: '#fff',
                    fontSize: 13,
                  }}
                  formatter={(v) => [`${v} t`, 'Removido']}
                  labelStyle={{ color: '#90e0ef' }}
                />
                <Area
                  type="monotone"
                  dataKey="t"
                  stroke="#00b4d8"
                  strokeWidth={3}
                  fill="url(#gradImpacto)"
                  dot={{ fill: '#00b4d8', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
