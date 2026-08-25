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

const specializedColumns = [
  {
    number: '01',
    heading: '',
    items: ['Corrección de Aneurisma de la aorta Torácica y/o Abdominal, técnica abierta o endovascular.'],
  },
  {
    number: '02',
    heading: '',
    items: ['Procedimiento Híbridos sobre la arteria aorta torácica y/o Abdominal.'],
  },
  {
    number: '03',
    heading: '',
    items: ['Cirugía de revascularización de miembros superiores y /o inferiores (Puentes femoropoplíteos, puentes subclavios-carotideos).'],
  },
  {
    number: '04',
    heading: '',
    items: ['Cirugía de las arterias carótidas.'],
  },
  {
    number: '05',
    heading: '',
    items: ['Resección de tumores vasculares.'],
  },
  {
    number: '06',
    heading: '',
    items: ['Embolectomías periféricas guiadas por ecocardiografía y/o fluoroscopia con catéter de fogarty.'],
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

      <SpecialtySection
        title="Otros Servicios Especializados"
        subtitle="Procedimiento sobre la arteria aorta y sus ramas"
        accent="e"
        variant="specialized"
        taglines={['Tagline', 'Tagline', 'Tagline']}
        columns={specializedColumns}
      />
    </div>
  )
}

