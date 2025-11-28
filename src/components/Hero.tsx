import { site } from '../content/site'
import { useEffect } from 'react'
import { useTopBackground } from '../context/TopBackgroundContext'

export default function Hero() {
  const h = site.hero
  const { setShowTopBackground } = useTopBackground()

  useEffect(() => {
    setShowTopBackground(true)
    return () => setShowTopBackground(false)
  }, [setShowTopBackground])

  return (
    <section className="max-w-6xl mx-auto px-4 py-0 grid md:grid-cols-2 gap-10 items-center h-[625px]">
      <div className='w-[808px]' style={{ fontFamily: "'SF Pro Display', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial" }}>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">{h.title}</h1>
        {h.subtitle && <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{h.subtitle}</p>}
        <div className="mt-6 flex flex-wrap gap-3">
          {h.primary && (
            <a href={h.primary.href} className="items-center justify-center w-[214px] h-[48px] rounded-md bg-[#233B77] text-white text-[16px]">{h.primary.label}</a>
          )}
          {h.secondary && (
            <a href={h.secondary.href} className="px-5 py-2.5 w-[174px] h-[48px] rounded-md border border-gray-300 dark:border-gray-700 text-[16px]">{h.secondary.label}</a>
          )}
        </div>
      </div>
      {/* <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30" /> */}
    </section>
  )
}
