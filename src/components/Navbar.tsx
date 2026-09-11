import { NavLink } from 'react-router-dom'
import { site } from '../content/site'
import { useTopBackground } from '../context/TopBackgroundContext'

export default function Navbar() {
  const { show } = useTopBackground()

  const headerClass = show
    ? 'sticky top-0 bg-transparent backdrop-blur z-40'
    : 'sticky top-0 bg-white z-40'

  return (
    <header className={headerClass}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <NavLink to="/" className="font-semibold text-lg">
          <img src={show ? '/assets/svg/header_logo_white.svg' : '/assets/svg/heade_logo.svg'} alt={site.brand} className="h-8" />
        </NavLink>
        <nav className="hidden md:flex gap-5 text-sm">
          {site.nav.map((item) => (
            item.href.startsWith('#') ? (
              <a key={`${item.href}-${item.label}`} href={item.href} className="text-gray-700 dark:text-gray-300 hover:text-blue-600">{item.label}</a>
            ) : (
              <NavLink key={`${item.href}-${item.label}`} to={item.href} className={({isActive}) => isActive ? 'text-blue-600' : 'text-gray-700 dark:text-gray-300 hover:text-blue-600'}>{item.label}</NavLink>
            )
          ))}
        </nav>
      </div>
    </header>
  )
}
