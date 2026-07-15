import { PERIODO } from '../data'
import ThemeToggle from './ThemeToggle'

const PAGE_TITLE = {
  dashboard:  'Dashboard General',
  pipeline:   'Pipeline Comercial',
  ventas:     'Ventas y Canales',
  catalogo:   'Mix de Catálogo',
  produccion: 'Producción y Entregas',
  agente:     'Agente IA Conversacional',
}

export default function Header({ page, onMenuClick }) {
  return (
    <div className="h-14 bg-app border-b border-line flex items-center justify-between px-4 sm:px-6 flex-shrink-0">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-muted hover:text-fg p-1"
          aria-label="Abrir menú"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <rect y="3"  width="20" height="2" rx="1"/>
            <rect y="9"  width="20" height="2" rx="1"/>
            <rect y="15" width="20" height="2" rx="1"/>
          </svg>
        </button>
        <h1 className="text-fg font-semibold text-sm">{PAGE_TITLE[page]}</h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="hidden sm:flex items-center gap-2 bg-surface border border-line rounded-lg px-3 py-1.5 text-xs text-muted">
          <span>📅</span><span>{PERIODO}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
          <span className="text-subtle text-xs hidden sm:inline">Shopify · Hace 8 min</span>
          <span className="text-subtle text-xs sm:hidden">En línea</span>
        </div>
        <ThemeToggle />
      </div>
    </div>
  )
}
