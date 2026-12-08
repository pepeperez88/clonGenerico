import cnPhoto from '../assets/CN.jpg'
import omPhoto from '../assets/OM.png'
import sbPhoto from '../assets/SB.jpg'
import { sitePath } from '../utils/sitePath'

export type NavItem = { label: string; href: string }
export type CTA = { label: string; href: string }
export type Hero = {
  title: string
  subtitle?: string
  primary?: CTA
  secondary?: CTA
  image?: { src: string; alt?: string }
}
export type Feature = { title: string; description?: string; image?: { src: string; alt?: string } }
export type GalleryItem = { src: string; alt?: string }
export type About = { heading: string; body: string }
export type ScheduleItem = { time: string; title: string; description?: string }
export type ServiceCard = { title: string; icon: string; href: string }
export type ServicesSection = {
  pill: string
  heading: string
  body: string
  items: ServiceCard[]
  cta: CTA
}
export type Speaker = { name: string; role?: string; photo?: string; bio?: string; socials?: { label: string; href: string }[] }
export type Sponsor = { name: string; logo?: string; href?: string; tier?: 'gold' | 'silver' | 'bronze' }
export type FAQItem = { q: string; a: string }
export type Contact = { email?: string; phone?: string; addressLines?: string[]; mapEmbedUrl?: string }

export const site = {
  brand: 'SCC',
  nav: [
    { label: 'Servicios', href: '/servicios' },
    { label: 'Nosotros', href: '#about' },
    { label: 'Pacientes', href: '#testimonials' },
    { label: 'Educación y Recursos', href: '#resources' },
  ] as NavItem[],
  hero: {
    title: 'Innovación y excelencia en cirugía cardiovascular, al servicio de cada paciente',
    subtitle: 'Ofrecemos tratamientos quirúrgicos de alta complejidad con una mirada integral, orientada a resultados clínicos sostenibles y al bienestar a largo plazo.',
    primary: { label: 'Conoce nuestros servicios', href: '#features' },
    secondary: { label: 'Solicita una consulta', href: '#gallery' },
    image: { src: sitePath('/assets/hero-placeholder.png'), alt: 'Hero placeholder' },
  } as Hero,
  features: {
    heading: 'Secciones destacadas',
    subheading: 'Reemplaza con los bloques del diseño (cards, listas, etc.)',
    items: [
      { title: 'Bloque 1', description: 'Texto de ejemplo para reemplazar.' },
      { title: 'Bloque 2', description: 'Texto de ejemplo para reemplazar.' },
      { title: 'Bloque 3', description: 'Texto de ejemplo para reemplazar.' },
    ] as Feature[],
  },
  about: {
    heading: 'Atención cardiovascular con impacto real',
    body: 'Un equipo preparado para brindar atención en cirugía cardiovascular, torácica, y vascular periférica.'
  } as About,
  services: {
    pill: 'Servicios',
    heading: 'Soluciones Quirúrgicas',
    body: 'Brindamos soluciones quirúrgicas de alta precisión para una amplia gama de patologías\ncardiovasculares, enfocándonos en resultados óptimos y atención integral.',
    items: [
      { title: 'Cirugía Torácica', icon: sitePath('/assets/icons/torax-icon.svg'), href: sitePath('/servicios/cirugia-toracica') },
      { title: 'Cirugía Vascular Periférica', icon: sitePath('/assets/icons/vascular-icon.svg'), href: sitePath('/servicios') },
      { title: 'Cirugía Cardíaca', icon: sitePath('/assets/icons/corazon-icon.svg'), href: sitePath('/servicios') },
    ] as ServiceCard[],
    cta: { label: 'Ver Todos Los Servicios', href: sitePath('/servicios') },
  } as ServicesSection,
  schedule: {
    heading: 'Agenda',
    items: [
      { time: '09:00', title: 'Acreditación' },
      { time: '10:00', title: 'Apertura y bienvenida' },
      { time: '11:00', title: 'Keynote' },
    ] as ScheduleItem[],
  },
  speakers: {
    heading: 'Nuestro Equipo',
    subheading: 'Profesionales con trayectoria, vocación y una visión colaborativa que garantiza atención integral en cirugía torácica, cardíaca y vascular periférica.',
    items: [
      { name: 'Dr. Orlando Moreno', role: 'Cirugía Cardiotorácica', photo: omPhoto },
      { name: 'Dr. Chadi Nasser', role: 'Cirugía Cardiovascular', photo: cnPhoto },
      { name: 'Dr. Salvatore Bibbo', role: 'Cirugía Cardiovascular', photo: sbPhoto },
    ] as Speaker[],
  },
  sponsors: {
    heading: 'Sponsors',
    items: [
      { name: 'Marca A', tier: 'gold', logo: '/assets/sponsors/a.png' },
      { name: 'Marca B', tier: 'silver', logo: '/assets/sponsors/b.png' },
      { name: 'Marca C', tier: 'bronze', logo: '/assets/sponsors/c.png' },
    ] as Sponsor[],
  },
  gallery: {
    heading: 'Galería',
    subheading: 'Sustituye por imágenes exportadas del Figma.',
    items: Array.from({ length: 6 }).map((_, i) => ({ src: sitePath(`/assets/gallery/placeholder-${i + 1}.png`), alt: `Item ${i + 1}` })) as GalleryItem[],
  },
  faq: {
    heading: 'Preguntas frecuentes',
    items: [
      { q: '¿Qué servicios ofrece el centro médico?', a: 'Ofrecemos atención integral en cirugía cardiovascular, torácica y vascular periférica, con un equipo médico especializado.' },
      { q: '¿Cómo puedo solicitar una consulta?', a: 'Puedes contactarnos mediante el formulario de contacto para coordinar una consulta y recibir orientación sobre tu caso.' },
      { q: '¿Qué debo llevar a mi primera consulta?', a: 'Te recomendamos llevar tus estudios médicos recientes, informes previos y una lista de los medicamentos que utilizas actualmente.' },
      { q: '¿Atienden urgencias?', a: 'Para una urgencia médica debes acudir al servicio de emergencias más cercano o llamar al número local de emergencias.' },
    ] as FAQItem[],
  },
  contact: {
    email: 'info@example.com',
    phone: '+00 000 000 000',
    addressLines: ['Calle 123', 'Ciudad, País'],
    mapEmbedUrl: ''
  } as Contact,
  cta: {
    heading: 'Reserva tu lugar',
    subheading: 'Llamado a la acción según Figma.',
    primary: { label: 'Registrarme', href: '#' },
    secondary: { label: 'Más info', href: '#upcoming-events' },
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} Brand`,
    links: [
      { label: 'Términos', href: '#' },
      { label: 'Privacidad', href: '#' },
      { label: 'Contacto', href: sitePath('/contactanos') },
    ],
  },
}
