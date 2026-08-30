import { useState } from 'react'

type Testimonial = {
  quote: string
  name: string
  role: string
  initials: string
}

const testimonials: Testimonial[] = [
  {
    quote: 'El cuidado que recibí cambió mi vida. Cada paso fue explicado con paciencia y verdadera compasión.',
    name: 'Nombre Apellido',
    role: 'Paciente, Atención Cardiovascular',
    initials: 'NS',
  },
  {
    quote: 'Desde mi primera consulta hasta la recuperación, siempre me sentí escuchado, informado y en las mejores manos.',
    name: 'Alex Morgan',
    role: 'Paciente, Cirugía Cardíaca',
    initials: 'AM',
  },
  {
    quote: 'Un equipo excepcional que combina medicina avanzada con un enfoque profundamente humano para cada paciente.',
    name: 'Jordan Lee',
    role: 'Paciente, Atención Vascular',
    initials: 'JL',
  },
  {
    quote: 'Su experiencia y apoyo le dieron confianza a mi familia durante todo el proceso de tratamiento.',
    name: 'Taylor Smith',
    role: 'Familiar de Paciente',
    initials: 'TS',
  },
]

function Stars() {
  return <span aria-label="5 out of 5 stars" className="tracking-[1px] text-lg text-[#3863BB]">★★★★★</span>
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  const move = (direction: -1 | 1) => {
    setActiveIndex((current) => (current + direction + testimonials.length) % testimonials.length)
  }

  const visibleTestimonials = [0, 1].map((offset) => testimonials[(activeIndex + offset) % testimonials.length])

  return (
    <section id="testimonials" className="w-full bg-white px-4 py-16 md:py-20">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-12 overflow-hidden rounded-[28px] bg-[#4A6FC4] px-8 py-12 text-white md:px-12 lg:flex-row lg:items-center lg:gap-14 lg:px-16 lg:py-16">
        <div className="w-full shrink-0 lg:w-[310px]">
          <h2 className="max-w-[300px] text-3xl font-medium leading-tight md:text-4xl">Pacientes que cambiaron sus vidas</h2>
          <p className="mt-5 max-w-[270px] text-sm leading-relaxed text-white/90">Escucha lo que nuestros pacientes tienen que decir sobre nosotros.</p>
          <a href="#contact" className="mt-6 inline-flex h-10 items-center rounded-md border border-white px-3 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#233B77]">Ver Más Testimonios</a>
        </div>

        <div className="min-w-0 flex-1">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleTestimonials.map((testimonial) => (
              <article key={testimonial.name} className="flex min-h-[352px] flex-col justify-between rounded-md bg-white p-6 text-[#0F172B] shadow-sm">
                <div>
                  <Stars />
                  <p className="mt-5 text-sm leading-relaxed">“{testimonial.quote}”</p>
                </div>
                <div className="mt-8 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E3E8F5] text-xs font-medium text-[#3863BB]" aria-hidden="true">{testimonial.initials}</div>
                  <div>
                    <p className="text-xs font-medium">{testimonial.name}</p>
                    <p className="mt-1 text-[11px] text-[#60646C]">{testimonial.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex gap-2" aria-label="Testimonial carousel position">
              {testimonials.map((testimonial, index) => (
                <span key={testimonial.name} className={`h-2 w-2 rounded-full ${index === activeIndex ? 'bg-white' : 'bg-white/40'}`} aria-hidden="true" />
              ))}
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => move(-1)} aria-label="Testimonios anteriores" className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-white text-white transition-colors hover:bg-white hover:text-[#233B77]">
                <span className="relative block h-[2px] w-[17px] bg-current after:absolute after:left-0 after:top-1/2 after:h-[8px] after:w-[8px] after:-translate-y-1/2 after:rotate-45 after:border-b-2 after:border-l-2 after:border-current" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Siguientes testimonios" className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-white text-white transition-colors hover:bg-white hover:text-[#233B77]">
                <span className="relative block h-[2px] w-[17px] bg-current after:absolute after:right-0 after:top-1/2 after:h-[8px] after:w-[8px] after:-translate-y-1/2 after:rotate-45 after:border-r-2 after:border-t-2 after:border-current" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}