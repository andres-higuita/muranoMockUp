import KPI from '../components/KPI'
import ChartWrap from '../components/ChartWrap'
import { ESTADOS_PRODUCCION, LEAD_TIME, CUMPLIMIENTO, MATERIALES, BRAND } from '../data'

const leadData = {
  labels: LEAD_TIME.labels,
  datasets: [
    {
      label: 'Lead time real (días)',
      data: LEAD_TIME.real,
      borderColor: BRAND.rojo,
      backgroundColor: 'rgba(239,68,68,0.10)',
      fill: true, tension: 0.4, pointRadius: 4,
    },
    {
      label: 'Promesa comercial (días)',
      data: LEAD_TIME.prometido,
      borderColor: BRAND.teal,
      tension: 0, pointRadius: 0, borderWidth: 2, borderDash: [6, 4],
    },
  ],
}

const cumpData = {
  labels: CUMPLIMIENTO.labels,
  datasets: [{ data: CUMPLIMIENTO.values, backgroundColor: CUMPLIMIENTO.colors, borderWidth: 0 }],
}

const MAT_STYLE = {
  ok:      { cls: 'bg-green-500/20 text-ok',   txt: 'OK' },
  bajo:    { cls: 'bg-yellow-500/20 text-warn', txt: '⚠ Bajo' },
  critico: { cls: 'bg-red-500/20 text-danger',       txt: '🔴 Crítico' },
}

export default function Produccion() {
  const totalPedidos = ESTADOS_PRODUCCION.reduce((s, e) => s + e.n, 0)
  const maxN = Math.max(...ESTADOS_PRODUCCION.map(e => e.n))

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <KPI value={String(totalPedidos)} label="Pedidos en taller" change="" sub="Backlog activo" icon="🪚" />
        <KPI value="$317M"  label="Valor del backlog"    change=""       sub="Comprometido con clientes" icon="📦" />
        <KPI value="34 días" label="Lead time real"      change="9 días" pos={false} sub="sobre la promesa de 25" icon="⏱️" />
        <KPI value="82%"    label="Entregas a tiempo"    change="6pt"    pos={false} icon="✅" />
      </div>

      {/* Estados de producción */}
      <div className="bg-surface border border-line rounded-xl p-4 sm:p-5">
        <h3 className="text-fg font-medium text-sm mb-1">Pedidos por etapa del taller</h3>
        <p className="text-subtle text-xs mb-5">
          Fabricación a pedido: cada pieza recorre el taller. La etapa más cargada define el lead time de todo el negocio.
        </p>
        <div className="space-y-3">
          {ESTADOS_PRODUCCION.map((e, i) => (
            <div key={i}>
              <div className="flex items-center justify-between mb-1.5 text-xs">
                <span className={`font-medium ${e.estado === 'Retrasado' ? 'text-danger' : 'text-fg-2'}`}>
                  {e.estado === 'Retrasado' ? '⚠ ' : ''}{e.estado}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-faint">{e.rango}</span>
                  <span className="text-fg font-bold w-8 text-right">{e.n}</span>
                </div>
              </div>
              <div className="h-8 bg-surface-2/60 rounded-lg overflow-hidden">
                <div
                  className="h-full rounded-lg"
                  style={{ width: `${(e.n / maxN) * 100}%`, backgroundColor: e.color }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 p-3 bg-red-500/10 border border-red-500/25 rounded-xl">
          <div className="text-danger text-xs font-semibold mb-1">🔴 Cuello de botella identificado</div>
          <div className="text-muted text-xs leading-relaxed">
            <span className="text-fg font-medium">Pintura y tapicería</span> concentra 41 pedidos en una ventana de 8 días —
            es la etapa con menor capacidad instalada del taller. Los 13 pedidos retrasados (+35 días, <span className="text-fg font-medium">$38M COP comprometidos</span>)
            pasaron todos por ahí. Ampliar capacidad en esta etapa es lo que destraba el lead time completo.
          </div>
        </div>
      </div>

      {/* Lead time + cumplimiento */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-surface border border-line rounded-xl p-4 sm:p-5">
          <h3 className="text-fg font-medium text-sm mb-1">Lead time real vs promesa comercial</h3>
          <p className="text-subtle text-xs mb-4">La brecha se abre mes a mes — hoy son 9 días de incumplimiento estructural</p>
          <ChartWrap type="line" data={leadData} height={215} options={{
            scales: {
              y: { min: 15, max: 40, ticks: { callback: v => v + 'd' } },
            },
          }} />
        </div>
        <div className="bg-surface border border-line rounded-xl p-4 sm:p-5">
          <h3 className="text-fg font-medium text-sm mb-1">Cumplimiento de entregas</h3>
          <p className="text-subtle text-xs mb-4">Julio 2026</p>
          <ChartWrap type="doughnut" data={cumpData} height={175} options={{
            cutout: '65%',
            plugins: { legend: { position: 'bottom', labels: { font: { size: 10 }, padding: 8 } } },
          }} />
        </div>
      </div>

      {/* Materiales */}
      <div className="bg-surface border border-line rounded-xl p-4 sm:p-5 overflow-x-auto">
        <h3 className="text-fg font-medium text-sm mb-1">Materiales — cobertura de stock</h3>
        <p className="text-subtle text-xs mb-4">Roble y cedro secados y tratados, postformado y enchapes para decoración</p>
        <table className="w-full text-sm min-w-[520px]">
          <thead>
            <tr className="text-subtle text-xs border-b border-line">
              <th className="text-left pb-3">Material</th>
              <th className="text-right pb-3">Uso en producción</th>
              <th className="text-center pb-3">Estado</th>
              <th className="text-left pb-3 pl-6">Cobertura</th>
            </tr>
          </thead>
          <tbody>
            {MATERIALES.map((m, i) => {
              const st = MAT_STYLE[m.estado]
              return (
                <tr key={i} className="border-b border-line/50">
                  <td className="py-3 text-fg font-medium">{m.material}</td>
                  <td className="py-3 text-right text-fg-2">{m.uso}</td>
                  <td className="py-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${st.cls}`}>{st.txt}</span>
                  </td>
                  <td className="py-3 pl-6 text-subtle text-xs">{m.nota}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <div className="mt-4 p-3 bg-red-500/10 border border-red-500/25 rounded-xl">
          <div className="text-danger text-xs font-semibold mb-1">🔴 Riesgo de paro de línea</div>
          <div className="text-muted text-xs leading-relaxed">
            Los <span className="text-fg font-medium">enchapes tienen cobertura para 1 semana</span> y participan en el 11% de la producción —
            concentrada en salas y comedores, que juntas pesan 47% de las ventas. Sin reorden inmediato, el cuello de botella de
            pintura y tapicería se agrava.
          </div>
        </div>
      </div>
    </div>
  )
}
