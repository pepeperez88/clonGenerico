import { site } from '../content/site'

export default function Schedule() {
  const s = site.schedule
  if (!s) return null
  return (
    <section id="schedule" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-semibold">{s.heading}</h2>
      <div className="mt-6 grid sm:grid-cols-2 gap-6">
        {s.items.map((it, i) => (
          <div key={i} className="rounded-lg border p-5">
            <div className="text-sm text-blue-600 font-mono">{it.time}</div>
            <div className="font-medium mt-1">{it.title}</div>
            {it.description && <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{it.description}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
