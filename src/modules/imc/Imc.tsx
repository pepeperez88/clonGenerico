import { useState, type ReactNode } from 'react'
import './imc.css'
import { sitePath } from '../../utils/sitePath'

type Sex = 'male' | 'female'

type BmiResult = {
  value: number
  category: 'Bajo peso' | 'Peso normal' | 'Sobrepeso' | 'Obesidad'
  message: string
}

const bmiRanges: Record<BmiResult['category'], { range: string; color: string }> = {
  'Bajo peso': { range: 'Menos de 18.5', color: '#58B0E2' },
  'Peso normal': { range: '18.5 - 24.9', color: '#49B451' },
  Sobrepeso: { range: '25.0 - 29.9', color: '#F89729' },
  Obesidad: { range: '30 o más', color: '#CE2830' },
}

const healthTips = [
  {
    title: 'Aumenta tu organismo de forma balanceada',
    body: 'Consume más frutas, verduras, proteínas magras, granos integrales y reduce los alimentos ultraprocesados. Si tienes deficiencias, consulta a un profesional antes de hacer cambios importantes.',
    icon: 'nutrition',
  },
  {
    title: 'Mantente físicamente activo',
    body: 'Realiza actividad física de forma regular. Una caminata diaria, ejercicios de fuerza o una actividad que disfrutes puede ayudarte a cuidar tu peso y tu salud cardiovascular.',
    icon: 'heart',
  },
  {
    title: 'Bebe suficiente agua',
    body: 'Mantenerte hidratado favorece tu bienestar general y ayuda a que tu cuerpo funcione correctamente. Ajusta la cantidad de agua a tu nivel de actividad y a las indicaciones médicas.',
    icon: 'water',
  },
  {
    title: 'Controla el estrés y duerme adecuadamente',
    body: 'El estrés y el sueño insuficiente pueden afectar tus hábitos. Procura descansar y buscar momentos de pausa durante el día.',
    icon: 'sleep',
  },
]

const frequentlyAskedQuestions = [
  {
    question: '¿El IMC mide directamente la grasa corporal?',
    answer: 'No. El IMC relaciona el peso con la estatura, pero no distingue entre grasa, músculo y líquidos. Se utiliza como una referencia inicial, no como un diagnóstico completo.',
  },
  {
    question: '¿Mi IMC significa que tengo que cambiar mi alimentación?',
    answer: 'No necesariamente. La alimentación, la actividad física, los antecedentes familiares y otros indicadores deben evaluarse de forma conjunta con un profesional de la salud.',
  },
  {
    question: '¿Cómo afecta el IMC al resultado de una cirugía cardíaca?',
    answer: 'El equipo médico puede considerar el IMC junto con otros factores para planificar la atención. Solo una valoración clínica puede determinar su impacto en cada caso.',
  },
]

function getBmiResult(weight: number, height: number): BmiResult {
  const value = Number((weight / (height / 100) ** 2).toFixed(1))

  if (value < 18.5) {
    return {
      value,
      category: 'Bajo peso',
      message: 'Tu resultado está por debajo del rango recomendado. Una valoración profesional puede ayudarte a identificar si necesitas ajustar tu alimentación o realizar otros controles.',
    }
  }

  if (value < 25) {
    return {
      value,
      category: 'Peso normal',
      message: 'Tu resultado se encuentra dentro del rango considerado saludable para la mayoría de las personas adultas. Mantener hábitos equilibrados ayuda a cuidar este resultado.',
    }
  }

  if (value < 30) {
    return {
      value,
      category: 'Sobrepeso',
      message: 'Tu resultado se encuentra por encima del rango de referencia. Pequeños cambios sostenibles y una valoración médica pueden orientar el siguiente paso adecuado para ti.',
    }
  }

  return {
    value,
    category: 'Obesidad',
    message: 'Tu resultado está por encima del rango recomendado. Consulta con un profesional de la salud para recibir una evaluación completa y un plan personalizado.',
  }
}

