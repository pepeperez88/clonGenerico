import { useEffect, useRef, useState } from 'react'
import { sitePath } from '../../utils/sitePath'

const events = [
  {
    title: 'Jornada de actualización cardiovascular',
    description: 'Un encuentro para compartir avances y experiencias en cirugía cardiovascular.',
    category: 'Jornadas',
    image: sitePath('/assets/svg/blood_testing.svg'),
    month: 'Junio',
    year: '2025',
    modality: 'Online',
  },
  {
    title: 'Taller de evaluación cardíaca',
    description: 'Un espacio práctico para profundizar en el análisis y cuidado del corazón.',
    category: 'Cursos',
    image: sitePath('/assets/svg/heart_model_hands.svg'),
    month: 'Junio',
    year: '2025',
    modality: 'Presencial',
  },
  {
    title: 'Simposio de innovación médica',
    description: 'Conversaciones sobre nuevas perspectivas en diagnóstico y atención médica.',
    category: 'Simposios',
    image: sitePath('/assets/svg/analyzing_heart.svg'),
    month: 'Julio',
    year: '2025',
    modality: 'Online',
  },
  {
    title: 'Congreso de cirugía cardiovascular',
    description: 'Especialistas comparten conocimientos y experiencias de la práctica clínica.',
    category: 'Jornadas',
    image: sitePath('/assets/svg/blood_testing.svg'),
    month: 'Junio',
    year: '2025',
    modality: 'Online',
  },
  {
    title: 'Curso de fundamentos cardiovasculares',
    description: 'Una jornada de formación para revisar conceptos clave de salud cardiovascular.',
    category: 'Cursos',
    image: sitePath('/assets/svg/heart_model_hands.svg'),
    month: 'Julio',
    year: '2025',
    modality: 'Presencial',
  },
  {
    title: 'Encuentro de diagnóstico cardíaco',
    description: 'Un espacio de intercambio sobre evaluación y diagnóstico del corazón.',
    category: 'Simposios',
    image: sitePath('/assets/svg/analyzing_heart.svg'),
    month: 'Junio',
    year: '2025',
    modality: 'Online',
  },
]

const pastEvents = [
  {
    title: 'Encuentro de formación cardiovascular',
    description: 'Una jornada de aprendizaje e intercambio para profesionales de la salud.',
    image: sitePath('/assets/svg/heart_model_hands.svg'),
  },
  {
    title: 'Conversatorio sobre salud del corazón',
    description: 'Un espacio para conversar sobre avances y atención cardiovascular.',
    image: sitePath('/assets/svg/analyzing_heart.svg'),
  },
]

type FilterDropdownProps = {
  label: string
  value: string
  options: { label: string; value: string }[]
  onChange: (value: string) => void
}

