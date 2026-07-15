import { useMemo } from 'react'
import {
  Chart as ChartJS,
  CategoryScale, LinearScale,
  PointElement, LineElement,
  BarElement, ArcElement,
  Filler, Tooltip, Legend,
} from 'chart.js'
import { Line, Bar, Doughnut } from 'react-chartjs-2'
import { useTheme } from '../theme-context'

ChartJS.register(
  CategoryScale, LinearScale,
  PointElement, LineElement,
  BarElement, ArcElement,
  Filler, Tooltip, Legend,
)

/** Chart.js pinta a canvas: no hereda CSS, hay que pasarle los colores del tema. */
function readThemeColors() {
  const s = getComputedStyle(document.documentElement)
  const v = (n, fb) => s.getPropertyValue(n).trim() || fb
  return {
    tick:   v('--chart-tick', '#71717a'),
    grid:   v('--chart-grid', '#27272a'),
    legend: v('--chart-legend', '#a1a1aa'),
  }
}

export default function ChartWrap({ type, data, options = {}, height = 200 }) {
  const { theme } = useTheme()
  const isRadial = type === 'doughnut' || type === 'pie'

  // Depende de `theme` para releer las variables CSS tras cada cambio.
  const c = useMemo(readThemeColors, [theme])

  const merged = useMemo(() => {
    const { plugins: oPlugins = {}, scales: oScales = {}, ...oRest } = options
    const { legend: oLegend = {}, ...oOtherPlugins } = oPlugins

    const axis = (o = {}) => ({
      ...o,
      ticks: { color: c.tick, font: { size: 10 }, ...(o.ticks ?? {}) },
      grid:  { color: c.grid, ...(o.grid ?? {}) },
    })

    return {
      responsive: true,
      maintainAspectRatio: false,
      ...oRest,
      plugins: {
        ...oOtherPlugins,
        legend: {
          ...oLegend,
          labels: { color: c.legend, font: { size: 11 }, ...(oLegend.labels ?? {}) },
        },
      },
      ...(!isRadial && {
        scales: {
          x: axis(oScales.x),
          y: axis(oScales.y),
        },
      }),
    }
  }, [options, c, isRadial])

  return (
    <div style={{ height }}>
      {type === 'line'     && <Line     data={data} options={merged} />}
      {type === 'bar'      && <Bar      data={data} options={merged} />}
      {type === 'doughnut' && <Doughnut data={data} options={merged} />}
    </div>
  )
}
