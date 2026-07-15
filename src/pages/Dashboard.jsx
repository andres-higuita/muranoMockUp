import KPI from '../components/KPI'
import ChartWrap from '../components/ChartWrap'
import { VENTAS_MENSUALES, ZONAS, CANALES, ALERTAS, BRAND } from '../data'

export default function Dashboard() {
  const trendData = {
    labels: VENTAS_MENSUALES.labels,
    datasets: [
      {
        label: '2026 — Ventas ($ M COP)',
        data: VENTAS_MENSUALES.data,
        borderColor: BRAND.teal,
        backgroundColor: 'rgba(99,157,158,0.14)',
        fill: true, tension: 0.4,
        pointBackgroundColor: BRAND.teal, pointRadius: 4,
      },
      {
        label: '2025 — mismo período',
        data: VENTAS_MENSUALES.prev,
        borderColor: BRAND.navy,
        backgroundColor: 'rgba(61,90,143,0.05)',
        fill: true, tension: 0.4,
        pointRadius: 3, borderDash: [5, 3],
      },
    ],
  }

  const canalData = {
    labels: CANALES.labels,
    datasets: [{ data: CANALES.values, backgroundColor: CANALES.colors, borderWidth: 0 }],
  }

  const zonaData = {
    labels: ZONAS.map(z => z.zona),
    datasets: [{
      label: 'Ventas jul ($ M COP)',
      data: ZONAS.map(z => z.ventas),
      backgroundColor: ZONAS.map(z => z.pos ? BRAND.teal : BRAND.rojo),
      borderRadius: 5,
    }],
  }

  return (
    <div className="space-y-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <KPI value="$186M"  label="Ventas julio (parcial)" change="14.8%" pos={true}  sub="vs mismo período 2025" icon="💰" />
        <KPI value="$2.14M" label="Ticket promedio"        change="3.2%"  pos={true}  icon="🧾" />
        <KPI value="87"     label="Pedidos julio (parcial)" change="8.4%" pos={true}  icon="🛋️" />
        <KPI value="34 días" label="Lead time real"        change="9 días" pos={false} sub="sobre la promesa de 25" icon="⏱️" />
      </div>

      {/* Tendencia + Canales */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-surface border border-line rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-fg font-medium text-sm">Ventas 2026 vs 2025 ($ M COP)</h3>
            <span className="text-subtle text-xs hidden sm:inline">* Julio parcial</span>
          </div>
          <ChartWrap type="line" data={trendData} height={200} />
        </div>
        <div className="bg-surface border border-line rounded-xl p-4 sm:p-5">
          <h3 className="text-fg font-medium text-sm mb-4">Distribución por canal</h3>
          <ChartWrap type="doughnut" data={canalData} height={185} options={{
            cutout: '65%',
            plugins: {
              legend: { position: 'bottom', labels: { font: { size: 9 }, padding: 7 } },
            },
          }} />
        </div>
      </div>

      {/* Zonas + Alertas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-surface border border-line rounded-xl p-4 sm:p-5">
          <h3 className="text-fg font-medium text-sm mb-1">Ventas por zona de entrega ($ M COP)</h3>
          <p className="text-subtle text-xs mb-4">1–14 jul 2026 · Showroom único en Envigado con despacho nacional</p>
          <ChartWrap type="bar" data={zonaData} height={215} options={{
            indexAxis: 'y',
            plugins: { legend: { display: false } },
          }} />
        </div>
        <div className="bg-surface border border-line rounded-xl p-4 sm:p-5">
          <h3 className="text-fg font-medium text-sm mb-4">Alertas activas</h3>
          <div className="space-y-3">
            {ALERTAS.map((a, i) => (
              <div key={i} className={`p-3 rounded-lg border ${
                a.lvl === 'critical' ? 'bg-red-500/10 border-red-500/30' : 'bg-yellow-500/10 border-yellow-500/30'
              }`}>
                <div className={`text-xs font-semibold mb-1 ${a.lvl === 'critical' ? 'text-danger' : 'text-warn'}`}>
                  {a.lvl === 'critical' ? '🔴' : '🟡'} {a.titulo}
                </div>
                <div className="text-muted text-xs leading-relaxed">{a.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lectura del período */}
      <div className="bg-surface border rounded-xl p-4 sm:p-5" style={{ borderColor: 'rgba(99,157,158,0.3)' }}>
        <div className="text-xs font-semibold mb-2 text-accent">💡 Lectura del período</div>
        <div className="text-muted text-sm leading-relaxed">
          Las ventas crecen <span className="text-ok font-semibold">+14.8%</span> frente a 2025 y el ticket promedio sube,
          pero el lead time real pasó de 26 a <span className="text-danger font-semibold">34 días</span> contra una promesa comercial de 25.
          La restricción del negocio hoy <span className="text-fg font-semibold">no es la demanda, es el taller</span>:
          41 pedidos represados en pintura y tapicería, y enchapes con stock para una semana.
        </div>
      </div>
    </div>
  )
}
