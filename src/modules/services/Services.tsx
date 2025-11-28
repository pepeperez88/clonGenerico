import FirstServices from '../../components/first-services'
import About from '../../components/About'
import Features from '../../components/Features'
import Gallery from '../../components/Gallery'
import FAQ from '../../components/FAQ'
import Contact from '../../components/Contact'
import CTA from '../../components/CTA'

export default function Services() {
  return (
    <main>
      {/* Full-bleed hero rendered from component */}
      <FirstServices />

      {/* Page content composed from components (like Home) */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <About />
        <Features />
        <Gallery />
        <FAQ />
        <Contact />
        <CTA />
      </section>
    </main>
  )
}
