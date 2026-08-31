import { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'

interface Testimonial {
  stars: number
  quote: string
  name: string
  position: string
  initial: string
  imageSrc: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    stars: 5,
    quote: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, em ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare"',
    name: 'Name Surname',
    position: 'Position, Company name',
    initial: 'N',
    imageSrc: '/assets/img/review_person.png',
  },
  {
    stars: 4,
    quote: '"Duis cursus mi quis viverra ornare. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare lorem ipsum dolor."',
    name: 'Jane Doe',
    position: 'Directora, Cl├¡nica Salud',
    initial: 'J',
    imageSrc: '/assets/img/review_person.png',
  },
  {
    stars: 5,
    quote: '"Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare. Lorem ipsum dolor sit amet consectetur adipiscing elit. Suspendisse varius enim in eros."',
    name: 'Carlos López',
    position: 'Paciente',
    initial: 'C',
    imageSrc: '/assets/img/review_person.png',
  },
]

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' })

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  const stars = Array.from({ length: 5 })

  return (
    <section
      className="mx-auto mt-8 w-full max-w-[1312px] px-4"
      aria-label="Testimonios de pacientes"
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 734,
          borderRadius: 32,
          background: 'linear-gradient(180deg, #6181D2 0%, #4064BC 100%)',
          padding: '112px 64px 72px 64px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: 28,
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.15)',
          overflow: 'hidden',
        }}
      >
        {/* Static left panel */}
        <div
          style={{
            width: '28%',
            minWidth: 220,
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'flex-start',
            color: '#F7FAFF',
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: 'clamp(2rem, 2vw, 3rem)',
              lineHeight: 1.1,
              fontWeight: 500,
              color: '#F7FAFF',
            }}
          >
            Pacientes que
            <br />
            cambiaron sus vidas
          </h3>

          <p
            style={{
              margin: '24px 0 20px',
              color: '#EFF6FF',
              fontSize: 16,
              lineHeight: '150%',
              maxWidth: 260,
            }}
          >
            Escucha lo que nuestros pacientes tienen que decir sobre nosotros
          </p>

          <button
            type="button"
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.8)',
              color: '#F7FAFF',
              borderRadius: 10,
              padding: '12px 18px',
              fontSize: 16,
              lineHeight: '150%',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            Ver Más Testimonios
          </button>
        </div>

        {/* Carousel column */}
        <div
          style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          {/* Embla viewport ÔÇö 2N individual slides: i%2===0 ÔåÆ text card, odd ÔåÆ image card */}
          <div ref={emblaRef} style={{ width: '100%', overflow: 'hidden' }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'stretch' }}>
              {Array.from({ length: TESTIMONIALS.length * 2 }, (_, i) => {
                const t      = TESTIMONIALS[i % TESTIMONIALS.length]
                const isText = i % 2 === 0
                return isText ? (
                  <div
                    key={i}
                    style={{ flex: '0 0 390px', minWidth: 0, height: 470, borderRadius: 8, background: 'rgba(255,255,255,0.88)', boxShadow: '0 18px 38px rgba(30,49,90,0.18)', padding: '32px', display: 'flex', flexDirection: 'column' }}
                  >
                    <div style={{ display: 'flex', gap: 6, color: '#F7C74A', fontSize: 24 }}>
                      {stars.map((_, si) => (
                        <span key={si} style={{ opacity: si < t.stars ? 1 : 0.3 }}>Ôÿà</span>
                      ))}
                    </div>
                    <p style={{ margin: '16px 0 20px', color: '#1F2937', fontSize: 15, lineHeight: 1.6, fontWeight: 400, flex: 1 }}>{t.quote}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 'auto' }}>
                      <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg,#E7EAF0 0%,#D9DFE8 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#425271', fontSize: 18, fontWeight: 700, flexShrink: 0 }}>
                        {t.initial}
                      </div>
                      <div>
                        <div style={{ color: '#1F2937', fontSize: 16, fontWeight: 600, lineHeight: 1.2 }}>{t.name}</div>
                        <div style={{ color: '#4B5563', fontSize: 13 }}>{t.position}</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    key={i}
                    style={{ position: 'relative', flex: '0 0 390px', minWidth: 0, height: 470, borderRadius: 8, overflow: 'hidden', boxShadow: '0 18px 38px rgba(30,49,90,0.15)', background: 'linear-gradient(145deg,#dce3ec 0%,#a7bbd1 100%)' }}
                  >
                    <img src={t.imageSrc} alt={t.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', right: 16, bottom: 16, width: 56, height: 56, borderRadius: '50%', background: '#F7FAFF', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(24,39,75,0.18)' }}>
                      <div style={{ width: 0, height: 0, borderTop: '9px solid transparent', borderBottom: '9px solid transparent', borderLeft: '15px solid #5E7BB4', marginLeft: 5 }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Navigation arrows */}
          <div style={{ display: 'flex', gap: 16, marginTop: 28, alignSelf: 'flex-start' }}>
            <button type="button" aria-label="Testimonio anterior" onClick={scrollPrev} style={{ width: 48, height: 48, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, background: 'none', border: 'none' }}>
              <img src="/assets/icons/left_arrow.svg" alt="" style={{ width: 48, height: 48 }} />
            </button>
            <button type="button" aria-label="Siguiente testimonio" onClick={scrollNext} style={{ width: 48, height: 48, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, background: 'none', border: 'none' }}>
              <img src="/assets/icons/right_arrow.svg" alt="" style={{ width: 48, height: 48 }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}










