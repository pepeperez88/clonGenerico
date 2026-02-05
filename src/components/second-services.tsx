export default function SecondServices() {
  return (
    <div>
      {/* Top panel */}
      <div className="w-full mt-12">
        <div
          style={{ height: 400, borderRadius: 48, padding: '40px 16px' }}
          className="relative bg-[#D4E3FF] overflow-hidden max-w-6xl mx-auto"
        >
          <div className="h-full flex items-start">
            <div className="flex-1 max-w-full">
              <h3 className="text-[40px] font-semibold" style={{ color: '#233B77', margin: 0 }}>
                Cirugía Torácica
              </h3>

              

              <div className="mt-6">
                <a href="#" className="inline-flex items-center text-sm" style={{ color: '#233B77' }}>
                  Solicita una consulta
                  <img src="/assets/icons/chevron-right.svg" alt="chevron" className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          </div>

          <img
            src="/assets/icons/rib_cage.svg"
            alt="rib"
            style={{ position: 'absolute', right: 0, top: 0, height: 400, opacity: 0.6, pointerEvents: 'none' }}
          />
        </div>
      </div>

      {/* Below panel: taglines and 4-column content */}
      <div className="max-w-6xl mx-auto px-4 mt-8 mb-16">
        <div className="flex items-center gap-3 mb-6">
          {['Tagline', 'Tagline', 'Tagline'].map((t, i) => (
            <div
              key={i}
              className="bg-[#ECECEC] rounded-[21px] px-2"
              style={{ height: 23, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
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
                {t}
              </span>
            </div>
          ))}
        </div>

        <h2 style={{ fontWeight: 500, fontSize: 32, lineHeight: '130%', color: '#0F172B', marginBottom: 24 , maxWidth: 460 ,}}>
          Evaluación por especialistas en cirugía del tórax
        </h2>

        <div className="flex flex-wrap -mx-4">
          {[
            {
              num: '01',
              title: 'Procedimientos en las vías aéreas',
              items: [
                'Video-fibrobroncoscopia flexible diagnóstica.',
                'Video Broncoscopia rígida. Diagnostica Terapéutica.',
                'Mediastinoscopia. Biopsia de tumor y ganglios de mediastino.',
                'Cirugía sobre la tráquea.',
              ],
            },
            {
              num: '02',
              title: 'Procedimientos sobre el pulmón',
              items: [
                'Video-Mini-toracotomía exploradora.',
                'Biopsia pulmonar.',
                'Cirugía oncológica pulmonar (segmentectomía, lobectomía y neumonectomía pulmonar).',
              ],
            },
            {
              num: '03',
              title: 'Procedimientos sobre la pleura',
              items: [
                'Tratamiento del empiema torácico.',
                'Tratamiento del derrame pleural (drenaje y pleurodesis química).',
                'Tratamiento el Mesotelioma.',
              ],
            },
            {
              num: '04',
              title: 'Procedimientos sobre la Pared Torácica y Diafragma',
              items: [
                'Reconstrucción de pared torácica (Pectus excavatum y Pectus carinatum).',
                'Resección de tumores de pared torácica con migración de colgajos miocutáneos.',
                'Toracoplastia.',
              ],
            },
          ].map((col) => (
            <div key={col.num} className="px-4 w-full sm:w-1/2 lg:w-1/4">
              <div style={{ marginBottom: 12 }}>
                <div className="services-num">{col.num}</div>
                <div style={{ width: 230, borderTop: '1.5px solid #DDDDDD', height: 0, marginTop: 8 }} />
              </div>
              <h4 style={{ fontWeight: 500, fontSize: 18, lineHeight: '150%', color: '#0F172B', marginBottom: 8 }}>{col.title}</h4>
              <ul className="services-list">
                {col.items.map((it, idx) => (
                  <li key={idx} style={{ marginBottom: idx === col.items.length - 1 ? 0 : 6 }}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

