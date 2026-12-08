import React from 'react'
import orlandoPhoto from '../assets/OM.png'
import { sitePath } from '../utils/sitePath'

export default function FeaturedSurgeon() {
  return (
    <section
      aria-labelledby="featured-surgeon-title"
      className="bg-[#f5f6f8] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1184px] items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">
        <div className="max-w-[510px]">
          <h2
            id="featured-surgeon-title"
            className="text-[26px] font-medium leading-[1.2] tracking-[-0.03em] text-[#17243b] sm:text-3xl"
          >
            Conozca a su cirujano:
            <span className="block text-[#233b77]">Dr. Orlando Moreno</span>
          </h2>
          <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#344054]">
            Cirugía cardiotorácica
          </p>
          <p className="mt-4 max-w-[470px] text-xs leading-[1.6] text-[#101828] sm:text-sm">
            Con más de [X] años de experiencia en cirugía cardiotorácica, el Dr. Orlando Moreno se ha dedicado a brindar atención quirúrgica de excelencia, combinando precisión técnica con un trato humano y cercano hacia cada paciente.
          </p>
          <a
            href={sitePath('/nosotros/equipo-medico')}
            className="mt-6 hidden min-h-9 items-center justify-center rounded-full bg-[#233b77] px-5 text-xs font-medium text-white transition-colors hover:bg-[#192f66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233b77] focus-visible:ring-offset-2 md:inline-flex"
          >
            Conocer al Dr. Moreno
          </a>
        </div>

        <div className="mx-auto aspect-square w-full max-w-[360px] overflow-hidden rounded-[10px] bg-[#e8f1fb] md:justify-self-end">
          <img
            src={orlandoPhoto}
            alt="Dr. Orlando Moreno, cirujano cardiotorácico"
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
        </div>
        <a
          href={sitePath('/nosotros/equipo-medico')}
          className="mx-auto mt-1 inline-flex min-h-9 items-center justify-center rounded-full bg-[#233b77] px-5 text-xs font-medium text-white transition-colors hover:bg-[#192f66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233b77] focus-visible:ring-offset-2 md:hidden"
        >
          Conocer al Dr. Moreno
        </a>
      </div>
    </section>
  )
}
