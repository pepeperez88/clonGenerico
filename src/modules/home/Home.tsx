import Hero from '../../components/Hero'
import About from '../../components/About'
import Schedule from '../../components/Schedule'
import Speakers from '../../components/Speakers'
import Sponsors from '../../components/Sponsors'
import Features from '../../components/Features'
import Gallery from '../../components/Gallery'
import FAQ from '../../components/FAQ'
import Contact from '../../components/Contact'
import CTA from '../../components/CTA'

export default function Home() {
  return (
    <>
      <Hero />
  <About />
  <Schedule />
  <Speakers />
  <Sponsors />
      <Features />
      <Gallery />
  <FAQ />
  <Contact />
  <CTA />
    </>
  )
}
