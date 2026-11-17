import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { site } from '../content/site'
import { useTopBackground } from '../context/TopBackgroundContext'

type DropdownItem = {
  label: string
  href: string
}

const dropdowns: Record<string, DropdownItem[]> = {
  Servicios: [
    { label: 'Nosotros', href: '#features' },
    { label: 'Equipo Médico', href: '#schedule' },
    { label: 'Testimonios', href: '#testimonials' },
  ],
  'Equipo Médico': [
    { label: 'Conoce a nuestro equipo', href: '#speakers' },
    { label: 'Especialistas cardiovasculares', href: '#schedule' },
  ],
  'Para el paciente': [
    { label: 'Solicitar una cita', href: '#contact' },
    { label: 'Guía de la primera consulta', href: '#resources' },
    { label: 'Preparación para procedimientos', href: '#resources' },
    { label: 'Preguntas frecuentes', href: '#faq' },
  ],
  Recursos: [
    { label: 'Cursos', href: '#resources' },
    { label: 'Artículos descargables', href: '#resources' },
    { label: 'Simposios', href: '#upcoming-events' },
    { label: 'Educación', href: '#resources' },
    { label: 'ECMO', href: '#resources' },
  ],
}

export default function Navbar() {
  const { show } = useTopBackground()
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }, [])

  const showMenu = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpenMenu(label)
  }

  const hideMenu = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140)
  }

  const headerClass = show
    ? 'sticky top-0 bg-transparent backdrop-blur z-40'
    : 'sticky top-0 bg-white z-40'
  const navTextClass = show ? 'text-white/90 hover:text-white' : 'text-gray-700 hover:text-blue-600'

  return (
    <header className={headerClass} onKeyDown={(event) => {
      if (event.key === 'Escape') setOpenMenu(null)
    }}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <NavLink to="/" className="font-semibold text-lg">
          <img src={show ? '/assets/svg/header_logo_white.svg' : '/assets/svg/heade_logo.svg'} alt={site.brand} className="h-8" />
        </NavLink>

        <nav className="hidden md:flex items-stretch gap-5 text-sm" aria-label="Navegación principal">
          {site.nav.map((item) => {
            const children = dropdowns[item.label]
            const isOpen = openMenu === item.label

            if (!children) {
              return item.href.startsWith('#') ? (
                <a key={`${item.href}-${item.label}`} href={item.href} className={`${navTextClass} flex items-center py-3 transition-colors duration-200`}>{item.label}</a>
              ) : (
                <NavLink key={`${item.href}-${item.label}`} to={item.href} className={({isActive}) => `${isActive ? 'text-blue-600' : navTextClass} flex items-center py-3 transition-colors duration-200`}>{item.label}</NavLink>
              )
            }

            return (
              <div
                key={item.label}
                className="relative flex items-stretch"
                onMouseEnter={() => showMenu(item.label)}
                onMouseLeave={hideMenu}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null)
                }}
              >
                <button
                  type="button"
                  className={`${navTextClass} ${isOpen ? 'opacity-80' : ''} flex items-center gap-1 py-3 transition-all duration-200`}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  aria-controls={`menu-${item.label.replaceAll(' ', '-').toLowerCase()}`}
                  onClick={() => showMenu(item.label)}
                  onFocus={() => showMenu(item.label)}
                >
                  {item.label}
                  <svg aria-hidden="true" viewBox="0 0 16 16" className={`h-4 w-4 transition-transform duration-300 ease-out ${isOpen ? 'rotate-180' : ''}`}>
                    <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <div
                  id={`menu-${item.label.replaceAll(' ', '-').toLowerCase()}`}
                  role="menu"
                  aria-hidden={!isOpen}
                  className={`absolute left-0 top-full w-[228px] origin-top-left rounded-2xl border border-black/[0.04] bg-white p-3 shadow-[0_12px_32px_rgba(15,23,43,0.16)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? 'visible translate-y-1 scale-100 opacity-100' : 'invisible -translate-y-2 scale-95 opacity-0'}`}
                >
                  <div className="flex flex-col">
                    {children.map((child, index) => (
                      <a
                        key={child.label}
                        href={child.href}
                        role="menuitem"
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => setOpenMenu(null)}
                        className={`group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#16324f] outline-none transition-all duration-300 hover:bg-[#edf4ff] focus:bg-[#edf4ff] ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
                        style={{ transitionDelay: isOpen ? `${40 + index * 35}ms` : '0ms' }}
                      >
                        {child.label}
                        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 translate-x-[-4px] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus:translate-x-0 group-focus:opacity-100">
                          <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
