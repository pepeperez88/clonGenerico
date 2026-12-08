import React, { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { sitePath } from '../utils/sitePath'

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
    imageSrc: sitePath('/assets/img/review_person.png'),
  },
  {
    stars: 4,
    quote: '"Duis cursus mi quis viverra ornare. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare lorem ipsum dolor."',
    name: 'Jane Doe',
    position: 'Directora, Clínica Salud',
    initial: 'J',
    imageSrc: sitePath('/assets/img/review_person.png'),
  },
  {
    stars: 5,
    quote: '"Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare. Lorem ipsum dolor sit amet consectetur adipiscing elit. Suspendisse varius enim in eros."',
    name: 'Carlos López',
    position: 'Paciente',
    initial: 'C',
    imageSrc: sitePath('/assets/img/review_person.png'),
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
        className="relative mx-auto flex min-h-0 w-full flex-col items-stretch gap-8 overflow-hidden rounded-[20px] p-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)] sm:p-8 lg:min-h-[734px] lg:flex-row lg:items-start lg:gap-7 lg:rounded-[32px] lg:px-16 lg:pb-[72px] lg:pt-28"
        style={{ background: 'linear-gradient(180deg, #6181D2 0%, #4064BC 100%)' }}
      >
        <div
          className="flex w-full shrink-0 flex-col items-start justify-start text-[#F7FAFF] lg:w-[28%] lg:min-w-[220px]"
        >
          <h3 className="m-0 text-[26px] font-medium leading-[1.1] lg:text-[clamp(2rem,2vw,3rem)]">
            Pacientes que
            <br />
            cambiaron sus vidas
          </h3>

          <p className="mb-5 mt-4 max-w-[260px] text-sm leading-6 text-[#EFF6FF] lg:my-6 lg:text-base">
            Escucha lo que nuestros pacientes tienen que decir sobre nosotros
          </p>

          <button
            type="button"
            className="cursor-pointer rounded-[10px] border border-white/80 bg-transparent px-4 py-2.5 text-sm font-medium leading-6 text-[#F7FAFF] transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:px-[18px] lg:text-base"
          >
            Ver Más Testimonios
          </button>
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-center">
          <div ref={emblaRef} className="w-full overflow-hidden">
            <div className="flex items-stretch gap-4 md:gap-5">
              {Array.from({ length: TESTIMONIALS.length * 2 }, (_, i) => {
                const t      = TESTIMONIALS[i % TESTIMONIALS.length]
                const isText = i % 2 === 0
                return isText ? (
                  <div
                    key={i}
                    className="flex min-h-[420px] min-w-0 shrink-0 basis-[82%] flex-col rounded-lg bg-white/[0.88] p-5 shadow-[0_18px_38px_rgba(30,49,90,0.18)] lg:h-[470px] lg:basis-[390px] lg:p-8"
                  >
                    <div className="flex gap-1.5 text-2xl text-[#396DAC]">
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
                    <p className="mb-5 mt-4 flex-1 text-sm leading-relaxed text-[#1F2937] md:text-[15px]">{t.quote}</p>
                    <div className="mt-auto flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#E7EAF0_0%,#D9DFE8_100%)] text-lg font-bold text-[#425271]">
                        {t.initial}
                      </div>
                      <div>
                        <div className="text-sm font-semibold leading-tight text-[#1F2937] md:text-base">{t.name}</div>
                        <div className="text-xs text-[#4B5563]">{t.position}</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    key={i}
                    className="relative h-[420px] min-w-0 basis-[82%] shrink-0 overflow-hidden rounded-lg bg-[linear-gradient(145deg,#dce3ec_0%,#a7bbd1_100%)] shadow-[0_18px_38px_rgba(30,49,90,0.15)] lg:h-[470px] lg:basis-[390px]"
                  >
                    <img src={t.imageSrc} alt={t.name} className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute bottom-6 left-5 text-white md:left-7">
                      <div className="text-lg font-bold leading-tight">{t.name}</div>
                      <div className="mt-1 text-sm leading-[1.3]">{t.position}</div>
                      <div className="mt-2 flex gap-1 text-[#396DAC]" aria-label={`${t.stars} de 5 estrellas`}>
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
                    <div className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F7FAFF] shadow-[0_8px_24px_rgba(24,39,75,0.18)] md:h-14 md:w-14">
                      <div className="ml-1 h-0 w-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-[#5E7BB4]" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-6 flex gap-4 self-start md:mt-7">
            <button type="button" aria-label="Testimonio anterior" onClick={scrollPrev} className="flex h-10 w-10 cursor-pointer items-center justify-center border-0 bg-transparent p-0 md:h-12 md:w-12">
              <img src={sitePath('/assets/icons/left_arrow.svg')} alt="" className="h-10 w-10 md:h-12 md:w-12" />
            </button>
            <button type="button" aria-label="Siguiente testimonio" onClick={scrollNext} className="flex h-10 w-10 cursor-pointer items-center justify-center border-0 bg-transparent p-0 md:h-12 md:w-12">
              <img src={sitePath('/assets/icons/right_arrow.svg')} alt="" className="h-10 w-10 md:h-12 md:w-12" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}










