import React from 'react'
import orlandoPhoto from '../../assets/OM.png'
import Resources from '../../components/Resources'
import { site } from '../../content/site'
import { sitePath } from '../../utils/sitePath'

const audience = [
  'Perfusionistas',
  'Cirujanos cardíacos',
  'Intensivistas',
  'Cardiólogos',
  'Anestesiólogos',
  'Enfermería',
  'Residentes de medicina crítica',
  'Profesionales con experiencia en el manejo de ECMO',
]

const topics = [
  'Fundamentos y principios del soporte ECMO',
  'Indicaciones y selección del paciente',
  'Componentes y funcionamiento del circuito',
  'Manejo y monitorización del paciente',
  'Complicaciones y cuidados durante el soporte',
]

const mobileHighlights = [
  { title: 'Preparación para tu cirugía', icon: sitePath('/assets/icons/diamond_shine.svg') },
  { title: 'Cuidados después de la operación', icon: sitePath('/assets/icons/trackpad_input.svg') },
  { title: 'Preguntas frecuentes', icon: sitePath('/assets/icons/cardiology.svg') },
  { title: 'Seguros y costos', icon: sitePath('/assets/icons/trophy.svg') },
  { title: 'Contacto directo con nuestro equipo', icon: sitePath('/assets/icons/cardiology.svg') },
]

const mobileCarouselItems = [
  {
    title: 'Preparación para tu cirugía',
    description: 'Encuentra orientación para prepararte antes de tu procedimiento.',
    image: sitePath('/assets/svg/heart_in_hands.svg'),
    alt: 'Manos sosteniendo un corazón',
    href: '#preparacion',
  },
  {
    title: '¿A quién va destinado?',
    description: 'Conoce qué profesionales pueden fortalecer sus conocimientos en ECMO.',
    image: sitePath('/assets/svg/destined_ecmo.svg'),
    alt: 'Equipo médico junto a un paciente y un sistema ECMO',
    href: '#audiencia',
  },
  {
    title: 'Temario del curso',
    description: 'Explora los contenidos del programa de soporte vital avanzado ECMO.',
    image: sitePath('/assets/svg/syllabus_ecmo.svg'),
    alt: 'Profesionales de salud durante una formación en ECMO',
    href: '#temario',
  },
]

