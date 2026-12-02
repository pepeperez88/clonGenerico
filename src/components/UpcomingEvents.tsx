import eventImage from '../assets/tension.jpg'

type EventCard = {
  title: string
  description: string
}

const events: EventCard[] = [
  {
    title: 'Jornada de actualización cardiovascular',
    description: 'Encuentro académico para compartir experiencias y avances en cirugía cardiovascular.',
  },
  {
    title: 'Congreso de innovación médica',
    description: 'Un espacio para conocer nuevas perspectivas y soluciones para la atención del paciente.',
  },
]

export default function UpcomingEvents() {
  return (
    <section id="upcoming-events" className="w-full bg-white px-4 py-16 md:px-11 md:py-20">
      <div className="mx-auto max-w-[944px]">
        <header className="text-center">
          <h2 className="text-3xl font-medium leading-tight text-[#3C70B2] md:text-4xl">Próximos Eventos</h2>
          <p className="mt-5 text-xs text-[#080808] md:text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </header>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {events.map((event) => (
            <article key={event.title} className="flex min-h-[241px] overflow-hidden rounded-md bg-white shadow-[0_5px_16px_rgba(15,23,43,0.1)]">
              <img src={eventImage} alt="" className="h-[241px] w-1/2 shrink-0 object-cover" />
              <div className="flex min-w-0 flex-1 flex-col justify-center p-4 md:p-5">
                <h3 className="text-base font-medium leading-snug text-[#080808] md:text-lg">{event.title}</h3>
                <p className="mt-3 text-[11px] leading-relaxed text-[#080808] md:text-xs">{event.description}</p>
                <a href="/contactanos" className="mt-5 inline-flex items-center text-[11px] font-medium text-[#080808] md:text-xs">
                  Ver evento <span className="ml-2 text-lg leading-none" aria-hidden="true">›</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <a href="#upcoming-events" className="inline-flex h-9 items-center rounded-md bg-[#253F7D] px-3 text-[11px] font-medium text-white">Ver Todos Los Eventos</a>
        </div>
      </div>
    </section>
  )
}