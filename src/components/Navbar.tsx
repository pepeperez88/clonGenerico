import React, { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { site } from '../content/site'
import { useTopBackground } from '../context/TopBackgroundContext'
import { sitePath } from '../utils/sitePath'

type DropdownItem = {
  label: string
  href: string
}

type DropdownGroup = {
  title: string
  items: DropdownItem[]
}

const dropdowns: Record<string, DropdownGroup[]> = {
  Servicios: [{
    title: 'Servicios',
    items: [
      { label: 'Cirugía cardíaca', href: '/servicios' },
      { label: 'Cirugía torácica', href: '/servicios/cirugia-toracica' },
      { label: 'Cirugía vascular', href: '/servicios' },
    ],
  }],
  Nosotros: [{
    title: 'Nosotros',
    items: [
      { label: 'Equipo Médico', href: '/nosotros/equipo-medico' },
      { label: 'Testimonios', href: '/nosotros/testimonios' },
    ],
  }],
  Pacientes: [{
    title: 'Pacientes',
    items: [
      { label: 'Para el paciente', href: '/para-el-paciente' },
      { label: 'Equipo Médico', href: '/nosotros/equipo-medico' },
      { label: 'Calcula tu IMC', href: '/imc' },
    ],
  }],
  'Educación y Recursos': [
    {
      title: 'Recursos',
      items: [
        { label: 'Eventos', href: '/eventos' },
        { label: 'Cursos', href: '/educacion-recursos/cursos' },
        { label: 'Artículos Descargables', href: '#resources' },
        { label: 'Simposios', href: '/eventos' },
      ],
    },
    {
      title: 'Educación',
      items: [
        { label: 'ECMO', href: '/ecmo' },
      ],
    },
  ],
}

export default function Navbar() {
  const { show } = useTopBackground()
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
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
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setMobileMenuOpen(false)
      }
    }}>
      <div className="mx-auto grid w-full grid-cols-[auto_1fr_auto] items-center px-5 py-3 md:px-8 lg:px-12">
        <NavLink to="/" className="font-semibold text-lg justify-self-start">
          <img src={show ? sitePath('/assets/svg/header_logo_white.svg') : sitePath('/assets/svg/heade_logo.svg')} alt={site.brand} className="h-9 md:h-10" />
        </NavLink>

        <nav className="hidden items-stretch justify-self-center gap-5 text-[13px] md:flex lg:gap-7 lg:text-sm" aria-label="Navegación principal">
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
                    {children.map((group, groupIndex) => (
                      <div key={group.title} className={groupIndex > 0 ? 'mt-3' : ''}>
                        <p
                          className={`px-3 pb-1 text-[16px] font-semibold leading-[150%] text-[#233B77] transition-all duration-300 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
                          style={{ transitionDelay: isOpen ? `${40 + groupIndex * 35}ms` : '0ms' }}
                        >
                          {group.title}
                        </p>
                        {group.items.map((child, itemIndex) => {
                          const animationIndex = children.slice(0, groupIndex).reduce((total, current) => total + current.items.length, 0) + itemIndex

                          return (
                            <a
                              key={child.label}
                              href={sitePath(child.href.startsWith('#') ? `/${child.href}` : child.href)}
                              role="menuitem"
                              tabIndex={isOpen ? 0 : -1}
                              onClick={() => setOpenMenu(null)}
                              className={`group flex h-[27px] items-center justify-between rounded-lg px-3 text-[16px] font-normal leading-[150%] text-[#16324f] outline-none transition-all duration-300 hover:bg-[#edf4ff] focus:bg-[#edf4ff] ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
                              style={{ transitionDelay: isOpen ? `${75 + animationIndex * 35}ms` : '0ms' }}
                            >
                              {child.label}
                              <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 translate-x-[-4px] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus:translate-x-0 group-focus:opacity-100">
                                <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </a>
                          )
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </nav>

        <a
          href={sitePath('/contactanos')}
          className={`hidden items-center gap-2 justify-self-end rounded-full border px-4 py-2 text-xs transition-all duration-200 hover:-translate-y-0.5 md:inline-flex lg:px-5 lg:text-sm ${show ? 'border-white/30 bg-white/10 text-white hover:bg-white/20' : 'border-[#233B77]/20 bg-[#233B77] text-white hover:bg-[#162b60]'}`}
        >
          Contacto
        </a>

        <div className="flex items-center justify-self-end gap-2 md:hidden">
          <a href={sitePath('/contactanos')} className="inline-flex h-10 items-center rounded-md bg-[#173b74] px-4 text-sm font-medium text-white">
            Contacto
          </a>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#0f172b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173b74]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {mobileMenuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-navigation" className={`absolute inset-x-0 top-full border-t border-[#e7eaf0] bg-white shadow-[0_16px_32px_rgba(15,23,43,0.12)] md:hidden ${mobileMenuOpen ? 'block' : 'hidden'}`}>
        <nav aria-label="Navegación móvil" className="grid gap-5 px-5 py-6">
          {site.nav.map((item) => {
            const children = dropdowns[item.label]
            return (
              <div key={item.label}>
                <p className="text-sm font-semibold text-[#173b74]">{item.label}</p>
                <div className="mt-2 grid gap-2">
                  {children ? children.flatMap((group) => group.items).map((child) => (
                    <a
                      key={`${item.label}-${child.label}`}
                      href={sitePath(child.href.startsWith('#') ? `/${child.href}` : child.href)}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm text-[#42526d]"
                    >
                      {child.label}
                    </a>
                  )) : (
                    <a href={item.href.startsWith('#') ? item.href : sitePath(item.href)} onClick={() => setMobileMenuOpen(false)} className="text-sm text-[#42526d]">{item.label}</a>
                  )}
                </div>
              </div>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
