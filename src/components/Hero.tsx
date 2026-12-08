import { site } from '../content/site'
import { useEffect, useState } from 'react'
import { useTopBackground } from '../context/TopBackgroundContext'
import heroBottomBanner from '../assets/7.png'
import { sitePath } from '../utils/sitePath'

export default function Hero() {
  const h = site.hero
  const { setShowTopBackground } = useTopBackground()
  const [showEventPopup, setShowEventPopup] = useState(true)

  useEffect(() => {
    setShowTopBackground(true)
    return () => setShowTopBackground(false)
  }, [setShowTopBackground])

  return (
    <section className="relative w-full">
      <div className="relative w-full px-4 md:px-16 py-0 grid md:grid-cols-2 gap-10 items-center md:h-[700px]">
        <div className="max-w-2xl"> {/* Texto hacia la izquierda*/} 
          {/* <div className="relative max-w-6xl mx-auto px-4 py-0 grid md:grid-cols-2 gap-10 items-center md:h-[700px]">
        <div className='w-[808px]'></div> texto centrado */}
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">{h.title}</h1>
          {h.subtitle && <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{h.subtitle}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            {h.primary && (
              <a
                href={h.primary.href}
                className="inline-flex items-center justify-center w-[214px] h-[48px] rounded-md bg-[#233B77] text-white text-[16px] text-center"
              >
                {h.primary.label}
              </a>
            )}
            {h.secondary && (
              <a
                href={h.secondary.href}
                className="inline-flex items-center justify-center w-[174px] h-[48px] rounded-md border border-gray-300 dark:border-gray-700 text-[16px] text-center"
              >
                {h.secondary.label}
              </a>
            )}
          </div>
        </div>
        {/* <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30" /> */}

      </div>

      {showEventPopup && (
        <div className="hidden md:block absolute right-4 bottom-24 w-[307px] h-[296px] rounded-md border border-white/20 bg-black/40 backdrop-blur-sm p-4 text-left text-white z-20" style={{marginBottom: '33px'}}>
          <div className="flex items-start justify-end">
            <button
              type="button"
              onClick={() => setShowEventPopup(false)}
              aria-label="Cerrar"
              className="h-7 w-7 inline-flex items-center justify-center rounded-md bg-white/10 text-white/90 hover:text-white"
            >
              ×
            </button>
          </div>

          <div className="mt-2 h-[120px] w-full overflow-hidden rounded-md bg-white/10">
            <img
              src={sitePath('/assets/doctores_servicios.svg')}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
          </div>

          <p className="mt-3 text-sm font-semibold">Título del próximo evento</p>
          <p className="mt-2 text-xs text-white/80">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros
            elementum tristique.
          </p>
        </div>
      )}

      <img
        src={heroBottomBanner}
        alt=""
        aria-hidden="true"
        className="hidden md:block absolute bottom-0 left-0 w-full h-auto"
      />
    </section>
  )
}
