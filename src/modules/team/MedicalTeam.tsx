import React from 'react'
import AppointmentOnboarding from '../../components/AppointmentOnboarding'
import FAQ from '../../components/FAQ'
import Resources from '../../components/Resources'
import Speakers from '../../components/Speakers'
import groupPhoto from '../../assets/fotogrupal.svg'
import thoracicSurgeryImage from '../../assets/operacionwaos.svg'
import { sitePath } from '../../utils/sitePath'

const disciplines = [
  'Cardiología clínica e intervencionista',
  'Anestesiología cardiovascular',
  'Terapia intensiva',
  'Diagnóstico por imágenes',
  'Hemodinamia y rehabilitación',
]

export default function MedicalTeam() {
  return (
    <>
      <Speakers />
      <section className="px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
        <div className="relative isolate mx-auto grid max-w-[1312px] items-center gap-8 overflow-hidden rounded-[24px] bg-gradient-to-br from-[#4d8acb] via-[#2363a4] to-[#263e72] p-7 text-white sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-12 lg:py-12">
          <div className="pointer-events-none absolute -right-28 -top-32 h-[440px] w-[440px] rounded-full border border-white/10" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-10 -top-24 h-[480px] w-[480px] rounded-full border border-white/10" aria-hidden="true" />

          <div className="relative z-10">
            <h2 className="text-3xl font-medium leading-tight tracking-[-0.03em] sm:text-4xl">
              Un equipo multidisciplinario
            </h2>
            <p className="mt-4 max-w-[580px] text-sm leading-relaxed text-white/95">
              El abordaje quirúrgico cardiovascular requiere colaboración constante con múltiples disciplinas. Nuestro equipo se articula con especialistas en:
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/95">
              {disciplines.map((discipline) => (
                <li key={discipline} className="flex items-center gap-3">
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0">
                    <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" />
                    <path d="m5.5 8 1.7 1.7 3.4-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {discipline}
                </li>
              ))}
            </ul>
            <p className="mt-7 max-w-[580px] text-sm leading-relaxed text-white/95">
              Esta integración permite una visión completa de cada caso, optimizando los resultados clínicos.
            </p>
          </div>

          <img
            src={groupPhoto}
            alt="Equipo multidisciplinario de profesionales de la salud"
            className="relative z-10 aspect-[1.16] w-full rounded-md object-cover"
          />
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#f0f0f0] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-[72px]">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_14%_82%,rgba(146,205,248,0.65),transparent_32%),radial-gradient(ellipse_at_96%_8%,rgba(169,211,243,0.55),transparent_28%)]"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -left-[190px] -top-[245px] -z-10 h-[520px] w-[520px] rounded-full border border-white/80" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-[150px] -top-[215px] -z-10 h-[580px] w-[580px] rounded-full border border-white/70" aria-hidden="true" />

        <div className="mx-auto grid min-h-[140px] max-w-[1312px] items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="relative">
            <h2 className="text-3xl font-medium leading-tight tracking-[-0.03em] text-[#111827] sm:text-4xl">
              Formación y docencia
            </h2>
            <a
              href={sitePath('/ecmo')}
              className="mt-6 inline-flex min-h-9 items-center rounded-md bg-[#233b77] px-3 text-xs font-medium text-white transition-colors hover:bg-[#192f66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233b77] focus-visible:ring-offset-2"
            >
              Saber más sobre nuestros programas
            </a>
          </div>
          <p className="relative max-w-[560px] text-sm leading-relaxed text-[#17243b]">
            Participamos activamente en la formación de médicos residentes y en actividades académicas institucionales. Valoramos la enseñanza como una forma de mantenernos en constante evolución y de transmitir la experiencia adquirida a nuevas generaciones.
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-[1312px] items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <img
            src={thoracicSurgeryImage}
            alt="Equipo médico realizando una cirugía"
            className="aspect-square w-full rounded-[12px] object-cover"
            loading="lazy"
          />
          <div className="max-w-[560px]">
            <h2 className="text-3xl font-medium leading-tight tracking-[-0.03em] text-black sm:text-4xl">
              Conoce nuestros servicios quirúrgicos
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#111827] sm:text-base">
              Con enfoque en cirugía torácica, cardíaca y vascular periférica, nuestro equipo aborda una amplia variedad de patologías complejas con precisión, experiencia y compromiso. Nuestro objetivo es ofrecer soluciones seguras, integrales y personalizadas para cada paciente.
            </p>
            <a
              href={sitePath('/servicios')}
              className="mt-7 inline-flex min-h-9 items-center rounded-md bg-[#233b77] px-3 text-xs font-medium text-white transition-colors hover:bg-[#192f66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233b77] focus-visible:ring-offset-2"
            >
              Ver Servicios
            </a>
          </div>
        </div>
      </section>

      <Resources />
      <FAQ />
      <AppointmentOnboarding />
    </>
  )
}
