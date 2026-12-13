import { useEffect, useState } from 'react'
import { FaMoon, FaSun } from 'react-icons/fa'
import { navItems, portfolio } from '../data/portfolioData'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark')

  useEffect(() => {
    document.body.classList.toggle('light-theme', theme === 'light')
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      let current = 'home'
      navItems.forEach(([id]) => {
        const section = document.getElementById(id)
        if (section && window.scrollY >= section.offsetTop - 150) current = id
      })
      setActiveSection(current)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#home" className="logo" onClick={closeMenu}>
          <img src={portfolio.logoImage} alt="Shahzaib Tariq logo" />
          <span>ST.</span>
        </a>
        <nav className={`nav-menu ${menuOpen ? 'active' : ''}`} aria-label="Main navigation">
          {navItems.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link ${activeSection === id ? 'active' : ''}`}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="theme-btn"
            type="button"
            aria-label="Toggle theme"
            onClick={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'light' ? <FaSun /> : <FaMoon />}
          </button>
          <button
            className={`menu-btn ${menuOpen ? 'active' : ''}`}
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
