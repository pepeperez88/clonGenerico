import medicalCenterArtwork from '../assets/16.svg'

export default function MedicalCenter() {
  return (
    <section id="medical-center" className="w-full bg-white px-4 py-16 md:px-16 md:py-20">
      <div className="relative mx-auto max-w-[1312px] overflow-hidden rounded-[32px]">
        <img
          src={medicalCenterArtwork}
          alt="Conoce nuestro Centro de Tratamiento de Enfermedades Valvulares"
          className="block h-auto w-full"
        />
        <a
          href={sitePath('/contactanos')}
          aria-label="Saber más sobre el Centro de Tratamiento de Enfermedades Valvulares"
          className="absolute left-[4.88%] top-[72.68%] h-[11.71%] w-[8.08%] rounded-md"
        />
      </div>
    </section>
  )
}
import { sitePath } from '../utils/sitePath'
