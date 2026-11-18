export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#F5F0F0] px-6 py-12 text-[14px] font-normal leading-[150%] tracking-[0] text-[#0F172B] md:px-16 md:py-14">
      <span className="pointer-events-none absolute -bottom-28 left-[22%] select-none text-[390px] font-semibold leading-none tracking-[-0.12em] text-[#EDE4E4]" aria-hidden="true">SCC</span>
      <div className="relative z-10 mx-auto max-w-[1312px]">
        <div className="grid grid-cols-2 gap-x-7 gap-y-10 md:gap-8 min-[1200px]:grid-cols-[minmax(0,1fr)_auto_auto_auto_auto] min-[1200px]:gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="inline-flex bg-[#0F172B] px-1.5 py-0.5 text-[30px] font-medium leading-none tracking-[-0.06em] text-white">SCC</div>
            <div className="mt-6 flex gap-2" aria-label="Redes sociales">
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

          <FooterColumn title="Servicios" links={['Cirugía Cardiovascular', 'Cirugía Torácica', 'Cirugía Vascular Periférica', 'Otros Servicios Especializados']} />
          <FooterColumn title="Preguntas Frecuentes" links={['Cirugía Cardiovascular', 'Cirugía Torácica', 'Cirugía Vascular Periférica', 'Otros Servicios Especializados']} />
          <FooterColumn title="Eventos" links={['Eventos Anteriores', 'Próximos Eventos']} />
          <FooterColumn title="Recursos" links={['Cursos', 'Artículos Descargables', 'Simposios', 'Cuidados del paciente']} />
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#667080] pt-6 md:flex-row md:items-center md:justify-between">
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

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h2 className="font-[700] font-bold text-[16px] leading-[150%] tracking-[0]">{title}</h2>
      <nav className="mt-3 space-y-3">
        {links.map((link) => <a key={link} href="#" className="block hover:underline">{link}</a>)}
      </nav>
    </div>
  )
}
