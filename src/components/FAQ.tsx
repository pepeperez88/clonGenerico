import React, { useState } from 'react'
import { site } from '../content/site'
import { sitePath } from '../utils/sitePath'

export default function FAQ() {
  const faqSection = site.faq
  const [openItems, setOpenItems] = useState<Set<number>>(
    () => new Set([0, 1, 2])
  )

  if (!faqSection) return null

  const toggleItem = (index: number) => {
    setOpenItems((currentItems) => {
      const nextItems = new Set(currentItems)
      if (nextItems.has(index)) {
        nextItems.delete(index)
      } else {
        nextItems.add(index)
      }
      return nextItems
    })
  }

  return (
    <section
      id="faq"
      className="mx-auto w-full max-w-4xl px-4 py-12 text-center sm:py-16 md:py-20 md:px-6"
    >
      <h2 className="text-2xl font-medium tracking-tight text-black sm:text-3xl md:text-4xl">
        {faqSection.heading}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-black md:mt-5 md:text-base">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
        varius enim in eros elementum tristique.{' '}
      </p>

      <div className="mx-auto mt-8 max-w-3xl space-y-3 text-left sm:mt-10 sm:space-y-4 md:mt-14">
        {faqSection.items.map((qa, index) => {
          const isOpen = openItems.has(index)

          return (
            <div
              key={qa.q}
              className={`w-full max-w-[768px] overflow-hidden rounded-[8px] bg-[#F1F2F6] ${isOpen ? 'min-h-[168px]' : ''}`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                onClick={() => toggleItem(index)}
                className="flex min-h-14 w-full items-center justify-between gap-6 px-6 py-4 text-left text-sm font-medium text-black transition-colors hover:bg-[#e8eaf0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3159af] focus-visible:ring-inset"
              >
                <span>{qa.q}</span>
                <img
                  src={sitePath('/assets/icons/arrow_up.svg')}
                  alt=""
                  aria-hidden="true"
                  className={`h-8 w-8 shrink-0 transition-transform ${isOpen ? '' : 'rotate-180'}`}
                />
              </button>
              {isOpen && (
                <p
                  id={`faq-answer-${index}`}
                  className="px-6 pb-5 text-xs leading-5 text-black"
                >
                  {qa.a}
                </p>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-10 sm:mt-12 md:mt-14">
        <h3 className="text-lg font-medium text-black sm:text-xl md:text-2xl">
          ¿Todavía tienes preguntas?
        </h3>
        <p className="mt-3 text-sm text-black md:mt-4">Estamos aquí para ayudarte.</p>
        <a
          href={sitePath('/contactanos')}
          className="mt-4 inline-flex min-h-10 items-center rounded-md bg-[#183a80] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#102e6d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183a80] focus-visible:ring-offset-2 md:mt-5"
        >
          Contacto
        </a>
      </div>
    </section>
  )
}
