import React from 'react'

export default function TopBlueBar() {
  // Full-bleed blue bar, 40px height. Content centered to max-w-6xl.
  return (
    <div className="w-full h-10 bg-blue-600 items-center justify-center">
      <div
        className="mx-auto h-full flex items-center justify-center text-white"
        style={{ fontFamily: "'SF Pro Display', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial" }}
      >
        {/* Center the text block: full width on xs, half width (centered) on sm+ so left/right margins match
            Use whitespace-nowrap so the message stays in a single line; overflow-hidden + truncate on the
            second span will ellipsize if it doesn't fit. */}
        <div className="flex items-center justify-center items-center justify-center text-center gap-1 sm:whitespace-nowrap">
          <svg className="w-5 h-5 text-white flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
          </svg>
          <span className="text-[16px] font-medium leading-[1.5]">
            Encuéntranos en el Centro Médico Docente La Trinidad
          </span>
          <span className="hidden sm:inline">|</span>
          <span className="text-[14px] font-normal leading-[1.5] items-center justify-center">
            Para aquellos que están lejos, ofrecemos nuestras consultas de Telemedicina sin interrupciones.
          </span>
        </div>
      </div>
    </div>
  )
}
