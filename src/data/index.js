// ============================================================
// Galería Murano — Inteligencia Comercial
// Datos simulados con fines de demostración.
// Catálogo, precios, canales y ubicación basados en información
// pública real de galeriamurano.com (Envigado, Antioquia).
// ============================================================

// Paleta de marca — extraída del sitio real de Galería Murano
export const BRAND = {
  teal:      '#639d9e', // --color-btn-primary
  tealDark:  '#4f7e7f', // --color-btn-primary-darker
  tealLight: '#8fbfc0',
  navy:      '#3d5a8f', // #162950 aclarado para legibilidad sobre fondo oscuro
  madera:    '#c08552', // tono roble/cedro — materiales de fabricación
  salvia:    '#a3b18a',
  rojo:      '#ef4444',
  ambar:     '#eab308',
  verde:     '#22c55e',
  logo:      'https://galeriamurano.com/cdn/shop/files/logo_galeria_murano_color_300x300.png?v=1618078506',
}

export const PERIODO = '1–14 jul 2026'

// ---------- Ventas mensuales ($ M COP) ----------
export const VENTAS_MENSUALES = {
  labels: ["Ene '26", "Feb '26", "Mar '26", "Abr '26", "May '26", "Jun '26", "Jul '26*"],
  data:   [312, 289, 341, 328, 368, 392, 186],
  // Comparativo año anterior
  prev:   [268, 251, 296, 302, 314, 336, 162],
}

// ---------- Zonas de entrega ----------
// Murano opera un showroom (Envigado) y despacha a zonas.
// El territorio se mide por zona de entrega, no por sede.
// Período: 1–14 jul 2026. Suma = 186.0 M COP / 87 pedidos → ticket $2.14M.
// Crecimiento comparado contra el mismo período de junio (1–14 jun).
export const ZONAS = [
  { id:'poblado',     zona:'El Poblado',            ciudad:'Medellín',     ventas:46.8, pedidos:21, crec:'+8.2%',  pos:true,  tag:'Principal' },
  { id:'llanogrande', zona:'Llanogrande / Rionegro', ciudad:'Oriente',      ventas:39.9, pedidos:10, crec:'+22.6%', pos:true,  tag:'🔥 Mayor crecimiento' },
  { id:'envigado',    zona:'Envigado / Sabaneta',    ciudad:'Área metro',   ventas:36.2, pedidos:19, crec:'+6.4%',  pos:true,  tag:'Showroom' },
  { id:'laureles',    zona:'Laureles / Belén',       ciudad:'Medellín',     ventas:24.8, pedidos:14, crec:'+4.1%',  pos:true,  tag:'' },
  { id:'bogota',      zona:'Bogotá (envíos)',        ciudad:'Cundinamarca', ventas:23.1, pedidos:12, crec:'+14.8%', pos:true,  tag:'Envíos' },
  { id:'otras',       zona:'Otras ciudades',         ciudad:'Nacional',     ventas:15.2, pedidos:11, crec:'-11.3%', pos:false, tag:'⚠ Alerta' },
]

// ---------- Canales de venta ----------
export const CANALES = {
  labels: ['Showroom Envigado', 'Arquitectos y Diseñadores', 'WhatsApp', 'Web (Shopify)', 'Instagram'],
  values: [44, 24, 18, 9, 5],
  colors: [BRAND.teal, BRAND.navy, BRAND.verde, BRAND.madera, BRAND.salvia],
}

export const CANAL_TREND = {
  labels: ['Mar', 'Abr', 'May', 'Jun', 'Jul*'],
  datasets: [
    { label: 'Showroom Envigado',        data: [156, 148, 164, 172, 82], color: BRAND.teal },
    { label: 'Arquitectos y Diseñadores', data: [72, 76, 84, 94, 45],     color: BRAND.navy },
    { label: 'WhatsApp',                  data: [58, 62, 68, 71, 34],     color: BRAND.verde },
    { label: 'Web (Shopify)',             data: [34, 28, 33, 35, 17],     color: BRAND.madera },
    { label: 'Instagram',                 data: [21, 14, 19, 20, 8],      color: BRAND.salvia },
  ],
}

