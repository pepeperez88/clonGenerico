import React from 'react'
import EducationResourcesBrowser from '../../components/EducationResourcesBrowser'
import UpcomingEvents from '../../components/UpcomingEvents'

export default function Courses() {
  return (
    <section className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-[1184px]">
        <header className="mx-auto max-w-[720px] text-center">
          <p className="mx-auto w-fit rounded-full bg-[#0f172b] px-3 py-1 text-[10px] font-medium text-white">
            Recursos
          </p>
          <h1 className="mt-3 text-3xl font-medium leading-tight tracking-[-0.03em] text-[#17243b] sm:text-4xl">
            Recursos <span className="text-[#2865a8]">Educativos</span>
          </h1>
          <p className="mx-auto mt-3 max-w-[700px] text-xs leading-relaxed text-[#111827] sm:text-sm">
            Compartimos recursos educativos y materiales de referencia sobre cirugía cardiovascular para pacientes, profesionales y estudiantes. Nuestra misión es que el conocimiento circule, se entienda y se aplique con criterio y claridad.
          </p>
        </header>

      </div>
      <EducationResourcesBrowser />
      <UpcomingEvents />
    </section>
  )
}
