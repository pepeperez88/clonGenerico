import React from 'react'
import Hero from '../../components/Hero'
import About from '../../components/About'
import Schedule from '../../components/Schedule'
import FeaturedSurgeon from '../../components/FeaturedSurgeon'
import Testimonials from '../../components/Testimonials'
import FAQ from '../../components/FAQ'
import MedicalCenter from '../../components/MedicalCenter'
import Resources from '../../components/Resources'
import UpcomingEvents from '../../components/UpcomingEvents'
import AppointmentOnboarding from '../../components/AppointmentOnboarding'

export default function Home() {
  return (
    <>
      <Hero />
  <About />
  <Schedule />
  <FeaturedSurgeon />
  <Testimonials />
      <FAQ />
      <MedicalCenter />
      <Resources />
        <UpcomingEvents />
      <AppointmentOnboarding />
    </>
  )
}