// Ticket promedio por canal — en muebles el canal define el ticket.
// Consistente con CANAL_TREND (jul*): 45/4.18 + 82/2.59 + 34/1.64 + 17/0.98 + 8/1.20 ≈ 87 pedidos.
export const TICKET_CANAL = [
  { canal:'Arquitectos y Diseñadores', ticket:'$4.180.000', delta:'+9.4%', pos:true,  nota:'Proyectos completos' },
  { canal:'Showroom Envigado',         ticket:'$2.590.000', delta:'+3.2%', pos:true,  nota:'Venta asistida' },
  { canal:'WhatsApp',                  ticket:'$1.640.000', delta:'-2.4%', pos:false, nota:'Piezas sueltas' },
  { canal:'Instagram',                 ticket:'$1.200.000', delta:'+1.1%', pos:true,  nota:'Decorativos de impulso' },
  { canal:'Web (Shopify)',             ticket:'$980.000',   delta:'-5.8%', pos:false, nota:'Decorativos y nocheros' },
]

// ---------- Pipeline comercial ----------
// En mobiliario a pedido el ciclo es largo: el pipeline es el KPI central.
// Ventana: últimos 30 días (el ciclo de cierre promedio es de 21 días,
// por eso el embudo se mide en ventana móvil y no en mes calendario).
// Cierre: 186 / 576 = 32.3%.
export const EMBUDO = [
  { etapa:'Contactos / leads',   n:1480, pct:100.0, color:BRAND.tealLight },
  { etapa:'Visita a showroom',   n:740,  pct:50.0,  color:BRAND.teal },
  { etapa:'Cotización emitida',  n:576,  pct:38.9,  color:BRAND.tealDark },
  { etapa:'En seguimiento',      n:257,  pct:17.4,  color:BRAND.navy },
  { etapa:'Anticipo / cierre',   n:186,  pct:12.6,  color:BRAND.verde },
]

export const COTIZACIONES = [
  { id:'COT-4821', cliente:'Est. Arq. Vélez',     valor:'$18.400.000', etapa:'Anticipo',     dias:3,  canal:'Arquitectos', prob:95 },
  { id:'COT-4809', cliente:'Familia Restrepo',    valor:'$9.200.000',  etapa:'Seguimiento',  dias:11, canal:'Showroom',    prob:60 },
  { id:'COT-4795', cliente:'Hotel Llanogrande',   valor:'$32.600.000', etapa:'Negociación',  dias:18, canal:'Arquitectos', prob:45 },
  { id:'COT-4788', cliente:'Diseños Interiores M', valor:'$14.800.000', etapa:'Seguimiento', dias:24, canal:'Arquitectos', prob:40 },
  { id:'COT-4772', cliente:'Familia Gómez',       valor:'$6.100.000',  etapa:'Enviada',      dias:31, canal:'WhatsApp',    prob:20 },
  { id:'COT-4751', cliente:'Ana M. Cardona',      valor:'$4.300.000',  etapa:'Enviada',      dias:38, canal:'Showroom',    prob:15 },
]

export const PIPELINE_SEMANAL = {
  labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Sem 7', 'Sem 8'],
  cotizadas: [124, 138, 116, 142, 130, 148, 134, 141], // ≈ 134/sem → 576 en 30 días
  cerradas:  [39, 45, 36, 48, 41, 52, 43, 47],         // ≈ 44/sem  → 186 en 30 días
}

// ---------- Catálogo ----------
// Productos y precios reales publicados en galeriamurano.com
// Unidades: últimos 30 días. Estas 6 piezas facturan ~$190M de los
// $392M del último mes cerrado — 48% del total con 6 de 170 SKUs.
export const PRODUCTOS = [
  { nombre:'Silla de comedor Ana', precio:713000,  unidades:72, margen:48, cat:'Comedores',      stock:'ok' },
  { nombre:'Nochero Loren',        precio:650000,  unidades:48, margen:61, cat:'Habitaciones',   stock:'ok' },
  { nombre:'Cama Alemana',         precio:2160000, unidades:21, margen:54, cat:'Habitaciones',   stock:'bajo' },
  { nombre:'Mesa de centro Sofía', precio:1094400, unidades:19, margen:57, cat:'Salas',          stock:'ok' },
  { nombre:'Escritorio Gira',      precio:2206000, unidades:11, margen:52, cat:'Trabajo en casa',stock:'agotado' },
  { nombre:'Consola Deco',         precio:1880100, unidades:9,  margen:63, cat:'Salas',          stock:'ok' },
]

