import React, { useState, type FormEvent } from 'react'
import { sitePath } from '../utils/sitePath'

const contactDetails = [
  {
    title: 'Email',
    description: 'Escríbenos para solicitar información sobre nuestros servicios.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3.75 6.75h16.5v10.5H3.75z" stroke="currentColor" strokeWidth="1.5" />
        <path d="m4.5 7.5 7.5 6 7.5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Teléfono',
    description: 'Comunícate con nuestro equipo para coordinar una consulta.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7.1 3.75h2.7l1.35 4.5-1.8 1.8a15 15 0 0 0 4.6 4.6l1.8-1.8 4.5 1.35v2.7a2.1 2.1 0 0 1-2.25 2.1A15.75 15.75 0 0 1 5 5.85 2.1 2.1 0 0 1 7.1 3.75Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Ubicación',
    description: 'Estamos aquí para acompañarte y atender tus consultas.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M19.5 10.1c0 5.1-7.5 10.15-7.5 10.15S4.5 15.2 4.5 10.1a7.5 7.5 0 1 1 15 0Z" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="10" r="2.25" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
]

export default function Contact() {
  const [submissionNotice, setSubmissionNotice] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmissionNotice('El formulario aún no está conectado a un servicio de envío. Tus datos no se enviaron.')
  }

  return (
    <>
      <section className="bg-[#f7f8fa] px-5 py-10 md:px-10 md:py-16">
        <div className="mx-auto grid max-w-[1100px] gap-8 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-10">
          <div className="order-1">
            <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.03em] text-[#17243b] md:text-[36px]">
              Contáctanos
            </h1>
            <p className="mt-3 max-w-[520px] text-sm leading-[1.55] text-[#344054]">
              Contáctanos para solicitar una consulta, obtener más información sobre nuestros servicios o coordinar actividades académicas. Nos pondremos en contacto contigo a la brevedad.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label htmlFor="contact-name" className="mb-1 block text-xs font-medium text-[#1c2738]">
                  Nombre
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="h-10 w-full rounded-[4px] border border-[#d1d5db] bg-white px-3 text-sm text-[#17243b] outline-none transition focus:border-[#3159af] focus:ring-2 focus:ring-[#3159af]/20"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1 block text-xs font-medium text-[#1c2738]">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="h-10 w-full rounded-[4px] border border-[#d1d5db] bg-white px-3 text-sm text-[#17243b] outline-none transition focus:border-[#3159af] focus:ring-2 focus:ring-[#3159af]/20"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1 block text-xs font-medium text-[#1c2738]">
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Escribe tu mensaje..."
                  className="min-h-[120px] w-full resize-y rounded-[4px] border border-[#d1d5db] bg-white px-3 py-2 text-sm text-[#17243b] outline-none transition placeholder:text-[#8b929e] focus:border-[#3159af] focus:ring-2 focus:ring-[#3159af]/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-9 items-center rounded-[4px] bg-[#233b77] px-4 text-xs font-medium text-white transition-colors hover:bg-[#192f66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233b77] focus-visible:ring-offset-2"
              >
                Enviar
              </button>
              {submissionNotice && (
                <p role="status" className="text-xs leading-relaxed text-[#8a341f]">
                  {submissionNotice}
                </p>
              )}
            </form>
          </div>

          <div className="order-2 overflow-hidden rounded-[6px] md:order-2">
            <img
              src={sitePath('/assets/svg/cmdlt.svg')}
              alt="Fachada de arquitectura moderna"
              className="aspect-[616/679] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-label="Información de contacto" className="bg-gradient-to-r from-[#169ce8] via-[#307fd2] to-[#2768c2] px-5 py-10 text-white md:px-10 md:py-12">
        <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
          {contactDetails.map(({ title, description, icon }, index) => (
            <article key={title} className={index === 2 ? 'col-span-2 sm:col-span-1' : ''}>
              <div className="mb-3 h-5 w-5">{icon}</div>
              <h2 className="text-sm font-medium">{title}</h2>
              <p className="mt-2 max-w-[250px] text-xs leading-relaxed text-white/85">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
