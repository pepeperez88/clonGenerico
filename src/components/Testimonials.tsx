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
    position: 'Directora, Clínica Salud',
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
                    <div style={{ display: 'flex', gap: 6, color: '#396DAC', fontSize: 24 }}>
                      {stars.map((_, si) => (
                        <svg
                          key={si}
                          width="20"
                          height="19"
                          viewBox="0 0 20 19"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          style={{ opacity: si < t.stars ? 1 : 0.3 }}
                        >
                          <path
                            d="M9.07088 0.612343C9.41462 -0.204115 10.5854 -0.204114 10.9291 0.612346L12.9579 5.43123C13.1029 5.77543 13.4306 6.01061 13.8067 6.0404L19.0727 6.45748C19.9649 6.52814 20.3267 7.62813 19.6469 8.2034L15.6348 11.5987C15.3482 11.8412 15.223 12.2218 15.3106 12.5843L16.5363 17.661C16.744 18.5211 15.7969 19.201 15.033 18.7401L10.5245 16.0196C10.2025 15.8252 9.7975 15.8252 9.47548 16.0196L4.96699 18.7401C4.20311 19.201 3.25596 18.5211 3.46363 17.661L4.68942 12.5843C4.77698 12.2218 4.65182 11.8412 4.36526 11.5987L0.353062 8.2034C-0.326718 7.62813 0.0350679 6.52814 0.927291 6.45748L6.19336 6.0404C6.5695 6.01061 6.89716 5.77543 7.04207 5.43123L9.07088 0.612343Z"
                            fill="currentColor"
                          />
                        </svg>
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
                    <div style={{ position: 'absolute', left: 28, bottom: 24, color: '#FFFFFF' }}>
                      <div style={{ fontSize: 18, lineHeight: 1.2, fontWeight: 700 }}>{t.name}</div>
                      <div style={{ marginTop: 4, fontSize: 14, lineHeight: 1.3, fontWeight: 400 }}>{t.position}</div>
                      <div style={{ display: 'flex', gap: 4, marginTop: 8, color: '#396DAC' }} aria-label={`${t.stars} de 5 estrellas`}>
                        {stars.map((_, starIndex) => (
                          <svg
                            key={starIndex}
                            width="16"
                            height="16"
                            viewBox="0 0 20 19"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{ opacity: starIndex < t.stars ? 1 : 0.3 }}
                          >
                            <path
                              d="M9.07088 0.612343C9.41462 -0.204115 10.5854 -0.204114 10.9291 0.612346L12.9579 5.43123C13.1029 5.77543 13.4306 6.01061 13.8067 6.0404L19.0727 6.45748C19.9649 6.52814 20.3267 7.62813 19.6469 8.2034L15.6348 11.5987C15.3482 11.8412 15.223 12.2218 15.3106 12.5843L16.5363 17.661C16.744 18.5211 15.7969 19.201 15.033 18.7401L10.5245 16.0196C10.2025 15.8252 9.7975 15.8252 9.47548 16.0196L4.96699 18.7401C4.20311 19.201 3.25596 18.5211 3.46363 17.661L4.68942 12.5843C4.77698 12.2218 4.65182 11.8412 4.36526 11.5987L0.353062 8.2034C-0.326718 7.62813 0.0350679 6.52814 0.927291 6.45748L6.19336 6.0404C6.5695 6.01061 6.89716 5.77543 7.04207 5.43123L9.07088 0.612343Z"
                              fill="currentColor"
                            />
                          </svg>
                        ))}
                      </div>
                    </div>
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










