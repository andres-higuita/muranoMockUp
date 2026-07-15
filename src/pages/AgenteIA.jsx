import { useState, useEffect, useRef, useCallback } from 'react'
import { AI_QA, BRAND } from '../data'

const SUGGESTED_Q = Object.keys(AI_QA)

function formatMsg(text) {
  return text.split('\n').map((line, i) => {
    if (!line.trim()) return <div key={i} className="h-1.5" />
    if (line.startsWith('|') && line.includes('---')) return null
    if (line.startsWith('|')) {
      const cells = line.split('|').map(c => c.trim()).filter(Boolean)
      return (
        <div key={i} className="flex gap-2 text-xs border-b border-line-2/40 py-1.5">
          {cells.map((c, j) => (
            <span key={j}
              className={`flex-1 ${j === 0 ? 'text-muted' : j === 1 ? 'text-fg font-medium' : 'text-ok'}`}
              dangerouslySetInnerHTML={{ __html: c.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}
            />
          ))}
        </div>
      )
    }
    if (line.startsWith('•')) {
      return (
        <div key={i} className="flex gap-2 mt-1">
          <span className="flex-shrink-0 text-accent">•</span>
          <span dangerouslySetInnerHTML={{ __html: line.slice(1).trim().replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
        </div>
      )
    }
    if (line.startsWith('_') && line.endsWith('_')) {
      return <div key={i} className="text-subtle text-xs mt-2 pt-2 border-t border-line-2/40">{line.slice(1, -1)}</div>
    }
    return <div key={i} dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
  }).filter(Boolean)
}

export default function AgenteIA() {
  const [msgs, setMsgs] = useState([{
    role: 'assistant',
    text: 'Hola, soy el **Agente de Inteligencia Comercial** de Galería Murano 🪑\n\nPuedo responder preguntas sobre ventas, pipeline de cotizaciones, catálogo, producción y entregas, cruzando los datos de Shopify con el ERP del taller. ¿En qué te ayudo hoy?',
  }])
  const [typing, setTyping] = useState(false)
  const [input, setInput] = useState('')
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs, typing])

  const send = useCallback((text) => {
    if (!text.trim() || typing) return
    setMsgs(prev => [...prev, { role: 'user', text }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      const resp = AI_QA[text] ??
        `Consultando datos de Shopify y el ERP del taller...\n\nEn el sistema real, esta pregunta se procesaría contra la base de datos de Galería Murano para darte una respuesta precisa con datos actualizados.\n\n_Fuente: Shopify + ERP Murano · Actualizado: hoy 06:00 AM_`
      setTyping(false)
      setMsgs(prev => [...prev, { role: 'assistant', text: resp }])
    }, 1600 + Math.random() * 600)
  }, [typing])

  return (
    <div className="flex gap-4" style={{ height: 'calc(100vh - 120px)', minHeight: '400px' }}>

      {/* Chat principal */}
      <div className="flex-1 flex flex-col bg-surface border border-line rounded-xl overflow-hidden min-h-0">
        <div className="p-4 border-b border-line flex items-center gap-3 flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center flex-shrink-0 p-1">
            <img src={BRAND.logo} alt="Galería Murano" className="w-full h-full object-contain" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-fg font-semibold text-sm">Agente Murano</div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0" />
              <span className="text-muted text-xs truncate">En línea · Datos actualizados hace 8 min</span>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
            <span className="text-xs bg-surface-2 border border-line-2 px-3 py-1 rounded-full text-muted">Shopify + ERP</span>
            <span
              className="text-xs px-3 py-1 rounded-full border text-accent"
              style={{ borderColor: 'rgba(99,157,158,0.35)', backgroundColor: 'rgba(99,157,158,0.12)' }}
            >
              Modelo privado
            </span>
          </div>
        </div>

        {/* Mensajes */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 min-h-0">
          {msgs.map((m, i) => (
            <div key={i} className={`msg-in flex ${m.role === 'user' ? 'justify-end' : 'gap-3'} mb-4`}>
              {m.role === 'assistant' && (
                <div className="w-8 h-8 bg-surface-2 border border-line-2 rounded-xl flex items-center justify-center text-sm flex-shrink-0 mt-0.5">✦</div>
              )}
              <div
                className={`text-sm leading-relaxed rounded-2xl px-4 py-3 max-w-[85%] lg:max-w-2xl ${
                  m.role === 'user'
                    ? 'text-white rounded-tr-sm'
                    : 'bg-surface-2 border border-line-2 text-fg-2 rounded-tl-sm'
                }`}
                style={m.role === 'user' ? { backgroundColor: BRAND.tealDark } : undefined}
              >
                {formatMsg(m.text)}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex gap-3 mb-4 msg-in">
              <div className="w-8 h-8 bg-surface-2 border border-line-2 rounded-xl flex items-center justify-center text-sm flex-shrink-0">✦</div>
              <div className="bg-surface-2 border border-line-2 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-2 h-2 rounded-full dot-bounce"
                    style={{ backgroundColor: BRAND.tealLight, animationDelay: `${i * 0.2}s` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Sugerencias móvil */}
        <div className="lg:hidden px-4 pt-3 flex gap-2 overflow-x-auto flex-shrink-0 pb-1" style={{ scrollbarWidth: 'none' }}>
          {SUGGESTED_Q.map((q, i) => (
            <button
              key={i}
              onClick={() => send(q)}
              disabled={typing}
              className="flex-shrink-0 text-xs text-muted bg-surface-2 border border-line-2 rounded-full px-3 py-1.5 whitespace-nowrap hover:bg-line-2 hover:text-fg transition-colors disabled:opacity-40"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-line flex-shrink-0">
          <div className="flex gap-3">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send(input)}
              placeholder="Escribe tu pregunta sobre el negocio..."
              disabled={typing}
              className="flex-1 bg-surface-2 border border-line-2 rounded-xl px-4 py-3 text-sm text-fg placeholder-subtle outline-none transition-colors focus:border-[#639d9e]"
            />
            <button
              onClick={() => send(input)}
              disabled={typing || !input.trim()}
              style={{ backgroundColor: BRAND.tealDark }}
              className="disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl px-5 py-3 text-sm font-medium transition-opacity hover:opacity-90 flex-shrink-0"
            >
              Enviar
            </button>
          </div>
        </div>
      </div>

      {/* Panel derecho */}
      <div className="hidden lg:flex w-72 flex-col gap-4 flex-shrink-0 overflow-y-auto">
        <div className="bg-surface border border-line rounded-xl p-4">
          <h3 className="text-fg-2 font-semibold text-sm mb-3">💬 Preguntas sugeridas</h3>
          <div className="flex flex-col gap-2">
            {SUGGESTED_Q.map((q, i) => (
              <button
                key={i}
                onClick={() => send(q)}
                disabled={typing}
                className="w-full text-left text-xs text-muted bg-surface-2 hover:bg-line-2 hover:text-fg border border-line-2 rounded-xl px-3 py-2.5 transition-colors disabled:opacity-40 leading-relaxed"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-line rounded-xl p-4">
          <h3 className="text-fg-2 font-semibold text-sm mb-3">📊 Contexto activo</h3>
          <div className="space-y-2 text-xs text-subtle">
            {[
              ['SKUs indexados', '170'],
              ['Cotizaciones históricas', '6.240'],
              ['Pedidos de taller', '3.810'],
              ['Período disponible', 'Ene 2024 – hoy'],
              ['Última actualización', 'Hoy 06:00 AM'],
            ].map(([k, v], i) => (
              <div key={i} className="flex justify-between">
                <span>{k}</span>
                <span className={i === 4 ? 'text-ok' : 'text-fg-2'}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-line rounded-xl p-4">
          <h3 className="text-fg-2 font-semibold text-sm mb-3">🔒 Privacidad</h3>
          <div className="space-y-2 text-xs text-subtle">
            {[
              'Procesado en infraestructura privada',
              'Datos no enviados a terceros',
              'Fuentes: Shopify y ERP del taller',
              'Cada respuesta incluye fuente y fecha',
              'Propiedad intelectual: Galería Murano',
            ].map((t, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-ok flex-shrink-0">✓</span><span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
