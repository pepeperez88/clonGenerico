import { site } from '../content/site'

export default function About() {
  const a = site.about
  if (!a) return null
  return (
    <section id="about" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-semibold">{a.heading}</h2>
      <p className="mt-3 text-gray-700 dark:text-gray-300 max-w-3xl">{a.body}</p>
    </section>
  )
}
