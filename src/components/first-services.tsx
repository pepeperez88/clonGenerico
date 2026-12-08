import React from 'react'
import SecondServices from './second-services'
import Testimonials from './Testimonials'
import { sitePath } from '../utils/sitePath'

export default function FirstServices() {
  const services = [
    { title: 'Cirugía Torácica', icon: sitePath('/assets/icons/torax-icon.svg'), href: sitePath('/servicios/cirugia-toracica') },
    { title: 'Cirugía Vascular Periférica', icon: sitePath('/assets/icons/vascular-icon.svg') },
    { title: 'Cirugía Cardíaca', icon: sitePath('/assets/icons/corazon-icon.svg') },
    { title: 'Otros Servicios Especializados', icon: sitePath('/assets/icons/escudo-icon.svg') },
  ]

  return (
    <section id="services-hero" style={{ background: 'linear-gradient(180deg, #F9F8F6 0%, #F8F8FA 100%)' }}>
      <div
        className="hidden aspect-[1440/483] w-full bg-cover bg-center bg-no-repeat lg:block"
        style={{ backgroundImage: `url('${sitePath('/assets/doctores_servicios.svg')}')` }}
      >
        <h1 className="sr-only">
          Atención quirúrgica especializada en cirugía torácica, cardíaca y vascular periférica
        </h1>
        <p className="sr-only">
          En el Servicio de Cirugía Cardiovascular del Centro Médico Docente La Trinidad abordamos enfermedades cardiovasculares de forma integral, con equipos especializados y un enfoque centrado en la seguridad, la precisión y la experiencia multidisciplinaria.
        </p>
        <div className="aspect-[1440/483] w-full" />
      </div>
      <div className="flex min-h-[330px] items-center justify-center bg-[#707070] px-5 py-10 text-center text-white lg:hidden">
        <div className="mx-auto max-w-[360px]">
          <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] font-medium">
            Conoce nuestros servicios
          </span>
          <h1 className="mt-4 text-[24px] font-semibold leading-tight">
            Atención quirúrgica especializada en cirugía torácica, cardíaca y vascular periférica
          </h1>
          <p className="mt-4 text-xs leading-relaxed text-white/90">
            En el Servicio de Cirugía Cardiovascular del Centro Médico Docente La Trinidad abordamos enfermedades cardiovasculares de forma integral, con equipos especializados y un enfoque centrado en la seguridad, la precisión y la experiencia multidisciplinaria.
          </p>
        </div>
      </div>
      <div className="w-full">
        <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-semibold md:text-3xl">Categorías</h2>

            <div className="relative w-full sm:max-w-[417px]">
              <label htmlFor="services-search" className="sr-only">Buscar</label>
              <input
                id="services-search"
                type="search"
                placeholder="Buscar"
                className="h-12 w-full rounded-full border border-[#233B77] bg-transparent py-2 pl-11 pr-3 text-base leading-[150%] text-[#0F172B] outline-none placeholder:text-[#0000004D] focus-visible:ring-2 focus-visible:ring-[#3159af] focus-visible:ring-offset-2"
              />
              <img
                src={sitePath('/assets/icons/search.svg')}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2"
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-4">
            {services.map((s) => (
              <div
                key={s.title}
                className="flex min-h-[160px] flex-col justify-between rounded-lg border bg-white p-4 shadow-md sm:min-h-[190px] sm:p-6"
              >
                <div>
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-gray-50 sm:mb-4 sm:h-14 sm:w-14">
                    <img src={s.icon} alt="" aria-hidden="true" className="h-8 w-8 sm:h-12 sm:w-12" width={48} height={48} />
                  </div>
                  <h3 className="mb-2 bg-gradient-to-b from-[#0F172B] to-[#233B77] bg-clip-text text-[15px] font-medium leading-[1.4] text-transparent sm:text-xl lg:text-2xl">
                    {s.title}
                  </h3>
                </div>
                <div className="mt-3">
                  <a
                    href={s.href ?? '#'}
                    className="inline-flex items-center text-xs text-[#233B77] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3159af] sm:text-base"
                  >
                    <span>Saber más</span>
                    <img src={sitePath('/assets/icons/chevron-right.svg')} alt="" aria-hidden="true" className="ml-2 h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <SecondServices />
      <Testimonials />
    </section>
  )
}
