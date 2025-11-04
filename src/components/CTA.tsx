import { site } from '../content/site'

export default function CTA() {
  const c = site.cta
  if (!c) return null
  return (
    <section className="max-w-6xl mx-auto px-4 py-16 text-center">
      <h2 className="text-3xl md:text-4xl font-bold">{c.heading}</h2>
      {c.subheading && <p className="mt-2 text-gray-600 dark:text-gray-300">{c.subheading}</p>}
      <div className="mt-6 flex justify-center gap-3">
        {c.primary && <a href={c.primary.href} className="px-5 py-2.5 rounded-md bg-blue-600 text-white">{c.primary.label}</a>}
        {c.secondary && <a href={c.secondary.href} className="px-5 py-2.5 rounded-md border">{c.secondary.label}</a>}
      </div>
    </section>
  )
}
