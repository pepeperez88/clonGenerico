import React, { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { sitePath } from '../utils/sitePath'

const stories = [
  {
    name: 'Name Surname',
    role: 'Position, Company name',
    quote: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat."',
  },
  {
    name: 'Name Surname',
    role: 'Position, Company name',
    quote: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat."',
  },
  {
    name: 'Name Surname',
    role: 'Position, Company name',
    quote: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat."',
  },
  {
    name: 'Name Surname',
    role: 'Position, Company name',
    quote: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat."',
  },
  {
    name: 'Name Surname',
    role: 'Position, Company name',
    quote: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat."',
  },
]

export default function PatientStoriesCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' })
  const [activeIndex, setActiveIndex] = useState(0)

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  useEffect(() => {
    if (!emblaApi) return

    const updateActiveIndex = () => setActiveIndex(emblaApi.selectedScrollSnap())
    emblaApi.on('select', updateActiveIndex)
    emblaApi.on('reInit', updateActiveIndex)

    return () => {
      emblaApi.off('select', updateActiveIndex)
      emblaApi.off('reInit', updateActiveIndex)
    }
  }, [emblaApi])

  return (
    <section aria-label="Historias de pacientes" className="w-full overflow-hidden bg-white px-5 py-12 text-[#0f172b] sm:px-8 sm:py-16 lg:px-12">
      <div className="mx-auto max-w-[1312px]">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex gap-6">
            {stories.map((story, index) => (
              <article
                key={`${story.name}-${index}`}
                className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_48%] lg:flex-[0_0_calc(33.333%_-_16px)]"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl bg-[#d8dce2]">
                  <img
                    src={sitePath('/assets/img/review_person.png')}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20" aria-hidden="true" />
                  <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md" aria-hidden="true">
                    <span className="ml-1 h-0 w-0 border-y-[9px] border-l-[14px] border-y-transparent border-l-[#111827]" />
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-medium leading-tight">{story.name}</h2>
                <p className="mt-1 text-xs text-[#344054]">{story.role}</p>
                <p className="mt-4 text-sm leading-[1.55] text-[#17243b]">{story.quote}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-7 flex items-center justify-between">
          <div className="flex items-center gap-2" aria-label="Paginación de historias">
            {stories.map((story, index) => (
              <button
                key={`${story.name}-dot-${index}`}
                type="button"
                aria-label={`Ver historia ${index + 1}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`h-2 w-2 rounded-full transition-colors ${index === activeIndex ? 'bg-[#0f172b]' : 'bg-[#d0d2d6]'}`}
              />
            ))}
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Historias anteriores"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#0F172B] text-[#0F172B] transition-colors hover:bg-[#0F172B] hover:text-white"
            >
              <span className="relative block h-[2px] w-[17px] bg-current after:absolute after:left-0 after:top-1/2 after:h-[8px] after:w-[8px] after:-translate-y-1/2 after:rotate-45 after:border-b-2 after:border-l-2 after:border-current" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Siguientes historias"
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
