import React, { useState } from 'react'
import { site } from '../content/site'

export default function Speakers() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sp = site.speakers
  if (!sp || sp.items.length === 0) return null

  const visibleCount = Math.min(3, sp.items.length)
  const visibleItems = Array.from({ length: visibleCount }, (_, offset) => {
    const index = (activeIndex + offset) % sp.items.length
    return { speaker: sp.items[index], index }
  })

  const move = (direction: -1 | 1) => {
    setActiveIndex((current) => (current + direction + sp.items.length) % sp.items.length)
  }

  return (
    <section id="speakers" className="w-full bg-white px-4 py-16 text-[#0F172B] md:px-16 md:py-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="text-center">
          <h2 className="mx-auto w-fit bg-gradient-to-r from-[#0F172B] to-[#2676C9] bg-clip-text text-4xl font-semibold tracking-tight text-transparent md:text-[40px]">
            {sp.heading}
          </h2>
          {sp.subheading && (
            <p className="mx-auto mt-4 max-w-[650px] text-sm leading-relaxed text-[#0F172B]">
              {sp.subheading}
            </p>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-9 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:px-0">
          {visibleItems.map(({ speaker, index }) => (
            <article key={`${speaker.name}-${index}`} className="w-full">
              <div className="aspect-square w-full overflow-hidden rounded-[16px]">
                {speaker.photo && (
                  <img
                    src={speaker.photo}
                    alt={speaker.name}
                    className="h-full w-full object-cover object-center"
                  />
                )}
              </div>
              <h3 className="mt-5 text-2xl font-medium leading-tight text-[#0F172B]">{speaker.name}</h3>
              {speaker.role && <p className="mt-2 text-sm text-[#60646C]">{speaker.role}</p>}
            </article>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between">
          <div className="flex items-center gap-2" aria-label="Posición del carrusel">
            {sp.items.map((speaker, index) => (
              <span
                key={speaker.name}
                className={`h-2 w-2 rounded-full ${index === activeIndex ? 'bg-[#0F172B]' : 'bg-[#D0D2D6]'}`}
                aria-hidden="true"
              />
            ))}
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Ver médicos anteriores"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#0F172B] text-[#0F172B] transition-colors hover:bg-[#0F172B] hover:text-white"
            >
              <span className="relative block h-[2px] w-[17px] bg-current after:absolute after:left-0 after:top-1/2 after:h-[8px] after:w-[8px] after:-translate-y-1/2 after:rotate-45 after:border-b-2 after:border-l-2 after:border-current" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Ver médicos siguientes"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#0F172B] text-[#0F172B] transition-colors hover:bg-[#0F172B] hover:text-white"
            >
              <span className="relative block h-[2px] w-[17px] bg-current after:absolute after:right-0 after:top-1/2 after:h-[8px] after:w-[8px] after:-translate-y-1/2 after:rotate-45 after:border-r-2 after:border-t-2 after:border-current" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
