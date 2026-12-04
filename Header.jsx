import { useState } from 'react'
import Logo from './Logo.jsx'
import { MenuIcon, CloseIcon } from './Icons.jsx'

const links = [
  { href: '#search', label: 'Search' },
  { href: '#universities', label: 'Universities' },
  { href: '#recent', label: 'Recent materials' },
  { href: '#about', label: 'About' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
        </button>

        <nav id="main-nav" className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