export default function Imc() {
  const [sex, setSex] = useState<Sex>('male')
  const [height, setHeight] = useState(180)
  const [weight, setWeight] = useState(65)
  const [age, setAge] = useState(18)
  const [result, setResult] = useState<BmiResult | null>(null)
  const [openFaq, setOpenFaq] = useState(0)

  const updateHeight = (value: number) => setHeight(Math.min(220, Math.max(120, value)))
  const updateWeight = (value: number) => setWeight(Math.min(250, Math.max(30, value)))
  const updateAge = (value: number) => setAge(Math.min(100, Math.max(18, value)))

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setResult(getBmiResult(weight, height))
  }

  return (
    <div className="bg-white text-[#0f172b]">
      <section className="mx-auto w-full max-w-[1380px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10 lg:py-16">
        <div className="grid items-start gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8">
          <BmiIntro />

          <div className="min-w-0 rounded-lg bg-white p-5 sm:p-7 lg:p-0">
            {result ? (
              <BmiResultPanel result={result} onBack={() => setResult(null)} />
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col lg:min-h-[768px]">
                <fieldset>
                  <legend className="text-base font-normal text-black">1. Selecciona tu sexo</legend>
                  <div className="mt-4 grid grid-cols-2 gap-6">
                    <SexButton
                      active={sex === 'male'}
                      label="Hombre"
                      sex="male"
                      onSelect={() => setSex('male')}
                    />
                    <SexButton
                      active={sex === 'female'}
                      label="Mujer"
                      sex="female"
                      onSelect={() => setSex('female')}
                    />
                  </div>
                </fieldset>

                <div className="mt-8 sm:mt-10">
                  <label htmlFor="height" className="text-base font-normal text-black">2. Especifica tu estatura en cm</label>
                  <div className="relative mt-4 h-[180px] rounded-2xl bg-[#f3f4f6] px-[30px]">
                    <output htmlFor="height" className="absolute right-[30px] top-4 rounded-lg bg-white px-[9px] py-0.5 text-center text-[30px] font-medium leading-[1.2]">
                      <span className="bg-gradient-to-r from-[#0f172b] to-[#233b77] bg-clip-text text-transparent">{height} cm</span>
                    </output>
                    <input
                      id="height"
                      type="range"
                      min="120"
                      max="220"
                      value={height}
                      onChange={(event) => updateHeight(Number(event.target.value))}
                      className="imc-height-slider absolute left-[30px] top-1/2 w-[calc(100%-60px)] -translate-y-1/2"
                      style={{ backgroundImage: `linear-gradient(to right, #233b77 calc(${height - 120}% + ${12 - (height - 120) * 0.24}px), #e2e2e2 0)` }}
                    />
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-6 sm:mt-9">
                  <NumberControl
                    label="3. Especifica tu peso en kg"
                    unit="kg"
                    value={weight}
                    min={30}
                    max={250}
                    onChange={updateWeight}
                  />
                  <NumberControl
                    label="4. Especifica tu edad"
                    value={age}
                    min={18}
                    max={100}
                    onChange={updateAge}
                  />
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full rounded-[4px] bg-[#173b74] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#0f2e60] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173b74] focus-visible:ring-offset-2"
                >
                  Calcular IMC
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {result && (
        <>
          <HealthAdvice />
          <NextSteps />
          <BmiFaq openItem={openFaq} onToggle={setOpenFaq} />
        </>
      )}
    </div>
  )
}

function BmiIntro() {
  return (
    <article
      className="relative isolate flex min-h-[520px] overflow-hidden rounded-xl bg-[#396DAC] p-7 text-white sm:min-h-[560px] sm:p-10 lg:min-h-[620px] lg:p-12"
      style={{ backgroundImage: 'radial-gradient(50% 50% at 50% 50%, rgba(31, 115, 192, 0.4) 0%, rgba(15, 23, 43, 0) 100%)' }}
    >
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-44 -right-28 -z-10 h-[420px] w-[420px] rounded-full border border-white/10" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-10 -z-10 h-[300px] w-[300px] rounded-full border border-white/10" />
      <span aria-hidden="true" className="pointer-events-none absolute -left-28 top-20 -z-10 h-[360px] w-[360px] rounded-full border border-white/10" />
      <div className="flex w-full flex-col">
        <h1 className="max-w-[414px] text-[32px] font-medium leading-[1.2] sm:text-[40px]">
          Calculadora de Índice de Masa Corporal (IMC)
        </h1>
        <p className="mt-6 max-w-[480px] text-base font-normal leading-6 text-white">
          Utiliza esta herramienta para estimar tu IMC y conocer en qué rango se encuentra, según tu estatura y peso actual.
        </p>

        <div className="mt-auto pt-16">
          <p className="max-w-[480px] text-sm font-normal leading-[1.5] text-white">
            El IMC es una referencia clínica inicial. Esta calculadora está pensada para personas adultas y no reemplaza una evaluación médica personalizada.
          </p>
        </div>
      </div>
    </article>
  )
}

function SexButton({ active, label, sex, onSelect }: { active: boolean; label: string; sex: Sex; onSelect: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      className={`flex h-[160px] flex-col items-center justify-center gap-4 rounded-2xl bg-[#f6f7f9] p-8 text-lg font-medium leading-[1.4] text-[#9b9b9b] transition-colors hover:bg-[#edf0f4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233b77] ${active ? 'ring-2 ring-inset ring-[#233b77]' : ''}`}
    >
      <span className="text-[#233b77]"><SexIcon sex={sex} /></span>
      <span>{label}</span>
    </button>
  )
}

function AssetIcon({ src, fallback, className }: { src: string; fallback: ReactNode; className: string }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      {!loaded && fallback}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        onLoad={(event) => setLoaded(event.currentTarget.naturalWidth > 0)}
        className={`${className} ${loaded ? 'block' : 'absolute h-px w-px opacity-0'}`}
      />
    </span>
  )
}

function SexIcon({ sex }: { sex: Sex }) {
  const isMale = sex === 'male'

  return (
    <AssetIcon
      src={sitePath(`/assets/svg/${isMale ? 'masculine' : 'feminine'}.svg`)}
      className="h-10 w-10"
      fallback={isMale ? (
        <svg aria-hidden="true" viewBox="0 0 32 32" className="h-10 w-10">
          <circle cx="12" cy="20" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M17 15 26 6m-6 0h6v6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 32 32" className="h-10 w-10">
          <circle cx="16" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M16 19v9m-5-5h10" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )}
    />
  )
}

function NumberControl({ label, unit, value, min, max, onChange }: { label: string; unit?: string; value: number; min: number; max: number; onChange: (value: number) => void }) {
  return (
    <div className="min-w-0">
      <p className="min-h-12 text-base font-normal text-black sm:min-h-6">{label}</p>
      <div className="mt-4 flex h-[178px] flex-col items-center justify-center gap-6 rounded-2xl bg-[#f6f7f9] p-8 text-center">
        <div className="w-fit rounded-lg bg-white px-[9px] py-0.5 text-[30px] font-medium leading-[1.2]">
          <span className="bg-gradient-to-r from-[#0f172b] to-[#233b77] bg-clip-text text-transparent">{value}{unit && ` ${unit}`}</span>
        </div>
        <div className="flex justify-center gap-4">
          <button type="button" aria-label={`Disminuir ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-transparent transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233b77] disabled:cursor-not-allowed disabled:opacity-40">
            <img src={sitePath('/assets/svg/-.svg')} alt="" aria-hidden="true" className="h-10 w-10" />
          </button>
          <button type="button" aria-label={`Aumentar ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-transparent transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233b77] disabled:cursor-not-allowed disabled:opacity-40">
            <img src={sitePath('/assets/svg/+.svg')} alt="" aria-hidden="true" className="h-10 w-10" />
          </button>
        </div>
      </div>
    </div>
  )
}

function BmiResultPanel({ result, onBack }: { result: BmiResult; onBack: () => void }) {
  const range = bmiRanges[result.category]

  return (
    <div aria-live="polite" className="flex h-full flex-col">
      <button type="button" onClick={onBack} className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#173b74] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173b74]">
        <span aria-hidden="true">‹</span> Ir atrás
      </button>

      <h2 className="mt-7 bg-gradient-to-r from-[#0f172b] to-[#233b77] bg-clip-text text-[32px] font-medium leading-[1.2] text-transparent sm:text-[40px]">Resultados</h2>

      <div
        className="mt-6 flex h-40 flex-col items-center justify-center gap-2 rounded-2xl p-8 text-center"
        style={{ backgroundImage: 'linear-gradient(90deg, #F6F7F9 0%, rgba(57, 109, 172, 0.25) 100%)' }}
      >
        <strong className="block bg-gradient-to-r from-[#0f172b] to-[#233b77] bg-clip-text text-[40px] font-medium leading-[1.2] text-transparent">{result.value.toFixed(1)}</strong>
        <p className="text-base font-normal leading-6 text-black">Tu IMC está en la categoría de {result.category.toLowerCase()}.</p>
      </div>

      <div className="mt-7">
        <h3 className="text-2xl font-normal leading-[1.5] text-[#233b77]">Qué significa tu resultado</h3>
        <p className="mt-3 text-base font-normal leading-6 text-black">{result.message}</p>
      </div>

      <div className="mt-6">
        <h3 className="text-2xl font-normal leading-[1.5] text-[#233b77]">Rango correspondiente</h3>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-base leading-6">
          <span className="rounded-[4px] px-2 py-0.5 font-normal text-white opacity-90" style={{ backgroundColor: range.color }}>
            {result.category}
          </span>
          <span className="text-black">{range.range}</span>
        </div>
      </div>

      <p className="mt-auto pt-8 text-xs leading-5 text-[#6f7c91]">Este resultado es orientativo y no sustituye una valoración médica.</p>
    </div>
  )
}

function HealthAdvice() {
  return (
    <section className="mx-auto w-full max-w-[1380px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10">
      <h2 className="text-3xl font-medium text-[#111b2d] sm:text-4xl">Consejos para llevar un peso más saludable</h2>
      <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {healthTips.map((tip) => (
          <article key={tip.title} className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center text-[#2b6fa9]">
              <TipIcon kind={tip.icon} />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-medium leading-6 text-[#173b74]">{tip.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#42526d]">{tip.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function TipIcon({ kind }: { kind: string }) {
  const sources: Record<string, string> = {
    nutrition: 'orange.svg',
    heart: 'cardio_load.svg',
    water: 'water.svg',
    sleep: 'sentiment_calm.svg',
  }

  return (
    <AssetIcon
      src={sitePath(`/assets/svg/${sources[kind]}`)}
      className="h-12 w-12"
      fallback={(
        <svg aria-hidden="true" viewBox="0 0 32 32" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          {kind === 'nutrition' && <><path d="M16 26V13" /><path d="M16 17c-7 0-10-5-10-10 6 0 10 3 10 10Zm0-4c6 0 10-4 10-9-6 0-10 3-10 9Z" /></>}
          {kind === 'heart' && <path d="M27 12c0 7-11 14-11 14S5 19 5 12a6 6 0 0 1 11-3 6 6 0 0 1 11 3Z" />}
          {kind === 'water' && <path d="M16 4s8 9 8 15a8 8 0 1 1-16 0c0-6 8-15 8-15Z" />}
          {kind === 'sleep' && <><circle cx="16" cy="16" r="11" /><path d="m10 13 2-1 2 1m4 0 2-1 2 1M11 20c3 2.7 7 2.7 10 0" /></>}
        </svg>
      )}
    />
  )
}

function NextSteps() {
  return (
    <section className="bg-[#1d568f] text-white">
      <div className="mx-auto grid w-full max-w-[1380px] gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:px-10 lg:py-24">
        <div>
          <h2 className="max-w-lg text-3xl font-medium sm:text-4xl">Próximos pasos para cuidar tu salud</h2>
          <ul className="mt-9 space-y-6">
            {[
              'Agenda una consulta con un profesional de la salud antes de tomar decisiones sobre cambios importantes.',
              'Habla con tu médico sobre tus antecedentes personales y familiares, hábitos y objetivos.',
              'Usa este resultado como una referencia inicial dentro de una valoración más completa.',
            ].map((step) => (
              <li key={step} className="flex items-start gap-4 text-sm leading-6 text-white/90">
                <img src={sitePath('/assets/svg/check_circle.svg')} alt="" aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex aspect-[4/3] items-center justify-center rounded-md bg-white/95 p-10 text-[#d4dce7]">
          <svg aria-hidden="true" viewBox="0 0 120 90" className="w-32">
            <rect x="10" y="10" width="100" height="70" rx="8" fill="none" stroke="currentColor" strokeWidth="5" />
            <circle cx="78" cy="31" r="9" fill="currentColor" />
            <path d="m16 70 27-28 18 18 14-14 29 24H16Z" fill="currentColor" />
          </svg>
        </div>
      </div>
    </section>
  )
}

function BmiFaq({ openItem, onToggle }: { openItem: number; onToggle: (index: number) => void }) {
  return (
    <section className="mx-auto w-full max-w-[920px] px-4 py-20 text-center sm:px-6 sm:py-24">
      <h2 className="text-3xl font-medium text-[#111b2d] sm:text-4xl">Preguntas Frecuentes</h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#526078]">Respuestas generales sobre el uso de la calculadora de IMC.</p>

      <div className="mx-auto mt-12 max-w-[760px] space-y-4 text-left">
        {frequentlyAskedQuestions.map((item, index) => {
          const isOpen = openItem === index
          return (
            <article key={item.question} className="overflow-hidden rounded-md bg-[#f1f2f5]">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`bmi-faq-${index}`}
                onClick={() => onToggle(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left text-sm font-medium text-[#111b2d] sm:px-6"
              >
                <span>{item.question}</span>
                <img
                  src={sitePath('/assets/icons/arrow_up.svg')}
                  alt=""
                  aria-hidden="true"
                  className={`h-8 w-8 shrink-0 transition-transform ${isOpen ? '' : 'rotate-180'}`}
                />
              </button>
              {isOpen && <p id={`bmi-faq-${index}`} className="px-5 pb-5 text-sm leading-6 text-[#526078] sm:px-6">{item.answer}</p>}
            </article>
          )
        })}
      </div>

      <div className="mt-16">
        <h3 className="text-2xl font-medium text-[#111b2d]">¿Todavía tienes preguntas?</h3>
        <p className="mt-3 text-sm text-[#526078]">Nuestro equipo puede orientarte.</p>
        <a href="mailto:info@relumio.io" className="mt-6 inline-flex rounded-md bg-[#173b74] px-5 py-3 text-sm font-medium text-white hover:bg-[#0f2e60]">Contacto</a>
      </div>
    </section>
  )
}
