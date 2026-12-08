import React, { useState } from 'react'
import { resources } from './Resources'
import cardiologyImage from '../assets/cardiology.png'
import heartIllustration from '../assets/corazao.png'
import { sitePath } from '../utils/sitePath'

const categories = [
  { id: 'courses', label: 'Cursos' },
  { id: 'articles', label: 'Artículos Descargables' },
  { id: 'symposia', label: 'Simposios' },
] as const

type Category = (typeof categories)[number]['id']

type ResourceCard = {
  image: string
  title: string
  description: string
  label: string
  href: string
}

const courses: ResourceCard[] = [
  {
    image: sitePath('/assets/svg/syllabus_ecmo.svg'),
    title: 'Programa de Soporte Vital Avanzado ECMO',
    description: 'Fortalece tus conocimientos en el manejo del soporte ECMO para la atención de pacientes críticos.',
    label: 'Curso especializado',
    href: sitePath('/ecmo'),
  },
]

const symposia: ResourceCard[] = [
  {
    image: sitePath('/assets/svg/analyzing_heart.svg'),
    title: 'Simposio de innovación médica',
    description: 'Conoce espacios de intercambio académico y actualización en atención cardiovascular.',
    label: 'Simposio',
    href: sitePath('/eventos'),
  },
]

const articles: ResourceCard[] = [
  ...resources.map((resource) => ({
    ...resource,
    label: 'Artículo',
    href: sitePath('/contactanos'),
  })),
  {
    image: cardiologyImage,
    title: 'Enfermedad coronaria: diagnóstico y tratamiento',
    description: 'Una guía para conocer los factores de riesgo, las opciones de diagnóstico y los tratamientos disponibles.',
    label: 'Artículo',
    href: sitePath('/contactanos'),
  },
  {
    image: heartIllustration,
    title: 'Presión arterial y salud cardiovascular',
    description: 'Aprende cómo controlar la presión arterial y reducir el riesgo de complicaciones cardiovasculares.',
    label: 'Artículo',
    href: sitePath('/contactanos'),
  },
  {
    image: heartIllustration,
    title: 'Preparación para una cirugía cardíaca',
    description: 'Recomendaciones para pacientes y familias antes de un procedimiento de cirugía cardiovascular.',
    label: 'Artículo',
    href: sitePath('/contactanos'),
  },
  {
    image: cardiologyImage,
    title: 'Cuidados después de una cirugía cardiovascular',
    description: 'Pautas generales para acompañar la recuperación y reconocer cuándo consultar al equipo médico.',
    label: 'Artículo',
    href: sitePath('/contactanos'),
  },
  {
    image: heartIllustration,
    title: 'Rehabilitación cardíaca: volver a las actividades',
    description: 'Conoce el papel de la actividad física supervisada y los hábitos saludables durante la recuperación.',
    label: 'Artículo',
    href: sitePath('/contactanos'),
  },
]

export default function EducationResourcesBrowser() {
  const [category, setCategory] = useState<Category>('articles')
  const [query, setQuery] = useState('')

  const cards: ResourceCard[] = category === 'articles'
    ? articles
    : category === 'courses'
      ? courses
      : symposia

  const normalizedQuery = query.trim().toLocaleLowerCase()
  const visibleCards = cards.filter(({ title, description }) =>
    `${title} ${description}`.toLocaleLowerCase().includes(normalizedQuery),
  )
  const heading = categories.find((item) => item.id === category)?.label ?? 'Artículos Descargables'

  return (
    <section className="mt-14 border-t border-[#e7eaf0] px-5 py-10 sm:px-8 sm:py-14 lg:mt-16 lg:px-12">
      <div className="mx-auto max-w-[1184px]">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <div
            role="group"
            aria-label="Filtrar por tipo de recurso"
            className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-[#f1f2f5] p-1 text-xs"
          >
            <span className="shrink-0 px-3 text-[#475467]">Filtrar por:</span>
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
                className={`shrink-0 rounded-full px-3 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3159af] ${category === item.id ? 'bg-white font-medium text-[#2865a8] shadow-sm' : 'text-[#17243b] hover:text-[#2865a8]'}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <label className="relative block w-full sm:max-w-[260px]">
            <span className="sr-only">Buscar en {heading}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar recursos"
              className="h-10 w-full rounded-full border border-[#d0d5dd] bg-white py-2 pl-4 pr-10 text-sm text-[#17243b] outline-none placeholder:text-[#667085] focus:border-[#3159af] focus:ring-2 focus:ring-[#3159af]/20"
            />
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]">
              <circle cx="8.75" cy="8.75" r="5.75" stroke="currentColor" strokeWidth="1.5" />
              <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </label>
        </div>

        <header className="mt-8 text-center">
          <h2 className="text-2xl font-semibold leading-tight text-[#111827] sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#344054] sm:text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </header>

        {visibleCards.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCards.map((card) => (
              <article
                key={card.title}
                className="group min-w-0 overflow-hidden rounded-md border border-[#e1e4e8] bg-white shadow-[0_4px_12px_rgba(15,23,43,0.08)]"
              >
                <div className="relative aspect-[1.65] overflow-hidden bg-[#eaf4ff]">
                  <img
                    src={card.image}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <span className="inline-flex rounded-full bg-[#0f172b] px-2 py-1 text-[10px] font-medium text-white">
                    {card.label}
                  </span>
                  <h3 className="mt-3 text-base font-medium leading-snug text-[#0f172b]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#0f172b]/75">
                    {card.description}
                  </p>
                  <a
                    href={card.href}
                    className="mt-4 inline-flex min-h-8 items-center gap-2 text-xs font-medium text-[#0f172b] transition-colors hover:text-[#2865a8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3159af]"
                  >
                    Leer más <span aria-hidden="true">›</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p role="status" className="mt-8 text-center text-sm text-[#475467]">
            No se encontraron recursos que coincidan con la búsqueda.
          </p>
        )}
      </div>
    </section>
  )
}
