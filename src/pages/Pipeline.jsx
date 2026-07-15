import KPI from '../components/KPI'
import ChartWrap from '../components/ChartWrap'
import { EMBUDO, COTIZACIONES, PIPELINE_SEMANAL, BRAND } from '../data'

const semanalData = {
  labels: PIPELINE_SEMANAL.labels,
  datasets: [
    {
      label: 'Cotizaciones emitidas',
      data: PIPELINE_SEMANAL.cotizadas,
      borderColor: BRAND.teal,
      backgroundColor: 'rgba(99,157,158,0.10)',
      fill: true, tension: 0.4, pointRadius: 3,
    },
    {
      label: 'Cerradas con anticipo',
      data: PIPELINE_SEMANAL.cerradas,
      borderColor: BRAND.verde,
      backgroundColor: 'rgba(34,197,94,0.08)',
      fill: true, tension: 0.4, pointRadius: 3,
    },
  ],
}

export default function Pipeline() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <KPI value="576"    label="Cotizaciones emitidas" change="6.2%" pos={true}  sub="últimos 30 días" icon="📋" />
        <KPI value="32.3%"  label="Tasa de cierre"       change="1.8pt" pos={true}  icon="🎯" />
        <KPI value="$85.4M" label="Pipeline abierto"     change=""      sub="Valor sin cerrar" icon="💼" />
        <KPI value="21 días" label="Ciclo de cierre"     change="3 días" pos={false} icon="🔄" />
      </div>

      {/* Embudo */}
      <div className="bg-surface border border-line rounded-xl p-4 sm:p-5">
        <h3 className="text-fg font-medium text-sm mb-1">Embudo comercial — últimos 30 días</h3>
        <p className="text-subtle text-xs mb-5">
          En mobiliario a pedido el ciclo es largo y el ticket alto: el pipeline es el indicador que anticipa la venta.
          Se mide en ventana móvil porque el ciclo de cierre promedio (21 días) no cabe en un mes calendario.
        </p>
        <div className="space-y-3">
          {EMBUDO.map((e, i) => {
            const prev = i > 0 ? EMBUDO[i - 1] : null
            const conv = prev ? ((e.n / prev.n) * 100).toFixed(1) : null
            return (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5 text-xs">
                  <span className="text-fg-2 font-medium">{e.etapa}</span>
                  <div className="flex items-center gap-3">
                    {conv && <span className="text-subtle">{conv}% del paso anterior</span>}
                    <span className="text-fg font-bold">{e.n.toLocaleString('es-CO')}</span>
                    {/* El % vive fuera de la barra: los rellenos van de teal pálido a
                        verde y ningún color de texto alcanza contraste sobre todos. */}
                    <span className="text-muted tabular-nums w-12 text-right">{e.pct}%</span>
                  </div>
                </div>
                <div className="h-8 bg-surface-2/60 rounded-lg overflow-hidden">
                  <div
                    className="h-full rounded-lg transition-all"
                    style={{ width: `${e.pct}%`, backgroundColor: e.color }}
                  />
                </div>
              </div>
            )
          })}
        </div>
        <div className="mt-5 p-3 bg-yellow-500/10 border border-yellow-500/25 rounded-xl">
          <div className="text-warn text-xs font-semibold mb-1">⚠ Mayor fuga del embudo</div>
          <div className="text-muted text-xs leading-relaxed">
            De 576 cotizaciones emitidas, solo 257 quedan en seguimiento activo: <span className="text-fg font-semibold">319 se enfrían sin contacto</span>.
            Es la caída más pronunciada del embudo (−55.4%) y ocurre después de haber invertido la visita al showroom.
          </div>
        </div>
      </div>

      {/* Tendencia + Cotizaciones en riesgo */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-surface border border-line rounded-xl p-4 sm:p-5">
          <h3 className="text-fg font-medium text-sm mb-4">Cotizaciones vs cierres — últimas 8 semanas</h3>
          <ChartWrap type="line" data={semanalData} height={215} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
            <div className="text-ok font-bold text-2xl mb-1">$27.6M</div>
            <div className="text-ok text-xs font-semibold">0–15 días</div>
            <div className="text-subtle text-xs mt-1.5">Probabilidad 60–95%</div>
          </div>
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
            <div className="text-warn font-bold text-2xl mb-1">$47.4M</div>
            <div className="text-warn text-xs font-semibold">15–30 días</div>
            <div className="text-subtle text-xs mt-1.5">En riesgo · Requiere contacto</div>
          </div>
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
            <div className="text-danger font-bold text-2xl mb-1">$10.4M</div>
            <div className="text-danger text-xs font-semibold">+30 días</div>
            <div className="text-subtle text-xs mt-1.5">Probabilidad bajo 20%</div>
          </div>
        </div>
      </div>

      {/* Tabla cotizaciones */}
      <div className="bg-surface border border-line rounded-xl p-4 sm:p-5 overflow-x-auto">
        <h3 className="text-fg font-medium text-sm mb-1">Cotizaciones abiertas por valor</h3>
        <p className="text-subtle text-xs mb-4">Ordenadas por antigüedad sin contacto</p>
        <table className="w-full text-xs min-w-[640px]">
          <thead>
            <tr className="text-subtle border-b border-line">
              {['Cotización', 'Cliente', 'Valor', 'Etapa', 'Canal', 'Sin contacto', 'Prob.'].map(h => (
                <th key={h} className="text-left pb-3 font-medium pr-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COTIZACIONES.map((c, i) => (
              <tr key={i} className="border-b border-line/40 hover:bg-surface-2/20">
                <td className="py-3 text-muted font-mono pr-3">{c.id}</td>
                <td className="py-3 text-fg font-medium pr-3">{c.cliente}</td>
                <td className="py-3 font-semibold pr-3 text-accent">{c.valor}</td>
                <td className="py-3 text-fg-2 pr-3">{c.etapa}</td>
                <td className="py-3 text-muted pr-3">{c.canal}</td>
                <td className="py-3 pr-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    c.dias > 30 ? 'bg-red-500/20 text-danger'
                    : c.dias > 15 ? 'bg-yellow-500/20 text-warn'
                    : 'bg-green-500/20 text-ok'
                  }`}>{c.dias}d</span>
                </td>
                <td className="py-3">
                  <span className={`font-bold ${
                    c.prob >= 60 ? 'text-ok' : c.prob >= 40 ? 'text-warn' : 'text-danger'
                  }`}>{c.prob}%</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
