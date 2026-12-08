import React from 'react'
import { sitePath } from '../utils/sitePath'

type SpecialtyColumn = {
  number: string
  heading: string
  items: string[]
}

type SpecialtySectionProps = {
  title: string
  subtitle: string
  variant: 'thoracic' | 'vascular' | 'cardiac' | 'specialized'
  taglines?: string[]
  columns: SpecialtyColumn[]
}

export default function SpecialtySection({
  title,
  subtitle,
  variant,
  taglines = ['Tagline', 'Tagline', 'Tagline'],
  columns,
}: SpecialtySectionProps) {
  const isVascular = variant === 'vascular'
  const isCardiac = variant === 'cardiac'
  const isSpecialized = variant === 'specialized'
  const isParagraphList = isVascular || isCardiac || isSpecialized

  return (
    <section className="mx-auto mt-8 w-full max-w-[1312px] px-4 sm:px-6 lg:px-8">
      <div
        className="relative mx-auto flex min-h-[260px] items-center overflow-hidden rounded-[24px] px-6 py-7 sm:min-h-[300px] sm:px-8 md:min-h-[400px] md:rounded-[48px] md:px-12 md:py-10"
        style={{
          width: '100%',
          background: 'linear-gradient(90deg, #D4E3FF 0%, #D8E7FF 38%, #D4E3FF 100%)',
          backgroundImage: 'linear-gradient(90deg, #D4E3FF 0%, #D8E7FF 38%, #D4E3FF 100%), linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 100%)',
          backgroundBlendMode: 'normal, screen',
          boxShadow: 'inset 0 0 0 1px rgba(35, 59, 119, 0.1)',
        }}
      >
        <div className="relative z-10 flex w-[55%] flex-col justify-center md:w-[52%]">
          <h3 className="max-w-[420px] text-[26px] font-semibold leading-[1.1] text-[#233B77] md:text-[clamp(2rem,2vw,3.1rem)]">
            {title}
          </h3>

          <div className="mt-4 md:mt-5">
            <a
              href="#"
              className="inline-flex items-center text-xs text-[#233B77] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3159af] md:text-sm"
            >
              Solicita una consulta
              <img src={sitePath('/assets/icons/chevron-right.svg')} alt="" aria-hidden="true" className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>

        <div
          className="absolute inset-y-0 right-0 flex w-[44%] items-center justify-center opacity-40 md:w-[48%] md:opacity-[0.68]"
          style={{
            height: '100%',
          }}
        >
          <img
            src={
              isVascular
                ? sitePath('/assets/svg/hematology.svg')
                : isCardiac
                  ? sitePath('/assets/svg/heart.svg')
                  : isSpecialized
                    ? sitePath('/assets/svg/shield.svg')
                    : sitePath('/assets/svg/rib_cage.svg')
            }
            alt={title}
            style={{
              display: 'block',
              height: '100%',
              width: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
              pointerEvents: 'none',
              transform: isVascular ? 'scale(1.05)' : isCardiac ? 'scale(1.08)' : isSpecialized ? 'scale(1.04)' : 'none',
            }}
          />
        </div>
      </div>

      <div className="mt-8">
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          {taglines.map((tagline, index) => (
            <div
              key={`${tagline}-${index}`}
              className="flex h-[23px] items-center justify-center rounded-[21px] bg-[#ECECEC] px-2"
            >
              <span
                style={{
                  fontWeight: 500,
                  fontSize: 14,
                  lineHeight: '150%',
                  textAlign: 'center',
                  backgroundImage: 'linear-gradient(180deg, #0F172B 0%, #233B77 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
                className="text-xs md:text-sm"
              >
                {tagline}
              </span>
            </div>
          ))}
        </div>

        <h2
          className="mb-6 max-w-[470px] text-2xl font-medium leading-[1.3] text-[#0F172B] md:text-[32px]"
        >
          {subtitle}
        </h2>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((col) => (
            <div key={col.number} className="min-w-0">
              <div style={{ marginBottom: 12 }}>
                <div
                  style={{
                    color: '#233B77',
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                  }}
                >
                  {col.number}
                </div>
                <div style={{ width: '100%', borderTop: '1.5px solid #DDDDDD', height: 0, marginTop: 8 }} />
              </div>

              <h4
                className="mb-2 text-base font-medium leading-[150%] text-[#0F172B] md:text-lg"
              >
                {col.heading}
              </h4>

              {isParagraphList ? (
                <div className="text-sm leading-6 text-black md:text-base">
                  {col.items.map((item, index) => (
                    <p
                      key={`${col.number}-${index}`}
                      style={{
                        margin: 0,
                        marginBottom: index === col.items.length - 1 ? 0 : 6,
                      }}
                    >
                      {item}
                    </p>
                  ))}
                </div>
              ) : (
                <ul className="list-outside list-disc pl-[18px] text-sm leading-6 text-black md:text-base">
                  {col.items.map((item, index) => (
                    <li
                      key={`${col.number}-${index}`}
                      style={{
                        marginBottom: index === col.items.length - 1 ? 0 : 6,
                      }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
