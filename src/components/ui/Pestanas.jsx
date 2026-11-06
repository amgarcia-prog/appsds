// Pestañas de sección dentro de una página.
// Celular: selector desplegable de ancho completo, para que todas las opciones queden a mano.
// Desde sm: barra de pestañas que pasa a varias líneas si no caben.
// opciones: [{ key, label, badge?, badgeClase? }]
// variante: 'pastilla' (fondo gris) o 'subrayado' (línea inferior)
export default function Pestanas({ opciones, activa, onCambiar, variante = 'pastilla', className = 'mb-4' }) {
  const subrayado = variante === 'subrayado'

  return (
    <div className={className}>
      <div className="sm:hidden relative">
        <select value={activa} onChange={e => onCambiar(e.target.value)} aria-label="Sección"
          className="w-full appearance-none bg-white border border-gray-300 rounded-lg pl-3 pr-10 py-2.5 font-medium text-blue-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          {opciones.map(o => (
            <option key={o.key} value={o.key}>{o.label}{o.badge > 0 ? ` (${o.badge})` : ''}</option>
          ))}
        </select>
        <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-800" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
        </svg>
      </div>

      <div role="tablist" className={`hidden sm:flex flex-wrap gap-1 ${subrayado ? 'border-b border-gray-200' : 'bg-gray-200 rounded-lg p-1 w-fit max-w-full'}`}>
        {opciones.map(o => {
          const activo = activa === o.key
          const estilo = subrayado
            ? `px-4 py-2 -mb-px border-b-2 ${activo ? 'border-blue-600 text-blue-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`
            : `px-3 py-2 rounded-md ${activo ? 'bg-white text-blue-800 shadow' : 'text-gray-600 hover:text-gray-800'}`
          return (
            <button key={o.key} role="tab" aria-selected={activo} onClick={() => onCambiar(o.key)}
              className={`whitespace-nowrap ${subrayado ? 'text-sm' : 'text-xs'} font-medium transition-colors ${estilo}`}>
              {o.label}
              {o.badge > 0 && <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${o.badgeClase || 'bg-orange-400 text-white'}`}>{o.badge}</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
