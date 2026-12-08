import React from 'react'
import { Link } from 'react-router-dom'
import AppointmentOnboarding from '../../components/AppointmentOnboarding'
import Resources from '../../components/Resources'
import thoracicSurgeryImage from '../../assets/toracico.svg'

export default function ThoracicSurgery() {
  return (
    <>
      <section className="bg-[#eaf4ff] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-[70px]">
        <div className="mx-auto grid max-w-[1312px] items-center gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-10">
          <div>
            <nav aria-label="Ruta de navegación" className="text-xs text-[#17243b]">
              <Link to="/servicios" className="transition-colors hover:text-[#233b77]">
                Servicios
              </Link>
              <span aria-hidden="true" className="mx-2">›</span>
              <span aria-current="page">Cirugía Torácica</span>
            </nav>
            <div className="mt-6 max-w-[390px]">
              <h1 className="text-[30px] font-medium leading-[1.2] tracking-[-0.03em] text-black sm:text-[32px]">
                Cirugía sobre
                <br />
                la tráquea
              </h1>
              <p className="mt-5 text-[13px] leading-[1.55] text-[#111827]">
                Mi tincidunt elit, id quisque ligula ac diam amet. Vel etiam suspendisse morbi eleifend faucibus eget vestibulum felis. Dictum quis montes, sit sit. Tellus aliquam enim urna, etiam. Mauris posuere vulputate arcu amet, vitae nisi, tellus tincidunt. At feugiat sapien varius id.
              </p>
            </div>
          </div>
          <img
            src={thoracicSurgeryImage}
            alt="Equipo médico durante una cirugía de tráquea"
            className="block h-auto w-full"
          />
        </div>
      </section>

      <section className="bg-white px-5 py-12 text-[#111827] sm:px-8 sm:py-16">
        <article className="mx-auto max-w-[768px]">
          <h2 className="text-2xl font-semibold leading-tight text-black">Introduction</h2>
          <div className="mt-4 space-y-3 text-sm leading-[1.6]">
            <p>
              Mi tincidunt elit, id quisque ligula ac diam amet. Vel etiam suspendisse morbi eleifend faucibus eget vestibulum felis. Dictum quis montes, sit sit. Tellus aliquam enim urna, etiam. Mauris posuere vulputate arcu amet, vitae nisi, tellus tincidunt.
            </p>
            <p>
              Etiam quis mi enim, lorem lacha pharetra, semper. Eget in volutpat mollis at volutpat lectus velit, sed auctor. Porttitor fames arcu quis fusce augue enim. Quis at habitant diam ut. Suscipit tristique risus, at donec. In turpis vel et quam imperdiet. Ipsum molestie aliquet sodales id est ac volutpat.
            </p>
          </div>

          <figure className="mt-6">
            <div
              role="img"
              aria-label="Placeholder para imagen"
              className="flex aspect-[1.9] items-center justify-center rounded-lg bg-[#dedede]"
            >
              <svg aria-hidden="true" viewBox="0 0 48 48" className="h-12 w-12">
                <rect x="3" y="6" width="42" height="36" rx="5" fill="#b9b9b9" />
                <circle cx="18" cy="18" r="4" fill="#dedede" />
                <path d="m8 36 11-12 7 7 5-5 9 10H8Z" fill="#dedede" />
              </svg>
            </div>
            <figcaption className="mt-1 text-[10px] leading-4 text-black">
              Image caption goes here
            </figcaption>
          </figure>

          <div className="mt-7 space-y-4 text-sm leading-[1.6]">
            <p className="font-semibold">
              Dolor enim eu tortor urna sed duis nulla. Aliquam vestibulum, nulla odio nisl vitae. In aliquet pellentesque aenean hac vestibulum turpis mi bibendum diam. Tempor integer aliquam in vitae malesuada fringilla.
            </p>
            <p>
              Et mi in mi amet eget nibh. Pulvinar at orci, imperdiet commodo consectetur convallis risus. Sed condimentum enim dignissim adipiscing faucibus consequat, urna. Vivamus purus et est auctor aliquam. Risus, volutpat vulputate posuere purus sit congue convallis aliquet. Amet id augue ut feugiat donec porttitor neque. Mauris, neque ultricies eu vestibulum, bibendum quam lorem id. Dolor lacus, eget nunc lectus in tellus, pharetra porttitor.
            </p>
            <blockquote className="border-l border-[#667085] py-1 pl-4 italic">
              “Ipsum sit mattis nulla quam nulla. Gravida id gravida ac enim mauris id. Non pellentesque congue eget consectetur turpis. Sapien, dictum molestie sem. Tempor. Diam elit, orci, tincidunt aenean tempus.”
            </blockquote>
            <p>
              Tristique odio senectus non posuere ornare leo metus ultricies. Blandit fames ultrices vulputate morbi feugiat cras placerat elit. Aliquam tellus lorem sed ac. Montes, sed mauris pellentesque suscipit accumsan. Cursus viverra aenean magni risus elementum faucibus molestie pellentesque. Amet ultrices sed mauris vestibulum.
            </p>
          </div>

          <h2 className="mt-8 text-2xl font-semibold leading-tight text-black">Conclusion</h2>
          <div className="mt-4 space-y-3 text-sm leading-[1.6]">
            <p>
              Mollis sed imperdiet in ipsum adipiscing elit lectus. Tellus id et scelerisque est ultricies ultrices. Duis est sit sed leo nisl blandit elit sagittis. Quisque tristique consequat quam sed. Nisl at scelerisque amet nulla purus habitasse.
            </p>
            <p>
              Nunc sed faucibus bibendum feugiat sed interdum. Ipsum egestas condimentum mi massa. In tincidunt pharetra consectetur sed duis facilisis metus. Etiam egestas in nec sed. Quam lobortis at sit dictum eget nibh tortor commodo cursus.
            </p>
            <p>
              Odio felis sagittis, morbi sagittis tortor feugiat fusce aliquet. Nam elementum urna nisi aliquet erat diam. Ornare id rhoncus eget quam. Aliquam faucibus neque id et eget consectetur dictum. Donec posuere pharetra odio consectetur scelerisque ut enim tortor. Nulla adipiscing erat at. Condimentum lorem posuere gravida enim posuere cursus diam.
            </p>
          </div>
        </article>
      </section>

      <Resources />
      <AppointmentOnboarding />
    </>
  )
}
