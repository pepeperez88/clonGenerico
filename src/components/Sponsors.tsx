import { site } from '../content/site'

export default function Sponsors() {
  const s = site.sponsors
  if (!s) return null
  return (
    <section id="sponsors" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-semibold">{s.heading}</h2>
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 items-center">
        {s.items.map((sp, i) => (
          <div key={i} className="h-16 rounded-md bg-gray-50 dark:bg-gray-900 border flex items-center justify-center text-gray-400">{sp.name}</div>
        ))}
      </div>
    </section>
  )
}
