import KPI from '../components/KPI'
import ChartWrap from '../components/ChartWrap'
import { PRODUCTOS, CATEGORIAS, CROSS_SELL, CATALOGO_STATS, BRAND } from '../data'

const fmtCOP = (n) => '$' + n.toLocaleString('es-CO')

const volData = {
  labels: PRODUCTOS.map(p => p.nombre),
  datasets: [{
    label: 'Unidades — julio',
    data: PRODUCTOS.map(p => p.unidades),
    backgroundColor: [BRAND.teal, BRAND.navy, BRAND.madera, BRAND.salvia, BRAND.tealLight, BRAND.tealDark],
    borderRadius: 5,
  }],
}

const margenData = {
  labels: PRODUCTOS.map(p => p.nombre),
  datasets: [{
    label: 'Margen bruto (%)',
    data: PRODUCTOS.map(p => p.margen),
    backgroundColor: PRODUCTOS.map(p => p.margen >= 60 ? BRAND.verde : p.margen >= 52 ? BRAND.ambar : BRAND.rojo),
    borderRadius: 5,
  }],
}

const catData = {
  labels: CATEGORIAS.labels,
  datasets: [{ data: CATEGORIAS.values, backgroundColor: CATEGORIAS.colors, borderWidth: 0 }],
}

const STOCK_STYLE = {
  ok:      { cls: 'bg-green-500/20 text-ok',   txt: 'Disponible' },
  bajo:    { cls: 'bg-yellow-500/20 text-warn', txt: 'Stock bajo' },
  agotado: { cls: 'bg-red-500/20 text-danger',       txt: 'Agotado' },
}

