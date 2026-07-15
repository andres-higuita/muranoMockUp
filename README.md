# Galería Murano — Inteligencia Comercial (mockup)

Tablero de inteligencia comercial para **Galería Murano** (galeriamurano.com), fabricante y comercializador de mobiliario en Envigado, Antioquia.

> **Datos simulados con fines de demostración.** El catálogo, los precios, los canales, los materiales y la ubicación provienen de información pública real del sitio. Las cifras de ventas, pipeline y producción son ilustrativas y coherentes entre sí, pero no son datos reales de la empresa.

## Arranque

```bash
npm install
npm run dev
```

## Stack

React 19 · Vite · Tailwind CSS 4 · Chart.js (react-chartjs-2)

Toda la data vive en `src/data/index.js`. No hay backend: las páginas son componentes puros que leen de ese módulo, así que conectar fuentes reales significa reemplazar ese archivo por llamadas al ERP y a Shopify.

## Temas claro y oscuro

El botón del header alterna el tema. Sin elección previa el tablero sigue la preferencia del sistema; en cuanto el usuario elige, esa decisión se guarda en `localStorage` y manda sobre el sistema. Un script inline en `index.html` aplica el tema antes del primer paint para evitar el parpadeo blanco.

Los colores **no** se duplican con variantes `dark:`. Hay tokens semánticos en `src/index.css` (`bg-app`, `bg-surface`, `text-fg`, `text-muted`, `text-ok`, `text-danger`, `text-accent`…) que apuntan a variables CSS; `:root` y `.dark` solo cambian el valor de esas variables. Para añadir UI, usa los tokens en vez de `zinc-*` y funcionará en ambos temas sin trabajo extra.

Chart.js pinta a canvas y no hereda CSS, así que `ChartWrap` lee `--chart-tick`, `--chart-grid` y `--chart-legend` en JS y vuelve a renderizar cuando cambia el tema. Por eso las páginas no deben fijar colores de ejes ni leyendas: los inyecta `ChartWrap`.

Ambos temas pasan **WCAG AA** en todo el texto, verificado midiendo el contraste real en el navegador con composición de capas translúcidas. Dos detalles nacidos de esa auditoría:

- Los botones y burbujas usan `#4f7e7f` (el token `--color-btn-primary-darker` del sitio) en vez de `#639d9e`: el teal de marca con texto blanco queda en 3.07:1.
- En el embudo, el `%` va fuera de la barra — los rellenos van de teal pálido a verde y ningún color de texto contrasta sobre todos.

## Identidad de marca

Tomada del sitio real, no inventada:

| Token | Valor | Origen |
|---|---|---|
| Acento | `#639d9e` | `--color-btn-primary` |
| Acento oscuro | `#4f7e7f` | `--color-btn-primary-darker` |
| Secundario | `#162950` → `#3d5a8f` | aclarado para legibilidad sobre fondo oscuro |
| Tipografía | Montserrat | `--font-stack-header` |
| Logo | CDN de Shopify | `logo_galeria_murano_color.png` |

Se añadió `#c08552` (tono roble/cedro) para las series de gráficos, en referencia a los materiales de fabricación.

## Páginas

| Página | Qué responde |
|---|---|
| **Dashboard General** | Ventas vs año anterior, canales, zonas de entrega, alertas activas |
| **Pipeline Comercial** | Embudo de cotización a cierre, cotizaciones abiertas y en riesgo |
| **Ventas y Canales** | Desempeño por zona de entrega y ticket por canal |
| **Mix de Catálogo** | Rotación, margen, salud del catálogo (170 SKUs) y venta cruzada |
| **Producción y Entregas** | Etapas del taller, lead time vs promesa, materiales |
| **Agente IA** | Consulta conversacional en lenguaje natural sobre los datos |

## Por qué no es una copia del tablero de Pigasus

Este mockup parte de la arquitectura del tablero de Pigasus, pero el modelo de negocio es opuesto y las métricas se rediseñaron en consecuencia:

| | Pigasus (restaurante) | Murano (mobiliario) |
|---|---|---|
| Ticket | ~$43.000 | ~$2.140.000 |
| Frecuencia | Recompra cada 8 días | Recompra en años |
| Restricción | Comisiones de plataformas | Capacidad del taller |
| Métrica de cliente | Ciclo de recompra | Pipeline y tasa de cierre |
| Palanca de ingreso | Frecuencia | Attach rate y ticket |

Por eso *Pulso del Cliente* se convirtió en **Pipeline Comercial** (en ticket alto lo que anticipa la venta es la cotización, no la recompra) y *Facturación por Canal* en **Producción y Entregas** (sin domicilios no hay comisiones; el cuello de botella real es el taller).

## Coherencia de las cifras

Los datos están cruzados entre páginas y validados aritméticamente:

- Las zonas de entrega suman $186M y 87 pedidos → ticket $2.14M, igual a los KPI.
- Los pedidos implícitos por ticket de canal reconstruyen los mismos 87 pedidos.
- Las cotizaciones abiertas suman $85.4M y sus tramos de antigüedad cuadran con los buckets.
- El top 6 de productos factura $190M, el 48% del último mes cerrado ($392M).

**Períodos** — conviven tres ventanas, cada una rotulada en su tarjeta:

- **1–14 jul 2026 (parcial):** ventas, zonas y ticket por canal. El crecimiento compara contra el mismo tramo de junio, no contra el mes completo.
- **Últimos 30 días:** embudo y rotación de catálogo, porque el ciclo de cierre promedio (21 días) no cabe en un mes calendario.
- **Mes cerrado (junio, $392M):** referencia para participaciones del catálogo.

Al ajustar cifras, conviene mantener estas relaciones o el tablero pierde credibilidad frente al cliente.
