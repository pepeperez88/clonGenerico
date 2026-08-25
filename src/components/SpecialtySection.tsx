type SpecialtyColumn = {
  number: string
  heading: string
  items: string[]
}

type SpecialtySectionProps = {
  title: string
  subtitle: string
  accent: string
  variant: 'thoracic' | 'vascular' | 'cardiac' | 'specialized'
  taglines?: string[]
  columns: SpecialtyColumn[]
}

export default function SpecialtySection({
  title,
  subtitle,
  accent,
  variant,
  taglines = ['Tagline', 'Tagline', 'Tagline'],
  columns,
}: SpecialtySectionProps) {
  const isVascular = variant === 'vascular'
  const isCardiac = variant === 'cardiac'
  const isSpecialized = variant === 'specialized'
  const isParagraphList = isVascular || isCardiac || isSpecialized

  return (
    <section className="mx-auto mt-8 w-full max-w-[1312px] px-4">
      <div
        className="relative mx-auto overflow-hidden"
        style={{
          width: '100%',
          height: 400,
          borderRadius: 48,
          paddingTop: 40,
          paddingRight: 48,
          paddingBottom: 40,
          paddingLeft: 48,
          gap: 10,
          background: 'linear-gradient(90deg, #D4E3FF 0%, #D8E7FF 38%, #D4E3FF 100%)',
          backgroundImage: 'linear-gradient(90deg, #D4E3FF 0%, #D8E7FF 38%, #D4E3FF 100%), linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 100%)',
          backgroundBlendMode: 'normal, screen',
          boxShadow: 'inset 0 0 0 1px rgba(35, 59, 119, 0.1)',
        }}
      >
        <div className="relative z-10 flex h-full flex-col justify-start">
          <h3
            className="font-semibold"
            style={{
              margin: 0,
              color: '#233B77',
              fontSize: 'clamp(2rem, 2vw, 3.1rem)',
              lineHeight: 1.1,
              maxWidth: 420,
            }}
          >
            {title}
          </h3>

          <div className="mt-5">
            <a
              href="#"
              className="inline-flex items-center text-sm"
              style={{ color: '#233B77' }}
            >
              Solicita una consulta
              <img src="/assets/icons/chevron-right.svg" alt="chevron" className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>

        <div
          className="absolute inset-y-0 right-0 flex items-center justify-center"
          style={{
            width: '48%',
            height: '100%',
            opacity: 0.68,
          }}
        >
          <img
            src={
              isVascular
                ? '/assets/svg/hematology.svg'
                : isCardiac
                  ? '/assets/svg/heart.svg'
                  : isSpecialized
                    ? '/assets/svg/shield.svg'
                    : '/assets/svg/rib_cage.svg'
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
              className="rounded-[21px] px-2"
              style={{
                height: 23,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#ECECEC',
              }}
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
              >
                {tagline}
              </span>
            </div>
          ))}
        </div>

        <h2
          style={{
            fontWeight: 500,
            fontSize: 32,
            lineHeight: '130%',
            color: '#0F172B',
            marginBottom: 24,
            maxWidth: 470,
          }}
        >
          {subtitle}
        </h2>

        <div className="flex flex-wrap -mx-4" style={{ rowGap: 40 }}>
          {columns.map((col) => (
            <div key={col.number} className="px-4 w-full sm:w-1/2 lg:w-1/4">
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
                style={{
                  fontWeight: 500,
                  fontSize: 18,
                  lineHeight: '150%',
                  color: '#0F172B',
                  marginBottom: 8,
                }}
              >
                {col.heading}
              </h4>

              {isParagraphList ? (
                <div style={{ margin: 0, color: '#000000', fontFamily: 'SF Pro Display, ui-sans-serif, system-ui, sans-serif', fontWeight: 400, fontSize: 16, lineHeight: '150%', letterSpacing: '0%' }}>
                  {col.items.map((item, index) => (
                    <p
                      key={`${col.number}-${index}`}
                      style={{
                        margin: 0,
                        marginBottom: index === col.items.length - 1 ? 0 : 6,
                        fontFamily: 'SF Pro Display, ui-sans-serif, system-ui, sans-serif',
                        fontWeight: 400,
                        fontSize: 16,
                        lineHeight: '150%',
                        letterSpacing: '0%',
                        color: '#000000',
                      }}
                    >
                      {item}
                    </p>
                  ))}
                </div>
              ) : (
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: 18,
                    color: '#000000',
                    fontFamily: 'SF Pro Display, ui-sans-serif, system-ui, sans-serif',
                    fontWeight: 400,
                    fontSize: 16,
                    lineHeight: '150%',
                    letterSpacing: '0%',
                    listStyleType: 'disc',
                    listStylePosition: 'outside',
                  }}
                >
                  {col.items.map((item, index) => (
                    <li
                      key={`${col.number}-${index}`}
                      style={{
                        marginBottom: index === col.items.length - 1 ? 0 : 6,
                        color: '#000000',
                        fontFamily: 'SF Pro Display, ui-sans-serif, system-ui, sans-serif',
                        fontWeight: 400,
                        fontSize: 16,
                        lineHeight: '150%',
                        letterSpacing: '0%',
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
