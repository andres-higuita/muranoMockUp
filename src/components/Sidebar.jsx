import { BRAND } from '../data'

const NAV = [
  { id:'dashboard',  icon:'⊞', label:'Dashboard' },
  { id:'pipeline',   icon:'◎', label:'Pipeline Comercial' },
  { id:'ventas',     icon:'⬡', label:'Ventas y Canales' },
  { id:'catalogo',   icon:'⊕', label:'Mix de Catálogo' },
  { id:'produccion', icon:'◈', label:'Producción y Entregas' },
  { id:'agente',     icon:'✦', label:'Agente IA' },
]

export default function Sidebar({ page, setPage, open, setOpen }) {
  const handleNav = (id) => {
    setPage(id)
    setOpen(false)
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30
        w-56 bg-app border-r border-line
        flex flex-col h-screen flex-shrink-0
        transition-transform duration-200
        ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="p-5 border-b border-line flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center flex-shrink-0 p-1">
            <img
              src={BRAND.logo}
              alt="Galería Murano"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="text-fg font-bold text-sm truncate">Galería Murano</div>
            <div className="text-subtle text-xs truncate">Inteligencia Comercial</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {NAV.map(n => {
            const active = page === n.id
            return (
              <button
                key={n.id}
                onClick={() => handleNav(n.id)}
                style={active ? { backgroundColor: BRAND.tealDark } : undefined}
                className={`nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left ${
                  active
                    ? 'text-white font-semibold'
                    : 'text-muted hover:bg-surface-2 hover:text-fg'
                }`}
              >
                <span className="flex-shrink-0">{n.icon}</span>
                <span className="truncate">{n.label}</span>
              </button>
            )
          })}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-line">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 bg-line-2 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">GM</div>
            <div className="min-w-0">
              <div className="text-fg text-xs font-medium truncate">Gerencia</div>
              <div className="text-subtle text-xs">Galería Murano</div>
            </div>
          </div>
          <div className="text-xs text-faint">Showroom Envigado · Antioquia</div>
        </div>
      </aside>
    </>
  )
}
