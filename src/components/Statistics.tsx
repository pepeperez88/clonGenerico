import React from 'react'

export type Statistic = {
  value: string
  description: string
}

type StatisticsProps = {
  items: Statistic[]
}

export default function Statistics({ items }: StatisticsProps) {
  return (
    <section aria-label="Estadísticas" className="bg-white px-5 py-8 sm:px-8 lg:px-12">
      <dl className="mx-auto grid max-w-[1312px] grid-cols-2 gap-y-7 rounded-2xl bg-[#f6f7f9] px-4 py-7 shadow-[0_8px_24px_rgba(15,23,43,0.06)] md:grid-cols-4 md:gap-4 md:px-8 md:py-8">
        {items.map(({ value, description }) => (
          <div key={value} className="flex flex-col items-center px-2 text-center">
            <dt className="text-4xl font-medium leading-none tracking-[-0.04em] text-[#17243b] sm:text-5xl">
              {value}
            </dt>
            <dd className="mt-3 max-w-[200px] text-sm leading-5 text-[#929292]">
              {description}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
