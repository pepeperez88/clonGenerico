import { site } from '../content/site'

export default function FAQ() {
  const f = site.faq
  if (!f) return null
  return (
    <section id="faq" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-semibold">{f.heading}</h2>
      <div className="mt-6 divide-y">
        {f.items.map((qa, i) => (
          <details key={i} className="py-4">
            <summary className="cursor-pointer font-medium">{qa.q}</summary>
            <p className="mt-2 text-gray-600 dark:text-gray-300">{qa.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
