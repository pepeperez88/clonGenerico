export default function FirstServices() {
  const services = [
    { title: 'Cirugía Torácica', icon: '/assets/icons/torax-icon.svg' },
    { title: 'Cirugía Vascular Periférica', icon: '/assets/icons/vascular-icon.svg' },
    { title: 'Cirugía Cardíaca', icon: '/assets/icons/corazon-icon.svg' },
    { title: 'Otros Servicios Especializados', icon: '/assets/icons/escudo-icon.svg' },
  ]

  return (
    <section id="services-hero">
      <div className="w-full bg-[url('/assets/doctores_servicios.svg')] bg-cover bg-center bg-no-repeat">
        <div className="w-full h-[360px] md:h-[420px] lg:h-[483px]" />
      </div>

      <div style={{ background: 'linear-gradient(180deg, #F9F8F6 0%, #F8F8FA 100%)' }} className="w-full">
        <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-semibold">Categorías</h2>

          <div style={{ width: 417 }}>
            <label htmlFor="services-search" className="sr-only">Buscar</label>
            <div className="relative">
              <input
                id="services-search"
                type="search"
                placeholder="Buscar"
                className="text-[16px] leading-[150%] placeholder-[#0000004D]"
                style={{
                  width: 417,
                  height: 48,
                  borderRadius: 24,
                  border: '1px solid #233B77',
                  background: 'transparent',
                  padding: '8px 12px',
                  paddingLeft: 44,
                  fontFamily: 'SF Pro Display, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
                  fontWeight: 400,
                  color: '#0F172B',
                  outline: 'none',
                }}
              />
              <img src="/assets/icons/search.svg" alt="buscar" className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div key={s.title} className="rounded-lg bg-white shadow-md p-6 flex flex-col justify-between border">
              <div>
                <div className="w-14 h-14 rounded-md bg-gray-50 flex items-center justify-center mb-4">
                  <img src={s.icon} alt={`${s.title} icon`} className="w-12 h-12" width={48} height={48} />
                </div>
                <h3
                  className="mb-2"
                  style={{
                    fontFamily: 'SF Pro Display, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
                    fontWeight: 500,
                    fontSize: '24px',
                    lineHeight: '140%',
                    letterSpacing: '0%',
                    backgroundImage: 'linear-gradient(180deg, #0F172B 0%, #233B77 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {s.title}
                </h3>
              </div>

              <div className="mt-4">
                <a
                  href="#"
                  className="inline-flex items-center rounded-md px-4 py-2 text-white"
                  style={{
                    color: '#233B77',
                    fontFamily: 'SF Pro Display, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '150%',
                    letterSpacing: '0%',
                  }}
                >
                  <span>Saber más</span>
                  <img src="/assets/icons/chevron-right.svg" alt="chevron" className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  )
}
