import { site } from '../content/site'

export default function Schedule() {
  const s = site.services
  if (!s) return null

  return (
    <section
      id="schedule"
      className="w-full"
      style={{ background: 'linear-gradient(360deg, #EBF5FF 36.67%, #FFFFFF 100%)' }}
    >
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center justify-center rounded-full bg-[#0F172B] px-3 py-1 text-[12px] font-medium text-white">
            {s.pill}
          </div>

          <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-[#0F172B]">
            {s.heading}
          </h2>
          <p className="mt-4 max-w-2xl whitespace-pre-line text-sm md:text-base leading-relaxed text-[#0F172B]/70">
            {s.body}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.items.map((it, i) => (
            <div
              key={it.title}
              className="rounded-2xl p-8 flex flex-col justify-between min-h-[260px] border border-white bg-[#F8F8F84D] hover:bg-white transition-colors duration-200"
            >
              <div>
                <div className="mx-auto mb-10 flex h-16 w-16 items-center justify-center">
                  <img src={it.icon} alt="" className="h-16 w-16" />
                </div>

                <h3 className="text-left text-[16px] font-medium leading-snug text-[#1B579F] whitespace-pre-line">
                  {it.title}
                </h3>
              </div>

              <a
                href={it.href}
                className="mt-8 inline-flex items-center text-left text-[12px] font-medium text-[#1B579F]"
              >
                <span>Saber más</span>
                <img
                  src="/assets/icons/chevron-right.svg"
                  alt=""
                  className="ml-2 h-4 w-4"
                />
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={s.cta.href}
            className="inline-flex h-10 items-center justify-center rounded-md bg-[#233B77] px-5 text-[12px] font-medium text-white"
          >
            {s.cta.label}
          </a>
        </div>
      </div>
    </section>
  )
}