export default function Ecmo() {
  return (
    <>
      <section className="px-4 pb-8 pt-4 md:px-8 md:pb-10">
        <div className="relative mx-auto min-h-[424px] max-w-[1312px] overflow-hidden rounded-[14px] bg-[#182538]">
          <img
            src={sitePath('/assets/img/header_EC.png')}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#10192b]/90 via-[#10192b]/70 to-[#10192b]/10" />
          <div className="relative flex min-h-[424px] items-center px-6 py-12 text-white md:px-12 lg:px-16">
            <div className="max-w-[620px]">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/85">
                Formación especializada
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-[42px]">
                Curso ECMO 2025: Programa de Soporte Vital Avanzado ECMO
              </h1>
              <p className="mt-4 max-w-[560px] text-sm leading-relaxed text-white/90 md:text-base">
                Capacítate en soporte vital avanzado ECMO y fortalece tus conocimientos para el manejo de pacientes críticos.
              </p>
              <div className="mt-6 hidden flex-col gap-3 md:flex md:flex-row">
                <a
                  href="#temario"
                  className="inline-flex min-h-10 items-center justify-center rounded-md bg-[#2473d2] px-4 text-xs font-medium text-white transition-colors hover:bg-[#195eb4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Ver el curso gratuito
                </a>
                <a
                  href={sitePath('/contactanos')}
                  className="inline-flex min-h-10 items-center justify-center rounded-md border border-white/60 bg-white/10 px-4 text-xs font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Solicitar más información
                </a>
              </div>
              <div className="mt-6 flex flex-col gap-2 md:hidden">
                <a
                  href="#preparacion"
                  className="inline-flex min-h-10 items-center justify-center rounded-md bg-[#2473d2] px-4 text-xs font-medium text-white"
                >
                  Descargar guía del paciente
                </a>
                <a
                  href={sitePath('/contactanos')}
                  className="inline-flex min-h-10 items-center justify-center rounded-md border border-white/60 bg-white/10 px-4 text-xs font-medium text-white"
                >
                  Agenda tu consulta
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="audiencia" className="px-5 py-10 md:px-8 md:py-16">
        <div className="mx-auto grid max-w-[1100px] gap-8 md:grid-cols-2 md:items-center md:gap-12">
          <img
            src={sitePath('/assets/svg/destined_ecmo.svg')}
            alt="Equipo médico junto a un paciente y un sistema ECMO"
            className="aspect-[616/525] w-full rounded-[8px] object-cover"
            loading="lazy"
          />
          <div>
            <h2 className="text-2xl font-semibold leading-tight text-[#17243b] md:text-[30px]">
              ¿A quién va destinado?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#344054]">
              Dirigido a profesionales que están en la primera línea de la medicina crítica.
            </p>
            <ul className="mt-5 grid gap-2.5 text-sm text-[#344054] sm:grid-cols-2">
              {audience.map((role) => (
                <li key={role} className="flex items-start gap-2.5">
                  <CheckIcon />
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="temario" className="bg-[#f7f8fa] px-5 py-10 md:px-8 md:py-16">
        <div className="mx-auto grid max-w-[1100px] gap-8 md:grid-cols-2 md:items-center md:gap-12">
          <div>
            <h2 className="text-2xl font-semibold leading-tight text-[#17243b] md:text-[30px]">
              Temario
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#344054]">
              Conoce los contenidos del programa y los aspectos esenciales del soporte vital avanzado ECMO.
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#344054]">
              {topics.map((topic) => (
                <li key={topic} className="flex items-start gap-2.5">
                  <CheckIcon />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
            <a
              href={sitePath('/contactanos')}
              className="mt-6 inline-flex min-h-9 items-center rounded-md bg-[#233b77] px-4 text-xs font-medium text-white transition-colors hover:bg-[#192f66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233b77] focus-visible:ring-offset-2"
            >
              Más información
            </a>
          </div>
          <img
            src={sitePath('/assets/svg/syllabus_ecmo.svg')}
            alt="Profesionales de salud durante una formación en ECMO"
            className="aspect-[616/525] w-full rounded-[8px] object-cover"
            loading="lazy"
          />
        </div>
      </section>

      <section className="px-5 py-10 md:px-8 md:py-16">
        <div className="mx-auto grid max-w-[1100px] items-center gap-8 rounded-[12px] bg-[#f7f8fa] p-6 sm:grid-cols-[180px_1fr] sm:p-8">
          <img
            src={orlandoPhoto}
            alt="Dr. Orlando Moreno"
            className="mx-auto aspect-square w-36 rounded-full object-cover sm:w-full"
            loading="lazy"
          />
          <div className="text-center sm:text-left">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3773b9]">
              Equipo médico
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#17243b]">
              Dr. Orlando Moreno
            </h2>
            <p className="mt-2 text-sm text-[#344054]">Cirugía Cardiotorácica</p>
          </div>
        </div>
      </section>

      <section className="px-5 py-8 md:hidden">
        <div className="mx-auto max-w-[520px]">
          <h2 className="text-center text-xl font-semibold text-[#17243b]">
            ¿Qué encontrarás aquí?
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {mobileHighlights.map(({ title, icon }, index) => (
              <article
                key={title}
                className={`flex min-h-[105px] flex-col items-center justify-center gap-2 rounded-[8px] bg-white px-3 py-4 text-center shadow-[0_3px_12px_rgba(15,23,43,0.12)] ${index === 4 ? 'col-span-2 mx-auto w-[calc(50%-0.375rem)]' : ''}`}
              >
                <img src={icon} alt="" aria-hidden="true" className="h-6 w-6 object-contain" loading="lazy" />
                <h3 className="text-xs font-medium leading-snug text-[#17243b]">{title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="preparacion" className="px-5 py-10 md:hidden">
        <div className="mx-auto max-w-[520px]">
          <h2 className="text-[26px] font-semibold leading-tight tracking-[-0.02em] text-[#111827]">
            Antes del procedimiento: lo que necesitas saber
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#344054]">
            Te ayudamos a prepararte para tu cirugía con claridad y tranquilidad. Aquí encontrarás:
          </p>
          <ul className="mt-5 space-y-3 text-sm text-[#344054]">
            {[
              'Indicaciones médicas preoperatorias',
              'Documentos necesarios',
              'Qué esperar el día de tu cirugía',
              'Ayuno y otros cuidados previos',
              'Horario y logística para el ingreso',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={sitePath('/contactanos')}
            className="mt-6 inline-flex min-h-9 items-center rounded-md border border-[#344054]/50 px-4 text-xs font-medium text-[#17243b] transition-colors hover:bg-[#f3f5f8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233b77]"
          >
            Ver checklist preoperatorio
          </a>
        </div>
      </section>

      <section className="px-4 py-10 md:px-8 md:py-16">
        <div className="mx-auto max-w-[1312px] overflow-hidden rounded-[14px]">
          <img
            src={sitePath('/assets/svg/unimet_ecmo.svg')}
            alt="Banner de ECMO en Venezuela con el Dr. Orlando Moreno"
            className="block h-auto w-full"
            loading="lazy"
          />
        </div>
      </section>

      <div className="md:hidden">
        <Resources />
      </div>

      <section className="px-5 py-8 md:hidden">
        <div className="mx-auto max-w-[520px]">
          <h2 className="text-xl font-semibold text-[#17243b]">Explora estos recursos</h2>
          <div
            className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
            role="region"
            aria-label="Carrusel de recursos para pacientes"
          >
            {mobileCarouselItems.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="w-[82%] shrink-0 snap-center overflow-hidden rounded-[12px] bg-white shadow-[0_3px_12px_rgba(15,23,43,0.12)]"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="aspect-[302/170] w-full object-cover"
                  loading="lazy"
                />
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-[#17243b]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#344054]">{item.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="preguntas-frecuentes" className="px-5 py-10 md:hidden">
        <div className="mx-auto max-w-[520px]">
          <h2 className="text-2xl font-semibold text-[#17243b]">{site.faq.heading}</h2>
          <div className="mt-5 space-y-3">
            {site.faq.items.map(({ q, a }) => (
              <details key={q} className="group rounded-lg bg-[#f1f2f5] px-4 py-3.5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-[#111827]">
                  {q}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                  >
                    <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <p className="mt-3 pr-7 text-sm leading-relaxed text-[#475467]">{a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 text-center">
            <h3 className="text-xl font-semibold text-[#17243b]">¿Todavía tienes preguntas?</h3>
            <p className="mx-auto mt-3 max-w-[320px] text-sm leading-relaxed text-[#344054]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
            <a
              href={sitePath('/contactanos')}
              className="mt-4 inline-flex min-h-9 items-center rounded-md bg-[#233b77] px-4 text-xs font-medium text-white transition-colors hover:bg-[#192f66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233b77] focus-visible:ring-offset-2"
            >
              Contacto
            </a>
          </div>
        </div>
      </section>

      <section className="px-5 py-8 md:hidden">
        <div className="mx-auto min-h-[300px] max-w-[520px] rounded-[12px] bg-[#707070] px-6 py-8 text-white">
          <span className="inline-flex rounded-full bg-[#242a35] px-2.5 py-1 text-[10px] font-medium">
            Seguros
          </span>
          <h2 className="mt-4 max-w-[320px] text-[26px] font-semibold leading-tight">
            Transparencia y apoyo en lo administrativo
          </h2>
          <p className="mt-4 text-xs leading-relaxed text-white/90">
            Revisa los seguros médicos aceptados y conoce el proceso de autorización y preaprobación. Si tienes dudas, puedes contactar a nuestro equipo de atención administrativa.
          </p>
          <a
            href={sitePath('/contactanos')}
            className="mt-6 inline-flex min-h-9 items-center rounded-md border border-white/60 px-3 text-xs font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Consultar seguros aceptados
          </a>
        </div>
      </section>

      <section className="px-5 pb-12 pt-4 md:hidden">
        <div className="relative mx-auto flex min-h-[220px] max-w-[520px] items-center justify-center overflow-hidden rounded-[16px] bg-gradient-to-br from-[#2b4e8d] via-[#21396f] to-[#111a33] px-6 py-8 text-center text-white">
          <div className="pointer-events-none absolute -left-20 bottom-[-100px] h-56 w-56 rounded-full border border-white/20" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-20 top-[-100px] h-56 w-56 rounded-full border border-white/20" aria-hidden="true" />
          <div className="relative z-10 max-w-[360px]">
            <h2 className="text-[26px] font-medium leading-tight">Agenda una cita</h2>
            <p className="mt-3 text-xs leading-relaxed text-white/90">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
            </p>
            <a
              href={sitePath('/contactanos')}
              className="mt-5 inline-flex min-h-9 items-center rounded-md bg-[#254582] px-4 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#31569a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Contacto
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="mt-0.5 h-4 w-4 shrink-0 text-[#4779b5]">
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.3" />
      <path d="m7 10 2 2 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
