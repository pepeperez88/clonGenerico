import { site } from '../content/site'

export default function Gallery() {
  const { gallery } = site
  return (
    <section id="gallery" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-semibold">{gallery.heading}</h2>
      {gallery.subheading && <p className="mt-2 text-gray-600 dark:text-gray-300">{gallery.subheading}</p>}
      <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {gallery.items.map((g, i) => (
          <div key={i} className="aspect-[4/3] rounded-lg bg-gray-100 dark:bg-gray-800 border" />
        ))}
      </div>
    </section>
  )
}
