import React from 'react'
import { sitePath } from '../utils/sitePath'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#F1EDEC] px-6 py-12 text-[14px] font-normal leading-[150%] tracking-[0] text-[#0F172B] md:px-16 md:py-20">
      <span className="pointer-events-none absolute bottom-0 right-0 hidden w-[1108px] select-none bg-gradient-to-b from-[#EDE4E2] to-[#F1EDEC] bg-clip-text text-[560px] font-semibold leading-[0.75] tracking-[-0.06em] text-transparent md:block" aria-hidden="true">SCC</span>
      <div className="relative z-10 mx-auto max-w-[1312px]">
        <div className="flex flex-col gap-12 min-[1360px]:flex-row min-[1360px]:items-start min-[1360px]:justify-between min-[1360px]:gap-0">
          <div className="w-full min-[1360px]:min-h-[268px] min-[1360px]:w-[471px] min-[1360px]:shrink-0">
            <div className="inline-flex bg-[#0F172B] px-1.5 py-0.5 text-[30px] font-medium leading-none tracking-[-0.06em] text-white">SCC</div>
            <div className="mt-8">
              <div className="flex gap-2" aria-label="Redes sociales">
                {['f', '◎', '♥', 'in'].map((social) => (
                  <a key={social} href="#" aria-label={`Red social ${social}`} className="flex h-6 w-6 items-center justify-center rounded-[3px] bg-white text-sm font-semibold text-[#0F172B] hover:bg-[#E4DADA]">
                    {social}
                  </a>
                ))}
              </div>
              <div className="mt-5 space-y-1 leading-relaxed">
                <p className="font-[700] font-bold">Address:</p>
                <p>Av. Principal de El Hatillo, Caracas 1083, Distrito Capital</p>
                <p className="pt-3 font-[700] font-bold">Contact:</p>
                <a className="block underline underline-offset-2" href="tel:18001234567">1800 123 4567</a>
                <a className="block underline underline-offset-2" href="mailto:info@relumio.io">info@relumio.io</a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-7 gap-y-10 sm:grid-cols-4 min-[1360px]:flex min-[1360px]:w-[723px] min-[1360px]:items-start min-[1360px]:justify-between min-[1360px]:gap-10">
            <FooterColumn title="Servicios" links={['Cirugía Cardiovascular', 'Cirugía Torácica', 'Cirugía Vascular Periférica', 'Otros Servicios Especializados']} widthClass="min-[1360px]:w-[179px]" />
            <FooterColumn title="Preguntas Frecuentes" links={['Cirugía Cardiovascular', 'Cirugía Torácica', 'Cirugía Vascular Periférica', 'Otros Servicios Especializados']} widthClass="min-[1360px]:w-[179px]" />
            <FooterColumn title="Eventos" links={['Eventos Anteriores', 'Próximos Eventos']} widthClass="min-[1360px]:w-[110px]" />
            <FooterColumn title="Recursos" links={['Cursos', 'Artículos Descargables', 'Simposios', 'Cuidados del paciente']} widthClass="min-[1360px]:w-[135px]" />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-[#667080] md:flex-row md:items-center md:justify-between min-[1360px]:mt-20">
          <p>© 2025 Servicio de Cirugía Cardiovascular. All rights reserved.</p>
          <nav className="flex gap-5">
            <a href="#" className="underline underline-offset-2">Privacy Policy</a>
            <a href="#" className="underline underline-offset-2">Terms of Service</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links, widthClass }: { title: string; links: string[]; widthClass: string }) {
  return (
    <div className={`min-[1360px]:shrink-0 ${widthClass}`}>
      <h2 className="font-[700] text-[14px] leading-[21px] tracking-[0]">{title}</h2>
      <nav className="mt-3 space-y-3">
        {links.map((link) => {
          const href = title === 'Eventos'
            ? link === 'Eventos Anteriores' ? '/eventos#eventos-anteriores' : '/eventos#upcoming-events'
            : title === 'Recursos' && link === 'Cursos'
              ? '/educacion-recursos/cursos'
            : title === 'Servicios' && link === 'Cirugía Torácica'
              ? '/servicios/cirugia-toracica'
              : '#'

          return (
            <a key={link} href={href.startsWith('/') ? sitePath(href) : href} className="block min-[1360px]:whitespace-nowrap hover:underline">
              {link}
            </a>
          )
        })}
      </nav>
    </div>
  )
}