export const CATEGORIAS = {
  labels: ['Habitaciones', 'Salas', 'Comedores', 'Trabajo en casa', 'Decorativos', 'Sillas de barra'],
  values: [34, 26, 21, 9, 6, 4],
  colors: [BRAND.teal, BRAND.navy, BRAND.madera, BRAND.salvia, BRAND.tealLight, BRAND.ambar],
}

export const CATALOGO_STATS = {
  total: 170,
  agotados: 38,
  bajoStock: 24,
  sinRotacion: 31, // SKUs sin una sola venta en 90 días
}

// ---------- Oportunidades de venta cruzada ----------
// En mobiliario la métrica clave es el attach rate: piezas y servicios
// que acompañan a la pieza principal.
export const CROSS_SELL = [
  { prod:'Nocheros + Cama',        opp:'71% de quienes compran cama no llevan nochero — attach rate actual 29%',   impacto:'↑ $11M/mes potencial', lvl:'alta'  },
  { prod:'Tapicería y pintura',    opp:'Servicio ofrecido en solo 18% de las ventas de sala registradas',           impacto:'↑ $16M potencial', lvl:'alta'  },
  { prod:'Comedor completo',       opp:'44% compra mesa sin sillas — el juego completo eleva el ticket 2.4×',       impacto:'↑ $13M potencial', lvl:'alta'  },
  { prod:'Asesoría de diseño',     opp:'Clientes con asesoría cierran 2.1× más rápido y con ticket 61% mayor',      impacto:'↑ $9M potencial',  lvl:'media' },
  { prod:'Colección Atelier',      opp:'Solo 12% de visitantes del showroom conoce la línea premium',               impacto:'↑ $7M potencial',  lvl:'media' },
]

// ---------- Producción y entregas ----------
// Fabricación a pedido: el taller es la restricción real del negocio.
export const ESTADOS_PRODUCCION = [
  { estado:'En corte y armado',   n:52, rango:'días 0–10',  color:BRAND.tealLight },
  { estado:'Pintura y tapicería', n:41, rango:'días 10–18', color:BRAND.teal },
  { estado:'Control de calidad',  n:23, rango:'días 18–24', color:BRAND.navy },
  { estado:'Listo para entrega',  n:19, rango:'días 24–28', color:BRAND.verde },
  { estado:'Retrasado',           n:13, rango:'+35 días',   color:BRAND.rojo },
]

export const LEAD_TIME = {
  labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul*'],
  prometido: [25, 25, 25, 25, 25, 25, 25],
  real:      [26, 28, 27, 29, 31, 33, 34],
}

export const CUMPLIMIENTO = {
  labels: ['A tiempo', 'Retraso 1–7 días', 'Retraso +7 días'],
  values: [82, 12, 6],
  colors: [BRAND.verde, BRAND.ambar, BRAND.rojo],
}

export const MATERIALES = [
  { material:'Roble',        uso:'42%', estado:'ok',      nota:'Secado y tratado · stock 6 semanas' },
  { material:'Cedro',        uso:'28%', estado:'bajo',    nota:'Stock 2.5 semanas — reordenar' },
  { material:'Postformado',  uso:'19%', estado:'ok',      nota:'Stock 8 semanas' },
  { material:'Enchapes',     uso:'11%', estado:'critico', nota:'Stock 1 semana — riesgo de paro' },
]

// ---------- Alertas ----------
export const ALERTAS = [
  { lvl:'critical', titulo:'13 pedidos retrasados',        desc:'13 pedidos superan los 35 días vs 25 prometidos. Valor comprometido: $38M COP. Cuello de botella en pintura y tapicería.' },
  { lvl:'critical', titulo:'Enchapes en nivel crítico',     desc:'Stock de enchapes para 1 semana de producción. Sin reorden inmediato se frena la línea de salas y comedores.' },
  { lvl:'warning',  titulo:'38 de 170 SKUs agotados',       desc:'22% del catálogo web sin disponibilidad — incluye Escritorio Gira. La web pierde conversión por agotados.' },
  { lvl:'warning',  titulo:'Lead time en aumento sostenido', desc:'El tiempo real de entrega subió de 26 a 34 días en 7 meses. La promesa comercial sigue en 25 días.' },
  { lvl:'warning',  titulo:'Cotizaciones sin seguimiento',   desc:'$47.4M COP en cotizaciones llevan entre 15 y 30 días sin contacto. Cada semana adicional resta ~8 puntos de probabilidad de cierre.' },
]

