import { useRef, type PointerEvent as ReactPointerEvent } from 'react'
import { site } from '../content/site'
import { sitePath } from '../utils/sitePath'
import rootImage from '../assets/root.png'
import heartImage from '../assets/corazao.png'
import diamondShineImage from '../assets/diamond_shine.png'
import trackpadInputImage from '../assets/trackpad_input.png'
import cardiologyImage from '../assets/cardiology.png'
import trophyImage from '../assets/trophy.png'

export default function About() {
  const a = site.about
  const tiltRef = useRef<HTMLDivElement | null>(null)
  const tiltRafRef = useRef<number | null>(null)
  const tiltHoveringRef = useRef(false)
  const tiltTargetRef = useRef({ rx: 0, ry: 0 })
  const tiltCurrentRef = useRef({ rx: 0, ry: 0 })
  if (!a) return null

  const startTiltLoop = () => {
    if (tiltRafRef.current != null) return

    const step = () => {
      const el = tiltRef.current
      if (!el) {
        tiltRafRef.current = null
        return
      }

      const current = tiltCurrentRef.current
      const target = tiltTargetRef.current

      const smoothing = 0.14
      current.rx += (target.rx - current.rx) * smoothing
      current.ry += (target.ry - current.ry) * smoothing

      el.style.setProperty('--rx', `${current.rx.toFixed(2)}deg`)
      el.style.setProperty('--ry', `${current.ry.toFixed(2)}deg`)

      const closeToTarget =
        Math.abs(target.rx - current.rx) < 0.05 && Math.abs(target.ry - current.ry) < 0.05

      if (!tiltHoveringRef.current && closeToTarget) {
        tiltRafRef.current = null
        return
      }

      tiltRafRef.current = requestAnimationFrame(step)
    }

    tiltRafRef.current = requestAnimationFrame(step)
  }

  const handlePointerEnter = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType && e.pointerType !== 'mouse') return
    tiltHoveringRef.current = true
    startTiltLoop()
  }

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType && e.pointerType !== 'mouse') return
    const el = tiltRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width // 0..1
    const py = (e.clientY - rect.top) / rect.height // 0..1

    tiltTargetRef.current.ry = (px - 0.5) * 26
    tiltTargetRef.current.rx = -(py - 0.5) * 26
    startTiltLoop()
  }

  const handlePointerLeave = () => {
    tiltHoveringRef.current = false
    tiltTargetRef.current.rx = 0
    tiltTargetRef.current.ry = 0
    startTiltLoop()
  }

  return (
    <section
      id="about"
      className="relative w-full px-4 py-16 lg:min-h-[540px]"
      style={{ background: 'linear-gradient(0.5deg, #FFFFFF 54.35%, #E6D4C8 117.87%)' }}
    >
      {/* Tarjeta lateral fija solo en desktop, fuera del flujo del contenido centrado */}
      <div className="hidden lg:block absolute left-8 top-12">
        <div className="flex flex-col justify-between w-[255px] h-[470px] rounded-3xl bg-white shadow-xl overflow-hidden border border-gray-200">
          <div className="p-4 bg-gradient-to-b from-[#e5f0ff] to-white">
            <img
              src={rootImage}
              alt="ROOT"
              className="h-6 mb-3 object-contain"
            />
            <h1 className="mt-1 text-[22px] font-semibold text-[#1B579F] leading-snug">
              Venta de Insumos Médicos
            </h1>
            <p className="mt-2 text-[14px] text-[#1B579F] leading-snug">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in
              eros elementum tristique.
            </p>
            <button
              type="button"
              className="mt-4 inline-flex h-9 w-full items-center justify-center rounded-md bg-slate-900 text-xs font-medium text-white"
            >
              Contacto
            </button>
          </div>
          <div className="w-[255px] h-[205px] overflow-hidden mx-auto">
            <img
              src={sitePath('/assets/doctores_servicios.svg')}
              alt="Insumos médicos"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Contenido central siempre centrado */}
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
          <div
            ref={tiltRef}
            onPointerEnter={handlePointerEnter}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative mb-6 flex items-center justify-center w-[320px] h-[320px] md:w-[380px] md:h-[380px] lg:w-[440px] lg:h-[440px]"
            style={{
              transform:
                'perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              <div
                className="w-[340px] h-[340px] md:w-[400px] md:h-[400px] lg:w-[460px] lg:h-[460px] rounded-full"
                style={{
                  background:
                    'radial-gradient(50% 50% at 50% 50%, rgba(42, 153, 255, 0.35) 0%, rgba(255, 255, 255, 0) 100%)',
                }}
              />
            </div>
            <div className="heartbeat">
              <img
                src={heartImage}
                alt="Corazón"
                className="w-[230px] md:w-[270px] lg:w-[320px] object-contain"
                style={{ transform: 'translateZ(35px)' }}
              />
            </div>
          </div>
          <h2
            className="text-3xl md:text-5xl font-semibold leading-tight bg-gradient-to-r from-[#0F172B] to-[#1F73C0] bg-clip-text text-transparent"
          >
            {a.heading}
          </h2>
          <p className="mt-4 text-base md:text-lg text-gray-600 max-w-2xl">
            {a.body}
          </p>

          <div className="mt-12 grid w-full max-w-5xl gap-8 text-center md:grid-cols-4">
          <div>
            <div className="mx-auto mb-3 h-9 w-9 flex items-center justify-center">
              <img src={diamondShineImage} alt="Especialistas líderes" className="h-5 w-5" />
            </div>
            <p className="text-xs md:text-sm text-slate-600">
              Especialistas líderes en cirugía cardiovascular mínimamente invasiva
            </p>
          </div>
          <div>
            <div className="mx-auto mb-3 h-9 w-9 flex items-center justify-center">
              <img src={trackpadInputImage} alt="Tecnología de vanguardia" className="h-5 w-5" />
            </div>
            <p className="text-xs md:text-sm text-slate-600">
              Tecnología de vanguardia y diagnóstico de precisión
            </p>
          </div>
          <div>
            <div className="mx-auto mb-3 h-9 w-9  flex items-center justify-center">
              <img src={cardiologyImage} alt="Cuidado integral" className="h-5 w-5" />
            </div>
            <p className="text-xs md:text-sm text-slate-600">
              Cuidado integral centrado en el paciente y su familia
            </p>
          </div>
          <div>
            <div className="mx-auto mb-3 h-9 w-9  flex items-center justify-center">
              <img src={trophyImage} alt="Resultados clínicos" className="h-5 w-5" />
            </div>
            <p className="text-xs md:text-sm text-slate-600">
              Reconocidos internacionalmente por nuestros resultados clínicos
            </p>
          </div>
          </div>
        </div>
    </section>
  )
}
