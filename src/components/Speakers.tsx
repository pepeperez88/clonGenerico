import { site } from '../content/site'

export default function Speakers() {
  const sp = site.speakers
  if (!sp) return null
  return (
    <section id="speakers" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-semibold">{sp.heading}</h2>
      <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {sp.items.map((p, i) => (
          <div key={i} className="rounded-lg border p-5">
            <div className="aspect-square rounded-md bg-gray-100 dark:bg-gray-800 border" />
            <div className="mt-3 font-medium">{p.name}</div>
            {p.role && <div className="text-sm text-gray-500">{p.role}</div>}
            {p.bio && <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{p.bio}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
