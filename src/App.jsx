import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Pipeline from './pages/Pipeline'
import VentasCanales from './pages/VentasCanales'
import MixCatalogo from './pages/MixCatalogo'
import Produccion from './pages/Produccion'
import AgenteIA from './pages/AgenteIA'

const PAGES = {
  dashboard:  <Dashboard />,
  pipeline:   <Pipeline />,
  ventas:     <VentasCanales />,
  catalogo:   <MixCatalogo />,
  produccion: <Produccion />,
  agente:     <AgenteIA />,
}

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-app">
      <Sidebar
        page={page}
        setPage={setPage}
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Header page={page} onMenuClick={() => setSidebarOpen(o => !o)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {PAGES[page]}
        </main>
      </div>
    </div>
  )
}
