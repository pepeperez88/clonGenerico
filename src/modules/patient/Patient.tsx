import React from 'react'
import orlandoPhoto from '../../assets/OM.png'
import heartArticle from '../../assets/corazoa.jpg'
import pancreasArticle from '../../assets/panascorazao.jpg'
import middleHeartArticle from '../../assets/mediocorazao.jpg'
import { sitePath } from '../../utils/sitePath'

const highlights = [
  { title: 'Preparación para tu cirugía', icon: sitePath('/assets/icons/diamond_shine.svg'), href: '#preparacion' },
  { title: 'Cuidados después de la operación', icon: sitePath('/assets/icons/trackpad_input.svg'), href: '#instrucciones-postoperatorias' },
  { title: 'Preguntas frecuentes', icon: sitePath('/assets/icons/cardiology.svg'), href: '#preguntas-frecuentes' },
  { title: 'Seguros y costos', icon: sitePath('/assets/icons/trophy.svg'), href: '#seguros' },
  { title: 'Contacto directo con nuestro equipo', icon: sitePath('/assets/icons/cardiology.svg'), href: sitePath('/contactanos') },
]

const preparationCards = [
  'Cirugía Torácica',
  'Cirugía Vascular Periférica',
  'Cirugía Cardíaca',
  'Otros Servicios Especializados',
]

const preparationChecklist = [
  'Indicaciones médicas preoperatorias',
  'Documentos necesarios',
  'Qué esperar el día de tu cirugía',
  'Ayuno y otros cuidados previos',
  'Horario y logística para el ingreso',
]

const postoperativeChecklist = [
  'Indicaciones médicas',
  'Recomendaciones de alimentación y ejercicio',
  'Cuidados en casa',
  'Señales de alerta y cuándo consultar',
]

const questions = [
  {
    question: '¿Puedo estar acompañado el día de la cirugía?',
    answer: 'La disponibilidad de acompañantes puede variar según el procedimiento y las normas del centro médico. Confirma los detalles con nuestro equipo antes de tu ingreso.',
  },
  {
    question: '¿Cuánto tiempo estaré en recuperación?',
    answer: 'El tiempo de recuperación depende de cada paciente y del procedimiento. Tu equipo médico te orientará sobre las etapas y los cuidados que debes seguir.',
  },
  {
    question: '¿Cuándo podré volver a trabajar o hacer ejercicio?',
    answer: 'Sigue las indicaciones de tu médico tratante antes de retomar tus actividades habituales. La recomendación se adapta a tu evolución.',
  },
  {
    question: '¿La cirugía es dolorosa?',
    answer: 'El equipo médico te explicará cómo se manejarán las molestias y qué debes hacer si tienes dolor durante la recuperación.',
  },
  {
    question: '¿Qué hago si tengo una urgencia?',
    answer: 'Si tienes una emergencia, acude al servicio de urgencias más cercano o llama al número local de emergencias.',
  },
]

const resources = [
  {
    title: 'Endocarditis valvular aórtica ¿Cuándo operar?',
    image: heartArticle,
    description: 'Información clínica y recomendaciones para comprender las opciones de tratamiento.',
  },
  {
    title: 'Síndrome de bajo gasto cardíaco post cirugía cardiovascular',
    image: pancreasArticle,
    description: 'Recursos para pacientes y familias sobre el cuidado después de una cirugía cardíaca.',
  },
  {
    title: 'Manejo perioperatorio en cirugía cardíaca del paciente con EPOC',
    image: middleHeartArticle,
    description: 'Conoce consideraciones importantes durante la atención cardiovascular.',
  },
]

