import { useEffect, useRef, useState } from 'react'
import logo from '../../assets/logo-servidores.jpg'

// Encabezado común de los paneles.
// Escritorio y tablet: fila con logo, título y acciones, y debajo las pestañas.
// Celular: logo, título y la sección actual, con un botón de menú que despliega
// todas las pestañas y las acciones en un panel vertical.
// acciones: [{ label, icono?, onClick }]
const Insignia = ({ n }) => n > 0 && (
  <span className="ml-1.5 bg-orange-400 text-white text-xs leading-none px-1.5 py-0.5 rounded-full">{n}</span>
)

export default function EncabezadoPanel({ titulo, subtitulo, usuario, pestañas = [], activa, onCambiar, acciones = [] }) {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const navRef = useRef(null)
  const conPestañas = pestañas.length > 1
  const actual = pestañas.find(p => p.key === activa)
  const pendientes = pestañas.reduce((s, p) => s + (p.badge > 0 ? p.badge : 0), 0)

  // Mantener visible la pestaña activa cuando la barra tiene scroll
  useEffect(() => {
    navRef.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [activa])

  // Cerrar el menú con Escape y bloquear el scroll de la página mientras está abierto
  useEffect(() => {
    if (!menuAbierto) return
    const onKey = (e) => { if (e.key === 'Escape') setMenuAbierto(false) }
    document.addEventListener('keydown', onKey)
    const overflowPrevio = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflowPrevio
    }
  }, [menuAbierto])

  const elegir = (key) => { setMenuAbierto(false); onCambiar(key) }
  const ejecutar = (accion) => { setMenuAbierto(false); accion.onClick() }

  return (
    <header className="bg-blue-800 text-white shadow-md sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <img src={logo} alt="Logo" className="w-9 h-9 rounded-full object-cover shrink-0" />
          <div className="min-w-0">
            <h1 className="text-base font-bold leading-tight truncate">{titulo}</h1>
            {/* En celular se muestra la sección actual; en pantallas mayores, el subtítulo */}
            {conPestañas && actual && actual.label !== titulo && <p className="md:hidden text-xs text-blue-200 truncate">{actual.label}</p>}
            {subtitulo && <p className={`${conPestañas ? 'hidden md:block' : ''} text-xs text-blue-200 truncate`}>{subtitulo}</p>}
          </div>
        </div>

        {/* Acciones en tablet y escritorio */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          {usuario && <span className="text-xs text-blue-200 truncate max-w-48">{usuario}</span>}
          {acciones.map(a => (
            <button key={a.label} onClick={a.onClick} className="inline-flex items-center gap-1.5 text-xs text-blue-200 hover:text-white whitespace-nowrap">
              {a.icono && <span aria-hidden="true">{a.icono}</span>}{a.label}
            </button>
          ))}
        </div>

        {/* Botón de menú en celular */}
        <button onClick={() => setMenuAbierto(v => !v)} aria-expanded={menuAbierto} aria-controls="menu-panel"
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          className="md:hidden relative shrink-0 -mr-1 p-2 rounded-lg hover:bg-blue-700 active:bg-blue-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
          {menuAbierto ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" /></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" /></svg>
          )}
          {!menuAbierto && pendientes > 0 && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-orange-400 rounded-full ring-2 ring-blue-800" />}
        </button>
      </div>

      {/* Pestañas en tablet y escritorio */}
      {conPestañas && (
        <nav ref={navRef} className="hidden md:flex flex-wrap max-w-7xl mx-auto px-4 pb-2 gap-1">
          {pestañas.map(p => (
            <button key={p.key} onClick={() => onCambiar(p.key)} aria-current={activa === p.key ? 'page' : undefined}
              className={`whitespace-nowrap text-sm px-3 py-1.5 rounded-md transition-colors ${activa === p.key ? 'bg-white text-blue-800 font-medium shadow-sm' : 'text-blue-100 hover:text-white hover:bg-blue-700'}`}>
              {p.label}<Insignia n={p.badge} />
            </button>
          ))}
        </nav>
      )}

      {/* Menú desplegable en celular */}
      {menuAbierto && (
        <>
          <div className="md:hidden fixed inset-0 top-[60px] bg-black/40" onClick={() => setMenuAbierto(false)} aria-hidden="true" />
          <div id="menu-panel" className="md:hidden absolute left-0 right-0 top-full bg-blue-800 border-t border-blue-700 shadow-lg max-h-[calc(100dvh-60px)] overflow-y-auto">
            {usuario && (
              <p className="px-4 pt-3 pb-2 text-xs text-blue-200 truncate">{usuario}</p>
            )}
            {conPestañas && (
              <nav className="px-2 pb-2 flex flex-col">
                {pestañas.map(p => (
                  <button key={p.key} onClick={() => elegir(p.key)} aria-current={activa === p.key ? 'page' : undefined}
                    className={`flex items-center justify-between text-left text-sm px-3 py-3 rounded-lg transition-colors ${activa === p.key ? 'bg-white text-blue-800 font-semibold' : 'text-blue-50 hover:bg-blue-700 active:bg-blue-900'}`}>
                    <span>{p.label}</span><Insignia n={p.badge} />
                  </button>
                ))}
              </nav>
            )}
            {acciones.length > 0 && (
              <div className="border-t border-blue-700 px-2 py-2 flex flex-col">
                {acciones.map(a => (
                  <button key={a.label} onClick={() => ejecutar(a)}
                    className="flex items-center gap-3 text-left text-sm px-3 py-3 rounded-lg text-blue-100 hover:bg-blue-700 active:bg-blue-900">
                    {a.icono && <span aria-hidden="true" className="w-5 text-center">{a.icono}</span>}{a.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </header>
  )
}
