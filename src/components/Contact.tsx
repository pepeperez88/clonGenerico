import { site } from '../content/site'

export default function Contact() {
  const c = site.contact
  if (!c) return null
  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-semibold">Contacto</h2>
      <div className="mt-4 grid md:grid-cols-2 gap-8">
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          {c.email && <div>Email: <a className="text-blue-600" href={`mailto:${c.email}`}>{c.email}</a></div>}
          {c.phone && <div>Teléfono: <a className="text-blue-600" href={`tel:${c.phone}`}>{c.phone}</a></div>}
          {c.addressLines?.length ? (
            <div>
              <div>Dirección:</div>
              <div className="whitespace-pre-wrap">{c.addressLines.join('\n')}</div>
            </div>
          ) : null}
        </div>
        <div className="min-h-64 rounded-lg bg-gray-100 dark:bg-gray-800 border" />
      </div>
    </section>
  )
}
