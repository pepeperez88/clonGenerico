import React from 'react'
import heartImage from '../assets/corazoa.jpg'
import pancreasImage from '../assets/panascorazao.jpg'
import middleHeartImage from '../assets/mediocorazao.jpg'
import { sitePath } from '../utils/sitePath'

export type Resource = {
  image: string
  title: string
  description: string
}

export const resources: Resource[] = [
  {
    image: heartImage,
    title: 'Endocarditis valvular aórtica ¿Cuándo operar?',
    description: 'Información clínica y recomendaciones para comprender las opciones de tratamiento.',
  },
  {
    image: pancreasImage,
    title: 'Síndrome de bajo gasto cardíaco post cirugía cardiovascular',
    description: 'Recursos para pacientes y familias sobre el cuidado después de una cirugía cardíaca.',
  },
  {
    image: middleHeartImage,
    title: 'Manejo perioperatorio en cirugía cardíaca del paciente con EPOC',
    description: 'Conoce las consideraciones más importantes durante la atención cardiovascular.',
  },
]

export default function Resources() {
  return (
    <section id="resources" className="w-full bg-white px-4 py-16 text-[#0F172B] md:px-16 md:py-20">
      <div className="mx-auto max-w-[1312px]">
        <div className="text-center">
          <h2 className="mx-auto max-w-[430px] text-3xl font-semibold leading-tight text-[#233B77] md:text-4xl">Recursos educativos y publicaciones</h2>
          <p className="mt-5 text-sm text-[#0F172B] md:text-base">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {resources.map((resource) => (
            <article key={resource.title} className="overflow-hidden rounded-md border border-[#E1E4E8] bg-white shadow-[0_4px_12px_rgba(15,23,43,0.08)]">
              <div className="h-[195px] overflow-hidden bg-[#EAF4FF]">
                <img src={resource.image} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <div className="flex gap-2">
                  <span className="rounded-full bg-[#0F172B] px-2 py-1 text-[10px] font-medium text-white">Artículo</span>
                  <span className="rounded-full bg-[#0F172B] px-2 py-1 text-[10px] font-medium text-white">PDF</span>
                </div>
                <h3 className="mt-4 text-lg font-medium leading-snug text-[#0F172B]">{resource.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-[#0F172B]/75">{resource.description}</p>
                <a href={sitePath('/contactanos')} className="mt-5 inline-flex items-center text-xs font-medium text-[#0F172B]">Descargar artículo <span className="ml-3 text-lg leading-none" aria-hidden="true">›</span></a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a href="#resources" className="inline-flex h-10 items-center rounded-md bg-[#233B77] px-4 text-xs font-medium text-white">Ver Todos Los Recursos</a>
        </div>
      </div>
    </section>
  )
}