import { site } from '../content/site'

export default function Features() {
  const { features } = site
  return (
    <section id="features" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-semibold">{features.heading}</h2>
      {features.subheading && <p className="mt-2 text-gray-600 dark:text-gray-300">{features.subheading}</p>}
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.items.map((f, i) => (
          <div key={i} className="rounded-lg border p-6">
            <div className="h-24 rounded-md bg-gray-100 dark:bg-gray-800 mb-4" />
            <h3 className="font-medium mb-1">{f.title}</h3>
            {f.description && <p className="text-sm text-gray-600 dark:text-gray-300">{f.description}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
