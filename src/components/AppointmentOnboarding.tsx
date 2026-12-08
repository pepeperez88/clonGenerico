import React from 'react'

export default function AppointmentOnboarding() {
  return (
    <section id="appointment-onboarding" className="px-4 pb-16 pt-4 md:px-8 md:pb-20 md:pt-8">
      <div className="relative mx-auto flex min-h-[302px] max-w-[988px] items-center justify-center overflow-hidden rounded-[24px] bg-gradient-to-br from-[#2B4E8D] via-[#21396F] to-[#111A33] px-6 py-12 text-center text-white">
        <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full border border-white/20" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-8 top-32 h-64 w-64 rounded-full border border-white/20" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-12 -top-28 h-64 w-64 rounded-full border border-white/20" aria-hidden="true" />
        <div className="pointer-events-none absolute right-[-88px] -top-16 h-64 w-64 rounded-full border border-white/20" aria-hidden="true" />

        <div className="relative z-10 max-w-[420px]">
          <p className="text-xs font-semibold">Tagline</p>
          <h2 className="mt-5 text-4xl font-medium leading-tight md:text-[40px]">Agenda una cita</h2>
          <p className="mx-auto mt-5 max-w-[350px] text-xs leading-relaxed text-white/95 md:text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.<br />
            Suspendisse varius enim in eros elementum tristique.
          </p>
          <a href={sitePath('/contactanos')} className="mt-7 inline-flex h-9 items-center rounded-md bg-[#254582] px-3 text-xs font-medium text-white shadow-sm">
            Contacto
          </a>
        </div>
      </div>
    </section>
  )
}
import { sitePath } from '../utils/sitePath'
