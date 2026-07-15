import KPI from '../components/KPI'
import ChartWrap from '../components/ChartWrap'
import { ZONAS, CANAL_TREND, TICKET_CANAL, BRAND } from '../data'

const canalTrendData = {
  labels: CANAL_TREND.labels,
  datasets: CANAL_TREND.datasets.map(d => ({
    label: d.label,
    data: d.data,
    borderColor: d.color,
    tension: 0.4,
    pointRadius: 3,
    borderWidth: 2,
  })),
}

export default function VentasCanales() {
  const ticketZona = {
    labels: ZONAS.map(z => z.zona),
    datasets: [{
      label: 'Ticket promedio ($ M COP)',
      data: ZONAS.map(z => (z.ventas / z.pedidos).toFixed(2)),
      backgroundColor: BRAND.madera,
      borderRadius: 5,
    }],
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <KPI value="Showroom 44%"  label="Canal líder"        change=""      sub="Envigado, Antioquia" icon="🏬" />
        <KPI value="Arquitectos"   label="Mayor ticket"       change=""      sub="$4.18M por proyecto" icon="📐" />
        <KPI value="Llanogrande"   label="Mayor crecimiento"  change="22.6%" pos={true}  icon="📈" />
        <KPI value="Otras ciudades" label="Alerta"            change="11.3%" pos={false} icon="⚠️" />
      </div>

      {/* Zonas */}
      <div className="bg-surface border border-line rounded-xl p-4 sm:p-5">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <h3 className="text-fg font-medium text-sm">Desempeño por zona de entrega — 1–14 jul 2026</h3>
          <div className="flex gap-3 text-xs text-subtle">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: BRAND.teal }} />Antioquia
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: BRAND.navy }} />Nacional
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ZONAS.map((z, i) => {
            const ticket = (z.ventas / z.pedidos).toFixed(2)
            const nacional = z.ciudad === 'Cundinamarca' || z.ciudad === 'Nacional'
            return (
              <div key={i} className={`p-4 rounded-xl border ${
                !z.pos
                  ? 'bg-red-500/10 border-red-500/30'
                  : nacional
                    ? 'bg-blue-500/5 border-blue-500/20'
                    : 'bg-surface-2/40 border-line-2/40'
              }`}>
                <div className="flex items-center justify-between mb-2 gap-2">
                  <span className="text-fg font-semibold text-sm">{z.zona}</span>
                  {z.tag && (
                    <span className={`text-xs px-2 py-0.5 rounded font-medium flex-shrink-0 ${
                      !z.pos ? 'bg-red-500/20 text-danger'
                      : z.tag.includes('🔥') ? 'bg-orange-500/20 text-warn'
                      : 'bg-line-2 text-fg-2'
                    }`}>{z.tag}</span>
                  )}
                </div>
                <div className="text-subtle text-xs mb-3">{z.ciudad}</div>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-fg font-bold text-xl">${z.ventas}M</div>
                    <div className="text-subtle text-xs">{z.pedidos} pedidos · ${ticket}M ticket</div>
                  </div>
                  <div className={`text-sm font-bold ${z.pos ? 'text-ok' : 'text-danger'}`}>{z.crec}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-surface border border-line rounded-xl p-4 sm:p-5">
          <h3 className="text-fg font-medium text-sm mb-1">Ticket promedio por zona ($ M COP)</h3>
          <p className="text-subtle text-xs mb-4">El oriente compra menos veces, pero mucho más grande</p>
          <ChartWrap type="bar" data={ticketZona} height={220} options={{
            indexAxis: 'y',
            plugins: { legend: { display: false } },
          }} />
        </div>
        <div className="bg-surface border border-line rounded-xl p-4 sm:p-5">
          <h3 className="text-fg font-medium text-sm mb-1">Ventas por canal — tendencia ($ M COP)</h3>
          <p className="text-subtle text-xs mb-4">Marzo a julio 2026 (* parcial)</p>
          <ChartWrap type="line" data={canalTrendData} height={220} />
        </div>
      </div>

      {/* Ticket por canal */}
      <div className="bg-surface border border-line rounded-xl p-4 sm:p-5 overflow-x-auto">
        <h3 className="text-fg font-medium text-sm mb-1">Ticket promedio por canal — 1–14 jul 2026</h3>
        <p className="text-subtle text-xs mb-4">En mobiliario el canal define el tamaño de la venta</p>
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="text-subtle text-xs border-b border-line">
              <th className="text-left pb-3">Canal</th>
              <th className="text-right pb-3">Ticket prom.</th>
              <th className="text-right pb-3">vs Junio</th>
              <th className="text-left pb-3 pl-6">Perfil de compra</th>
            </tr>
          </thead>
          <tbody>
            {TICKET_CANAL.map((r, i) => (
              <tr key={i} className="border-b border-line/50">
                <td className="py-3 text-fg font-medium">{r.canal}</td>
                <td className="py-3 text-right text-fg-2 font-semibold">{r.ticket}</td>
                <td className={`py-3 text-right font-semibold ${r.pos ? 'text-ok' : 'text-danger'}`}>{r.delta}</td>
                <td className="py-3 pl-6 text-subtle text-xs">{r.nota}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 p-3 rounded-xl border" style={{ backgroundColor: 'rgba(99,157,158,0.08)', borderColor: 'rgba(99,157,158,0.25)' }}>
          <div className="text-xs font-semibold mb-1 text-accent">💡 Insight estratégico</div>
          <div className="text-muted text-xs leading-relaxed">
            El canal de <span className="text-fg font-medium">arquitectos y diseñadores</span> tiene un ticket 4.3× mayor que la web
            y es el segundo en participación con solo 24%. Cada relación con un estudio de arquitectura vale, en promedio, lo que 4 clientes
            directos de showroom. Es el canal con mayor retorno por hora comercial invertida y el más subatendido del mix.
          </div>
        </div>
      </div>
    </div>
  )
}
