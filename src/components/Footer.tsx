import { site } from '../content/site'

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-gray-500 flex flex-col md:flex-row items-center justify-between gap-3">
        <div>{site.footer.copyright}</div>
        {site.footer.links?.length ? (
          <nav className="flex gap-4">
            {site.footer.links.map((l) => (
              <a key={`${l.href}-${l.label}`} href={l.href} className="hover:text-blue-600">{l.label}</a>
            ))}
          </nav>
        ) : null}
      </div>
    </footer>
  )
}
