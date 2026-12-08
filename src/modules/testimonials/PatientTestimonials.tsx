import React from 'react'
import AppointmentOnboarding from '../../components/AppointmentOnboarding'
import PatientStoriesCarousel from '../../components/PatientStoriesCarousel'
import PatientStoriesWall from '../../components/PatientStoriesWall'
import Resources from '../../components/Resources'
import Statistics from '../../components/Statistics'
import testimonialsHero from '../../assets/testimonio.svg'

const testimonialStatistics = [
  { value: '95%', description: 'Complete customer satisfaction' },
  { value: '10+', description: 'Innovation and valuable insight' },
  { value: '$10m', description: 'Highly efficient financial strategies' },
  { value: '50m', description: 'Users worldwide providing them with' },
]

export default function PatientTestimonials() {
  return (
    <>
      <section aria-label="Testimonios de pacientes" className="w-full bg-white">
        <img
          src={testimonialsHero}
          alt="Testimonios: historias reales de personas que atravesaron procedimientos complejos con el acompañamiento de un equipo médico comprometido, humano y altamente especializado."
          className="block h-auto w-full"
        />
      </section>
      <Statistics items={testimonialStatistics} />
      <PatientStoriesCarousel />
      <PatientStoriesWall />
      <Resources />
      <AppointmentOnboarding />
    </>
  )
}