// ---------- Agente IA ----------
export const AI_QA = {
  '¿Cuál es la zona con mayor crecimiento este mes?':
    `La zona de **Llanogrande / Rionegro** registra el mayor crecimiento en julio 2026 con **+22.6%** frente al mismo período de junio.\n\nEn valor: $32.5M COP → $39.9M COP.\n\nLo relevante no es solo el crecimiento, sino el **ticket**: 10 pedidos generan $39.9M, es decir **$3.99M por pedido** — **87% por encima** del promedio general ($2.14M).\n\nRanking completo:\n• Llanogrande / Rionegro: +22.6%\n• Bogotá (envíos): +14.8%\n• El Poblado: +8.2%\n• Envigado / Sabaneta: +6.4%\n• Laureles / Belén: +4.1%\n• ⚠ Otras ciudades: -11.3%\n\n💡 El oriente antioqueño compra menos veces pero mucho más grande — casas campestres y proyectos completos. Con 10 pedidos aporta más que Laureles y Bogotá juntos (26 pedidos). Es el segmento con mejor retorno por hora de asesoría.\n\n_Período: 1–14 jul 2026 vs 1–14 jun 2026 · Fuente: Shopify + ERP Murano_`,

  '¿Por qué se están retrasando las entregas?':
    `**13 pedidos** superan los 35 días contra los **25 días prometidos**. Valor comprometido: **$38M COP**.\n\nEl cuello de botella está identificado:\n\n| Etapa | Pedidos | Rango |\n|---|---|---|\n| Corte y armado | 52 | días 0–10 |\n| **Pintura y tapicería** | **41** | **días 10–18** |\n| Control de calidad | 23 | días 18–24 |\n| Listo para entrega | 19 | días 24–28 |\n\n**Pintura y tapicería** concentra 41 pedidos en una ventana de 8 días — es la etapa con menor capacidad instalada del taller.\n\nAdemás, el stock de **enchapes alcanza para 1 semana**, lo que agravaría el represamiento.\n\n💡 El lead time real subió de 26 a 34 días en 7 meses mientras la promesa comercial sigue en 25. O se amplía capacidad en pintura, o se ajusta la promesa a 32 días para dejar de incumplir.\n\n_Fuente: Shopify + ERP Murano · Actualizado: hoy 06:00 AM_`,

  '¿Cuánto dinero hay en cotizaciones sin cerrar?':
    `Hay **$85.4M COP** en cotizaciones activas sin cierre.\n\nDesglose por antigüedad:\n• 0–15 días: **$27.6M** — probabilidad alta (60–95%)\n• 15–30 días: **$47.4M** — en riesgo, requiere contacto\n• +30 días: **$10.4M** — probabilidad bajo 20%\n\nLas de mayor valor en riesgo:\n• COT-4795 — Hotel Llanogrande — **$32.6M** — 18 días — 45%\n• COT-4788 — Diseños Interiores M — **$14.8M** — 24 días — 40%\n• COT-4809 — Familia Restrepo — **$9.2M** — 11 días — 60%\n\n💡 La cotización de Hotel Llanogrande sola vale más que las ventas de julio en Otras ciudades. Con 18 días sin contacto, cada semana adicional le resta ~8 puntos de probabilidad.\n\n_Fuente: Shopify + ERP Murano · Actualizado: hoy 06:00 AM_`,

  '¿Qué producto tiene mejor margen pero baja rotación?':
    `**Consola Deco** es la mayor oportunidad del catálogo:\n\n• Margen bruto: **63%** — el más alto de las piezas activas\n• Precio: **$1.880.100**\n• Solo **9 unidades** en los últimos 30 días — la rotación más baja del top 6\n• Categoría Salas, que ya pesa 26% de las ventas\n\nComparada con Silla de comedor Ana: 72 unidades pero solo 48% de margen.\n\nEn contribución real: Consola Deco aporta **$10.7M** de margen con 9 piezas; Silla Ana aporta **$24.6M** con 72 piezas. Es decir, la consola genera **$1.18M de margen por unidad** contra **$342.000** de la silla — **3.5× más margen por pieza vendida**.\n\n💡 **Oportunidad:** la consola no compite por volumen, compite por exhibición. Ubicarla en el recorrido principal del showroom y ofrecerla como complemento en toda venta de sala. Con 8 unidades más al mes: **+$9.5M COP de margen**, sin sumar carga a la etapa crítica del taller.\n\n_Fuente: Shopify + ERP Murano · Actualizado: hoy 06:00 AM_`,

  '¿Cuál es el attach rate de nocheros?':
    `El attach rate de nocheros sobre camas es de **29%** — solo 3 de cada 10 clientes que compran una cama se llevan nochero.\n\nContexto (últimos 30 días, todos los modelos):\n• Camas vendidas: **55**\n• Ventas de cama que incluyeron nochero: **16** → 29%\n• Nocheros vendidos sueltos o en otra visita: **72**\n\nEs la mayor fuga de ticket del negocio. El nochero es la compra natural junto a la cama, tiene **61% de margen** (Nochero Loren, $650.000) y **no pasa por pintura y tapicería**, la etapa que hoy tiene represados 41 pedidos.\n\nSi el attach rate sube de 29% a 60% — estándar de la industria en venta asistida:\n• +17 camas con nochero → **+$11.1M COP/mes** en ventas\n• Margen adicional: **+$6.8M COP/mes**\n• Anualizado: **~$81M COP**\n\n💡 Es la acción de mayor retorno y menor esfuerzo del tablero: no requiere inversión ni capacidad de taller adicional, solo guion de venta en showroom.\n\n_Fuente: Shopify + ERP Murano · Actualizado: hoy 06:00 AM_`,

  '¿Cómo va la web frente al showroom?':
    `**Web (Shopify) vs Showroom Envigado — julio 2026:**\n\n| Métrica | Web | Showroom |\n|---|---|---|\n| Participación | 9% | 44% |\n| Ticket promedio | $980.000 | $2.590.000 |\n| Tendencia ticket | ▼ -5.8% | ▲ +3.2% |\n\nEl showroom vende con un ticket **2.6× mayor**. La web concentra decorativos y nocheros — piezas sueltas de bajo valor.\n\n⚠ **El problema principal de la web no es el tráfico, es el catálogo:** **38 de 170 SKUs están agotados** (22%), incluido el Escritorio Gira ($2.206.000), una de las piezas de mayor valor de Trabajo en casa.\n\n💡 La web no compite con el showroom, lo alimenta: es la vitrina donde el cliente decide antes de visitar. Cada SKU agotado es una visita que no se convierte en cita. Sanear disponibilidad y usar la web para **agendar visita** — no solo para vender — es más rentable que forzar la venta online de piezas grandes.\n\n_Fuente: Shopify + ERP Murano · Actualizado: hoy 06:00 AM_`,

  '¿Cuáles son las alertas más urgentes?':
    `**Alertas activas — semana 8–14 julio 2026:**\n\n🔴 **CRÍTICO — 13 pedidos retrasados**\nSuperan 35 días vs 25 prometidos. $38M COP comprometidos. Cuello de botella en pintura y tapicería (41 pedidos represados).\n\n🔴 **CRÍTICO — Enchapes en nivel crítico**\nStock para 1 semana de producción. Sin reorden inmediato se frena la línea de salas y comedores.\n\n🟡 **ALERTA — 38 de 170 SKUs agotados**\n22% del catálogo web sin disponibilidad. Pérdida directa de conversión.\n\n🟡 **ALERTA — Lead time en aumento**\nDe 26 a 34 días en 7 meses. La promesa comercial sigue en 25 días.\n\n🟡 **ALERTA — $47.4M en cotizaciones sin seguimiento**\nEntre 15 y 30 días sin contacto. Cada semana adicional resta ~8 puntos de probabilidad de cierre.\n\n💡 Las dos primeras comparten raíz: **la restricción del negocio hoy es el taller, no la demanda.** Las ventas crecen 14.8% pero la capacidad de entrega no.\n\n_Fuente: Shopify + ERP Murano · Actualizado: hoy 06:00 AM_`,
}
