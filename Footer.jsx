import Logo from './Logo.jsx'

const links = [
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
  { href: '#disclaimer', label: 'Disclaimer' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo />
          <p>Course materials for university students, organised the way you study.</p>
        </div>

        <nav aria-label="Footer">
          <ul className="footer-links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container">
        <p className="copyright">© {year} Nexus Academia</p>
      </div>
    </footer>
  )
}