export default function MixCatalogo() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <KPI value="170"          label="SKUs en catálogo"   change=""     sub="Publicados en Shopify" icon="🗂️" />
        <KPI value="38"           label="SKUs agotados"      change="22%"  pos={false} sub="del catálogo web" icon="🚫" />
        <KPI value="Consola Deco" label="Mayor margen (63%)" change=""     icon="🏆" />
        <KPI value="31"           label="Sin rotación 90d"   change=""     sub="Capital inmóvil" icon="🕸️" />
      </div>

      {/* Categorías + salud catálogo */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-surface border border-line rounded-xl p-4 sm:p-5">
          <h3 className="text-fg font-medium text-sm mb-1">Ventas por categoría</h3>
          <p className="text-subtle text-xs mb-4">Participación sobre ventas de julio</p>
          <ChartWrap type="doughnut" data={catData} height={180} options={{
            cutout: '60%',
            plugins: { legend: { position: 'bottom', labels: { font: { size: 9 }, padding: 6 } } },
          }} />
        </div>

        <div className="lg:col-span-2 bg-surface border border-line rounded-xl p-4 sm:p-5">
          <h3 className="text-fg font-medium text-sm mb-1">Salud del catálogo — {CATALOGO_STATS.total} SKUs</h3>
          <p className="text-subtle text-xs mb-4">Disponibilidad y rotación sobre el catálogo publicado</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
              <div className="text-danger font-bold text-3xl mb-1">{CATALOGO_STATS.agotados}</div>
              <div className="text-danger text-sm font-semibold">Agotados</div>
              <div className="text-subtle text-xs mt-2">22% del catálogo · sin conversión posible</div>
            </div>
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
              <div className="text-warn font-bold text-3xl mb-1">{CATALOGO_STATS.bajoStock}</div>
              <div className="text-warn text-sm font-semibold">Stock bajo</div>
              <div className="text-subtle text-xs mt-2">Riesgo de agotarse este mes</div>
            </div>
            <div className="bg-surface-2/60 border border-line-2/50 rounded-xl p-4">
              <div className="text-fg-2 font-bold text-3xl mb-1">{CATALOGO_STATS.sinRotacion}</div>
              <div className="text-muted text-sm font-semibold">Sin rotación 90d</div>
              <div className="text-subtle text-xs mt-2">Ni una venta · candidatos a descontinuar</div>
            </div>
          </div>
          <div className="p-3 bg-red-500/8 border border-red-500/25 rounded-xl">
            <div className="text-danger text-xs font-semibold mb-1">⚠ El catálogo tiene dos problemas opuestos</div>
            <div className="text-muted text-xs leading-relaxed">
              38 SKUs agotados que <span className="text-fg font-medium">sí tienen demanda</span> y 31 SKUs que nunca rotan y
              <span className="text-fg font-medium"> ocupan capital y espacio</span>. Depurar los segundos libera taller y showroom
              para sostener los primeros.
            </div>
          </div>
        </div>
      </div>

      {/* Volumen + margen */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-surface border border-line rounded-xl p-4 sm:p-5">
          <h3 className="text-fg font-medium text-sm mb-1">Volumen por producto</h3>
          <p className="text-subtle text-xs mb-4">Unidades — últimos 30 días</p>
          <ChartWrap type="bar" data={volData} height={220} options={{
            indexAxis: 'y',
            plugins: { legend: { display: false } },
          }} />
        </div>
        <div className="bg-surface border border-line rounded-xl p-4 sm:p-5">
          <h3 className="text-fg font-medium text-sm mb-1">Margen bruto por producto</h3>
          <p className="text-subtle text-xs mb-4">Verde ≥60% · Amarillo 52–60% · Rojo &lt;52%</p>
          <ChartWrap type="bar" data={margenData} height={220} options={{
            indexAxis: 'y',
            plugins: { legend: { display: false } },
            scales: {
              x: { min: 0, max: 100, ticks: { callback: v => v + '%' } },
            },
          }} />
        </div>
      </div>

      {/* Tabla productos */}
      <div className="bg-surface border border-line rounded-xl p-4 sm:p-5 overflow-x-auto">
        <h3 className="text-fg font-medium text-sm mb-1">Piezas más vendidas — contribución real</h3>
        <p className="text-subtle text-xs mb-4">
          Últimos 30 días · El volumen engaña: lo que paga la operación es el margen aportado
        </p>
        <table className="w-full text-xs min-w-[680px]">
          <thead>
            <tr className="text-subtle border-b border-line">
              {['Producto', 'Categoría', 'Precio', 'Unidades', 'Margen', 'Margen aportado', 'Stock'].map(h => (
                <th key={h} className="text-left pb-3 font-medium pr-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PRODUCTOS.map((p, i) => {
              const aportado = (p.precio * p.unidades * p.margen) / 100
              const st = STOCK_STYLE[p.stock]
              return (
                <tr key={i} className="border-b border-line/40 hover:bg-surface-2/20">
                  <td className="py-3 text-fg font-medium pr-3">{p.nombre}</td>
                  <td className="py-3 text-subtle pr-3">{p.cat}</td>
                  <td className="py-3 text-fg-2 pr-3">{fmtCOP(p.precio)}</td>
                  <td className="py-3 text-fg-2 pr-3">{p.unidades}</td>
                  <td className="py-3 pr-3">
                    <span className={`font-bold ${p.margen >= 60 ? 'text-ok' : p.margen >= 52 ? 'text-warn' : 'text-danger'}`}>
                      {p.margen}%
                    </span>
                  </td>
                  <td className="py-3 font-semibold pr-3 text-accent">
                    ${(aportado / 1e6).toFixed(1)}M
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${st.cls}`}>{st.txt}</span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Cross-sell */}
      <div className="bg-surface border border-line rounded-xl p-4 sm:p-5">
        <h3 className="text-fg font-medium text-sm mb-1">Oportunidades de venta cruzada detectadas</h3>
        <p className="text-subtle text-xs mb-4">
          En mobiliario la palanca no es la recompra — es el <span className="text-muted font-medium">attach rate</span>: qué más se lleva el cliente en la misma visita.
        </p>
        <div className="space-y-3">
          {CROSS_SELL.map((item, i) => (
            <div key={i} className={`flex items-start sm:items-center gap-3 sm:gap-4 p-4 rounded-xl border flex-col sm:flex-row ${
              item.lvl === 'alta' ? 'border-[rgba(99,157,158,0.3)] bg-[rgba(99,157,158,0.08)]' : 'bg-blue-500/8 border-blue-500/20'
            }`}>
              <span className={`text-xs font-bold px-2 py-1 rounded flex-shrink-0 ${
                item.lvl === 'alta' ? 'text-white' : 'bg-blue-500/20 text-info'
              }`} style={item.lvl === 'alta' ? { backgroundColor: BRAND.tealDark } : undefined}>
                {item.lvl.toUpperCase()}
              </span>
              <div className="flex-1">
                <div className="text-fg font-semibold text-sm">{item.prod}</div>
                <div className="text-muted text-xs mt-0.5">{item.opp}</div>
              </div>
              <div className="text-ok text-sm font-semibold whitespace-nowrap">{item.impacto}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
