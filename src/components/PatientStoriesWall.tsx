import React, { useState } from 'react'
import { sitePath } from '../utils/sitePath'

type Story =
  | { id: number; type: 'quote'; quote: string }
  | { id: number; type: 'video' }

const stories: Story[] = [
  { id: 1, type: 'quote', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.' },
  { id: 2, type: 'quote', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis cursus, mi quis viverra ornare. Suspendisse varius enim in eros elementum tristique.' },
  { id: 3, type: 'video' },
  { id: 4, type: 'quote', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.' },
  { id: 5, type: 'quote', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla. Suspendisse varius enim in eros elementum tristique.' },
  { id: 6, type: 'quote', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.' },
  { id: 7, type: 'quote', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.' },
  { id: 8, type: 'quote', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.' },
  { id: 9, type: 'quote', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.' },
  { id: 10, type: 'quote', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.' },
  { id: 11, type: 'video' },
  { id: 12, type: 'quote', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.' },
  { id: 13, type: 'quote', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.' },
  { id: 14, type: 'quote', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.' },
]

const INITIAL_STORY_COUNT = 12

export default function PatientStoriesWall() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_STORY_COUNT)
  const visibleStories = stories.slice(0, visibleCount)

  return (
    <section className="bg-[#edf3fc] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
      <div className="mx-auto max-w-[1080px]">
        <h2 className="text-center text-2xl font-medium leading-tight text-[#111827] sm:text-3xl">
          Historias Reales, Resultados Tangibles
        </h2>

        <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {visibleStories.map((story) => (
            <article key={story.id} className="mb-4 break-inside-avoid overflow-hidden rounded-md bg-white shadow-[0_2px_8px_rgba(15,23,43,0.12)]">
              {story.type === 'video' ? (
                <div className="relative aspect-[0.78] overflow-hidden bg-[#d8dce2]">
                  <img
                    src={sitePath('/assets/img/review_person.png')}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20" aria-hidden="true" />
                  <div className="absolute bottom-3 left-3 text-white">
                    <p className="text-xs font-semibold">Nombre Apellido</p>
                    <p className="text-[10px]">Paciente</p>
                  </div>
                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white" aria-hidden="true">
                    <span className="ml-1 h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-[#111827]" />
                  </span>
                </div>
              ) : (
                <div className="p-3.5">
                  <div className="flex items-center gap-2">
                    <img
                      src={sitePath('/assets/img/review_person.png')}
                      alt=""
                      className="h-7 w-7 rounded-full object-cover object-[center_30%]"
                      loading="lazy"
                    />
                    <div>
                      <p className="text-[11px] font-semibold leading-tight text-[#111827]">Nombre Apellido</p>
                      <p className="mt-0.5 text-[9px] leading-tight text-[#667085]">Paciente</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-[1.55] text-[#17243b]">{story.quote}</p>
                </div>
              )}
            </article>
          ))}
        </div>

        {visibleCount < stories.length && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => Math.min(count + 3, stories.length))}
              className="inline-flex min-h-9 items-center rounded-md bg-[#233b77] px-4 text-xs font-medium text-white transition-colors hover:bg-[#192f66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233b77] focus-visible:ring-offset-2"
            >
              Cargar Más
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