function FilterDropdown({ label, value, options, onChange }: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [isOpen])

  return (
    <div
      ref={containerRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          setIsOpen(false)
          buttonRef.current?.focus()
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={`event-filter-${label}`}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex min-h-9 items-center gap-1 font-medium text-[#17243b] transition-colors hover:text-[#3C70B2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3C70B2]"
      >
        {label}
        <svg aria-hidden="true" viewBox="0 0 16 16" className={`h-3 w-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
          <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {isOpen && (
        <div
          id={`event-filter-${label}`}
          role="group"
          aria-label={`Opciones de ${label}`}
          className="absolute right-0 top-full z-30 mt-1 w-44 rounded-2xl border border-black/[0.04] bg-white p-2 shadow-[0_12px_32px_rgba(15,23,43,0.16)] sm:left-0 sm:right-auto"
        >
          <p className="px-3 pb-1 pt-2 text-sm font-semibold text-[#233B77]">{label}</p>
          {options.map((option) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={value === option.value}
              onClick={() => {
                onChange(option.value)
                setIsOpen(false)
                buttonRef.current?.focus()
              }}
              className="flex min-h-9 w-full items-center justify-between gap-2 rounded-lg px-3 text-left text-sm text-[#16324f] transition-colors hover:bg-[#edf4ff] focus-visible:bg-[#edf4ff] focus-visible:outline-none"
            >
              {option.label}
              {value === option.value && (
                <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-[#3C70B2]">
                  <path d="m3.5 8 3 3 6-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Events() {
  const [month, setMonth] = useState('')
  const [year, setYear] = useState('')
  const [modality, setModality] = useState('')
  const visibleEvents = events.filter((event) =>
    (!month || event.month === month) &&
    (!year || event.year === year) &&
    (!modality || event.modality === modality),
  )
  const selectedFilters = [
    { label: 'Mes', value: month, clear: () => setMonth('') },
    { label: 'Año', value: year, clear: () => setYear('') },
    { label: 'Modalidad', value: modality, clear: () => setModality('') },
  ].filter((filter) => filter.value)

  return (
    <div className="bg-white">
      <section id="upcoming-events" className="px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
        <div className="mx-auto max-w-[1184px]">
          <h1 className="sr-only">Eventos</h1>
          <article className="overflow-hidden rounded-xl bg-white shadow-[0_6px_20px_rgba(15,23,43,0.08)] md:grid md:grid-cols-2">
            <div className="relative aspect-[656/370] overflow-hidden rounded-xl bg-[#eef3f8]">
              <img
                src={sitePath('/assets/svg/blood_testing.svg')}
                alt="Equipo médico realizando una intervención"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-[#17243b] px-3 py-1 text-[11px] font-medium text-white">Presencial</span>
                <span className="rounded-full bg-[#3C70B2] px-3 py-1 text-[11px] font-medium text-white">Gratis</span>
              </div>
              <h2 className="mt-3 text-xl font-medium leading-snug text-[#080808] sm:text-2xl">
                Jornada de actualización cardiovascular
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#080808]">
                Un encuentro para compartir avances y experiencias en cirugía cardiovascular.
              </p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#3C70B2]">
                <span className="inline-flex items-center gap-2">
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                    <rect x="2.25" y="3.5" width="11.5" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M5 2.5v2M11 2.5v2M2.5 6.5h11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                  Fecha por confirmar
                </span>
                <span className="inline-flex items-center gap-2">
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                    <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M8 4.5V8l2.25 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Horario por confirmar
                </span>
              </div>
            </div>
          </article>

          <div className="mt-16 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mt-20">
            <h2 className="text-3xl font-medium leading-tight tracking-[-0.03em] text-[#080808] sm:text-4xl">
              Próximos eventos
            </h2>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#17243b]" aria-label="Filtrar eventos">
              <span>Filtrar por:</span>
              <FilterDropdown label="Mes" value={month} onChange={setMonth} options={[
                { label: 'Todos los meses', value: '' },
                { label: 'Junio', value: 'Junio' },
                { label: 'Julio', value: 'Julio' },
              ]} />
              <FilterDropdown label="Año" value={year} onChange={setYear} options={[
                { label: 'Todos los años', value: '' },
                { label: '2025', value: '2025' },
              ]} />
              <FilterDropdown label="Modalidad" value={modality} onChange={setModality} options={[
                { label: 'Todas las modalidades', value: '' },
                { label: 'Online', value: 'Online' },
                { label: 'Presencial', value: 'Presencial' },
              ]} />
              {selectedFilters.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 border-l border-[#aeb9ca] pl-3">
                  {selectedFilters.map((filter) => (
                    <button
                      key={filter.label}
                      type="button"
                      onClick={filter.clear}
                      aria-label={`Quitar filtro ${filter.label}: ${filter.value}`}
                      className="rounded-sm bg-[#edf0f5] px-2 py-1 text-[#253F7D] hover:bg-[#dfe6f0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3C70B2]"
                    >
                      {filter.value} <span aria-hidden="true">×</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-6">
            {visibleEvents.map((event) => (
              <article
                key={event.title}
                className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#e7eaf0] bg-white transition-shadow hover:shadow-[0_12px_32px_rgba(15,23,43,0.10)]"
              >
                <div className="relative aspect-video overflow-hidden bg-[#f2f6fb]">
                  <img
                    src={event.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[#edf3fb] px-3 py-1 text-xs font-medium text-[#254582]">{event.category}</span>
                    <span className="text-xs text-[#667085]">{event.month} {event.year} · {event.modality}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-[#17243b] sm:text-xl">{event.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-[#5b6575]">{event.description}</p>
                  <a
                    href={sitePath('/contactanos')}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#253F7D] transition-colors hover:text-[#3C70B2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C70B2]"
                  >
                    Consultar información
                    <span aria-hidden="true" className="text-lg leading-none">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
          {visibleEvents.length === 0 && (
            <p role="status" className="mt-8 text-sm text-[#5b6575]">No hay eventos que coincidan con los filtros seleccionados.</p>
          )}
          <p className="mt-6 text-xs text-[#667085]">Los datos de los eventos son de ejemplo.</p>
        </div>
      </section>

      <section id="eventos-anteriores" className="bg-[#f7f8fa] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-[1184px]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#3C70B2]">Memoria SCC</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#17243b] sm:text-3xl">Eventos anteriores</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#5b6575]">
              Revive algunos de nuestros espacios de formación e intercambio.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2 lg:gap-6">
            {pastEvents.map((event) => (
              <article key={event.title} className="overflow-hidden rounded-xl border border-[#e7eaf0] bg-white sm:flex">
                <div className="relative aspect-video overflow-hidden bg-[#eef3f8] sm:aspect-auto sm:min-h-[216px] sm:w-[42%] sm:shrink-0">
                  <img src={event.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3C70B2]">Evento realizado</span>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-[#17243b]">{event.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#5b6575]">{event.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
