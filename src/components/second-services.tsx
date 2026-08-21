import SpecialtySection from './SpecialtySection'

const thoracicColumns = [
  {
    number: '01',
    heading: 'Procedimientos en las vías aéreas',
    items: [
      'Video-fibrobroncoscopia flexible diagnóstica.',
      'Video Broncoscopia rígida. Diagnostica Terapéutica.',
      'Mediastinoscopia. Biopsia de tumor y ganglios de mediastino.',
      'Cirugía sobre la tráquea.',
    ],
  },
  {
    number: '02',
    heading: 'Procedimientos sobre el pulmón',
    items: [
      'Video-Mini-toracotomía exploradora.',
      'Biopsia pulmonar.',
      'Cirugía oncológica pulmonar (segmentectomía, lobectomía y neumonectomía pulmonar).',
    ],
  },
  {
    number: '03',
    heading: 'Procedimientos sobre la pleura',
    items: [
      'Tratamiento del empiema torácico.',
      'Tratamiento del derrame pleural (drenaje y pleurodesis química).',
      'Tratamiento el Mesotelioma.',
    ],
  },
  {
    number: '04',
    heading: 'Procedimientos sobre la Pared Torácica y Diafragma',
    items: [
      'Reconstrucción de pared torácica (Pectus excavatum y Pectus carinatum).',
      'Resección de tumores de pared torácica con migración de colgajos miocutáneos.',
      'Toracoplastia.',
    ],
  },
]

const vascularColumns = [
  {
    number: '01',
    heading: '',
    items: [
      'Tratamiento médico: Enfermedades degenerativas de las arterias de los miembros inferiores, úlceras de las piernas, insuficiencia venosa.',
    ],
  },
  {
    number: '02',
    heading: '',
    items: [
      'Tratamiento quirúrgico: Cirugía de la aorta y de las enfermedades de la carótida, tratamiento quirúrgico de la insuficiencia venosa y fleboesclerosis (infiltración), ligadura endoscópica de las venas.',
    ],
  },
]

const cardiacColumns = [
  {
    number: '01',
    heading: '',
    items: ['Tratamiento quirúrgico: cirugía de las arterias coronarias (revascularización miocárdica) con y sin circulación extracorpórea.'],
  },
  {
    number: '02',
    heading: '',
    items: ['Tratamiento de la válvula aórtica y mitral (remplazos valvulares) y de las enfermedades congénitas del corazón en el niño, adolescente y adulto.'],
  },
  {
    number: '03',
    heading: '',
    items: ['Cirugía de la reparación de la válvula mitral, aórtica y tricúspidea (plastias valvulares).'],
  },
  {
    number: '04',
    heading: '',
    items: ['Cirugía de los aneurismas de la aorta torácica y abdominal así como sus procedimientos híbridos.'],
  },
]

export default function SecondServices() {
  return (
    <div className="pb-8">
      <SpecialtySection
        title="Cirugía Torácica"
        subtitle="Evaluación por especialistas en cirugía del tórax"
        accent="e"
        variant="thoracic"
        taglines={['Tagline', 'Tagline', 'Tagline']}
        columns={thoracicColumns}
      />

      <SpecialtySection
        title="Cirugía Vascular Periférica"
        subtitle="Evaluación por especialistas en cirugía vascular"
        accent="e"
        variant="vascular"
        taglines={['Tagline', 'Tagline', 'Tagline']}
        columns={vascularColumns}
      />

      <SpecialtySection
        title="Cirugía Cardíaca"
        subtitle="Evaluación por especialistas en cirugía cardiovascular"
        accent="e"
        variant="cardiac"
        taglines={['Tagline', 'Tagline', 'Tagline']}
        columns={cardiacColumns}
      />
    </div>
  )
}