export default function Patient() {
  return (
    <>
      <section className="relative isolate min-h-[420px] overflow-hidden bg-[#707070] text-white md:min-h-[470px] md:bg-[#17243b]">
        <img
          src={sitePath('/assets/img/for_the_patient_header.jpg')}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 z-0 hidden h-full w-full object-cover object-center md:block"
        />
        <div className="absolute inset-0 z-10 bg-[#707070] md:bg-transparent md:bg-gradient-to-r md:from-black/75 md:via-black/55 md:to-black/20" />
        <div className="relative z-20 mx-auto flex min-h-[420px] max-w-[1312px] items-center px-5 py-12 md:min-h-[470px] md:px-12 lg:px-16">
          <div className="max-w-[620px]">
            <h1 className="text-[30px] font-semibold leading-tight tracking-[-0.03em] md:text-[42px]">
              Información útil para tu cirugía
            </h1>
            <p className="mt-4 max-w-[560px] text-sm leading-relaxed text-white/90">
              Accede a las indicaciones preoperatorias, cuidados postoperatorios, preguntas frecuentes y otros recursos importantes para pacientes.
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <a
                href={sitePath('/assets/svg/patient-instructions.svg')}
                download
                className="inline-flex min-h-10 items-center justify-center rounded-md bg-[#233b77] px-4 text-xs font-medium text-white transition-colors hover:bg-[#192f66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Descargar guía del paciente
              </a>
              <a
                href={sitePath('/contactanos')}
                className="inline-flex min-h-10 items-center justify-center rounded-md border border-white/70 bg-white/10 px-4 text-xs font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Agenda tu consulta
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-8 md:px-8 md:py-12">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="text-center text-xl font-semibold text-[#17243b] md:text-2xl">
            ¿Qué encontrarás aquí?
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
            {highlights.map(({ title, icon, href }, index) => (
              <a
                key={title}
                href={href}
                className={`flex min-h-[105px] flex-col items-center justify-center gap-2 rounded-[8px] bg-white px-3 py-4 text-center shadow-[0_3px_12px_rgba(15,23,43,0.12)] transition-shadow hover:shadow-[0_5px_18px_rgba(15,23,43,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233b77] ${index === 4 ? 'col-span-2 mx-auto w-[calc(50%-0.375rem)] md:col-span-1 md:w-full' : ''}`}
              >
                <img src={icon} alt="" aria-hidden="true" className="h-6 w-6 object-contain" loading="lazy" />
                <span className="text-xs font-medium leading-snug text-[#17243b]">{title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="preparacion" className="scroll-mt-24 px-5 py-10 md:px-8 md:py-16">
        <div className="mx-auto max-w-[1100px]">
          <div className="mx-auto max-w-[620px] text-center">
            <h2 className="text-2xl font-semibold leading-tight text-[#17243b] md:text-[30px]">
              Antes del procedimiento: lo que necesitas saber
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#344054]">
              Te ayudamos a prepararte para tu cirugía con claridad y tranquilidad. Aquí encontrarás:
            </p>
          </div>

          <div className="mt-8 hidden grid-cols-4 gap-4 md:grid">
            {preparationCards.map((title) => (
              <article key={title} className="min-h-[170px] rounded-[12px] bg-[#e5eff9] p-5 text-[#17243b]">
                <h3 className="text-base font-medium leading-snug">{title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-[#344054]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
                <a href="#preparacion" className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#17243b] hover:underline">
                  Ver checklist preoperatorio <span aria-hidden="true">›</span>
                </a>
              </article>
            ))}
          </div>

          <div className="mt-5 md:hidden">
            <ul className="space-y-3 text-sm text-[#344054]">
              {preparationChecklist.map((item) => (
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
        </div>
      </section>

      <section id="instrucciones-postoperatorias" className="scroll-mt-24 px-5 py-10 md:px-8 md:py-16">
        <div className="mx-auto grid max-w-[1100px] gap-7 md:grid-cols-2 md:items-center md:gap-12">
          <div className="order-2 md:order-1">
            <h2 className="text-2xl font-semibold leading-tight text-[#17243b] md:text-[30px]">
              Instrucciones después de la cirugía
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#344054]">
              Tu recuperación es tan importante como la cirugía. Te acompañamos en este proceso con:
            </p>
            <ul className="mt-5 space-y-3 text-sm text-[#344054]">
              {postoperativeChecklist.map((item) => (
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
              Ver checklist postoperatorio
            </a>
          </div>
          <div className="order-1 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[12px] bg-[#dedede] md:order-2 md:aspect-[616/525] md:rounded-none md:bg-transparent">
            <img
              src={sitePath('/assets/svg/patient-instructions.svg')}
              alt="Recomendaciones e instrucciones para después de la cirugía"
              className="hidden h-full w-full object-cover md:block"
              loading="lazy"
            />
            <div className="md:hidden">
              <PlaceholderArtwork />
            </div>
          </div>
        </div>
      </section>

      <section id="recursos" className="px-5 py-8 md:hidden">
        <div className="mx-auto max-w-[520px]">
          <h2 className="text-center text-xl font-semibold text-[#17243b]">
            Recursos educativos y publicaciones
          </h2>
          <p className="mt-3 text-center text-xs leading-relaxed text-[#344054]">
            Información para acompañarte en el cuidado de tu salud.
          </p>
          <div className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4" role="region" aria-label="Recursos educativos para pacientes">
            {resources.map((resource) => (
              <article key={resource.title} className="w-[82%] shrink-0 snap-center overflow-hidden rounded-[10px] bg-white shadow-[0_3px_12px_rgba(15,23,43,0.12)]">
                <img src={resource.image} alt="" className="aspect-[302/170] w-full object-cover" loading="lazy" />
                <div className="p-4">
                  <div className="flex gap-2">
                    <span className="rounded-full bg-[#0f172b] px-2 py-1 text-[10px] font-medium text-white">Artículo</span>
                    <span className="rounded-full bg-[#0f172b] px-2 py-1 text-[10px] font-medium text-white">PDF</span>
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-[#17243b]">{resource.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#344054]">{resource.description}</p>
                  <a href={sitePath('/contactanos')} className="mt-4 inline-flex items-center text-xs font-medium text-[#17243b]">
                    Descargar artículo <span className="ml-3 text-lg leading-none" aria-hidden="true">›</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="preguntas-frecuentes" className="scroll-mt-24 px-5 py-10 md:px-8 md:py-16">
        <div className="mx-auto max-w-[768px]">
          <h2 className="text-center text-2xl font-semibold text-[#17243b] md:text-[30px]">
            Preguntas Frecuentes
          </h2>
          <p className="mx-auto mt-3 max-w-[600px] text-center text-sm leading-relaxed text-[#344054]">
            Encuentra respuestas a algunas de las preguntas más comunes antes y después de tu cirugía.
          </p>
          <div className="mt-7 space-y-3">
            {questions.map(({ question, answer }, index) => (
              <details key={question} open={index === 0} className="group rounded-[8px] bg-[#f1f2f5] px-4 py-3.5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-[#111827]">
                  {question}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                  >
                    <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <p className="mt-3 pr-7 text-sm leading-relaxed text-[#475467]">{answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-9 text-center">
            <h3 className="text-xl font-semibold text-[#17243b]">¿Todavía tienes preguntas?</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#344054]">
              Nuestro equipo puede orientarte y ayudarte a resolver tus dudas.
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

      <section id="seguros" className="scroll-mt-24 bg-[#707070] px-5 py-10 text-white md:px-8 md:py-14">
        <div className="mx-auto grid max-w-[1100px] items-center gap-7 md:grid-cols-[1fr_320px]">
          <div>
            <span className="inline-flex rounded-full bg-[#242a35] px-2.5 py-1 text-[10px] font-medium">
              Seguros
            </span>
            <h2 className="mt-4 max-w-[440px] text-[26px] font-semibold leading-tight">
              Transparencia y apoyo en lo administrativo
            </h2>
            <p className="mt-4 max-w-[600px] text-xs leading-relaxed text-white/90">
              Revisa los seguros médicos aceptados y conoce el proceso de autorización y preaprobación. Si tienes dudas, puedes contactar a nuestro equipo de atención administrativa.
            </p>
            <a
              href={sitePath('/contactanos')}
              className="mt-6 inline-flex min-h-9 items-center rounded-md border border-white/60 px-3 text-xs font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Consultar seguros aceptados
            </a>
          </div>
          <div className="hidden h-[190px] items-center justify-center rounded-[12px] bg-white/10 md:flex">
            <PlaceholderArtwork />
          </div>
        </div>
      </section>

      <section className="px-5 py-8 md:px-8 md:py-12">
        <div className="relative mx-auto flex min-h-[220px] max-w-[1100px] items-center justify-center overflow-hidden rounded-[16px] bg-gradient-to-br from-[#2b4e8d] via-[#21396f] to-[#111a33] px-6 py-8 text-center text-white md:min-h-[300px]">
          <div className="pointer-events-none absolute -left-20 bottom-[-100px] h-56 w-56 rounded-full border border-white/20" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-20 top-[-100px] h-56 w-56 rounded-full border border-white/20" aria-hidden="true" />
          <div className="relative z-10 max-w-[420px]">
            <h2 className="text-[26px] font-medium leading-tight md:text-[32px]">Consultas y coordinación</h2>
            <p className="mt-3 text-xs leading-relaxed text-white/90">
              Si necesitas más información, puedes comunicarte con nuestro equipo a través de Contacto.
            </p>
            <a href={sitePath('/contactanos')} className="mt-5 inline-flex min-h-9 items-center rounded-md bg-[#254582] px-4 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#31569a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              Contacto
            </a>
          </div>
        </div>
      </section>

      <section id="equipo-medico" className="scroll-mt-24 bg-[#f7f8fa] px-5 py-10 text-[#17243b] md:px-8 md:py-16">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="text-2xl font-semibold md:text-[30px]">Nuestro Equipo Médico</h2>
          <p className="mt-3 max-w-[680px] text-sm leading-relaxed text-[#344054]">
            Comprometidos con la excelencia quirúrgica, la formación continua y la atención integral del paciente cardiovascular.
          </p>
          <article className="mt-7 w-full max-w-[280px] md:max-w-[360px]">
            <div className="aspect-square overflow-hidden rounded-[12px] bg-[#e5eff9]">
              <img
                src={orlandoPhoto}
                alt="Dr. Orlando Moreno"
                className="h-full w-full object-cover object-[center_35%]"
                loading="lazy"
              />
            </div>
            <h3 className="mt-4 text-lg font-medium">Dr. Orlando Moreno</h3>
            <p className="mt-1 text-sm text-[#60646c]">Cirugía Cardiotorácica</p>
          </article>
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

function PlaceholderArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className="h-10 w-10 text-[#a6a6a6]">
      <rect x="5" y="7" width="38" height="34" rx="3" fill="currentColor" opacity=".3" />
      <circle cx="17" cy="18" r="3" fill="currentColor" />
      <path d="m8 36 11-11 7 7 5-5 9 9H8Z" fill="currentColor" />
    </svg>
  )
}
