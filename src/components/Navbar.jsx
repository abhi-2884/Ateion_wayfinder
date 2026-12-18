import { useState } from 'react'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Discover', href: '#discover' },
  { label: 'Explore', href: '#explore' },
  { label: 'Wayfinders', href: '#curriculum-map' },
  { label: 'Collections', href: '#explore' },
  { label: 'About', href: '#footer' },
]

// Top navigation bar with compass logo, menu links, search input toggle, and mobile drawer
export function Navbar({ onSearch }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchText, setSearchText] = useState('')

  function handleSearchChange(event) {
    const value = event.target.value
    setSearchText(value)
    if (onSearch) {
      onSearch(value)
    }
  }

  return (
    <header className="navbar">
      <div className="navbar__inner container-inner">
        {/* Brand logo */}
        <a href="#top" className="navbar__brand" aria-label="Ateion Wayfinder Home">
          <svg
            className="navbar__logo-mark"
            width="40"
            height="40"
            viewBox="0 0 44 44"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="22" cy="22" r="16.5" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
            <circle cx="22" cy="22" r="13.5" stroke="currentColor" strokeWidth="0.9" opacity="0.4" />
            <path
              d="M22 3.5L24.7 19.3L40.5 22L24.7 24.7L22 40.5L19.3 24.7L3.5 22L19.3 19.3L22 3.5Z"
              stroke="currentColor"
              strokeWidth="1.25"
              fill="none"
            />
            <path
              d="M22 3.5L24.7 19.3L22 22L19.3 19.3L22 3.5Z"
              fill="var(--color-terracotta-soft)"
              opacity="0.85"
            />
            <path
              d="M22 40.5L19.3 24.7L22 22L24.7 24.7L22 40.5Z"
              fill="currentColor"
              opacity="0.72"
            />
            <path
              d="M11 11L18.5 18.5M33 11L25.5 18.5M11 33L18.5 25.5M33 33L25.5 25.5"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinecap="round"
              opacity="0.7"
            />
            <circle cx="22" cy="22" r="2.2" fill="var(--color-parchment)" stroke="currentColor" strokeWidth="1.1" />
          </svg>
          <span className="navbar__brand-text">
            <span className="navbar__brand-primary">ATEION</span>
            <span className="navbar__brand-secondary">WAYFINDER</span>
          </span>
        </a>

        {/* Desktop navigation links */}
        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="navbar__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right-side actions */}
        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__icon-btn"
            aria-label={searchOpen ? 'Close search' : 'Search collections'}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.6" />
              <path
                d="M13.5 13.5L17.5 17.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <a href="#explore" className="navbar__login">
            Log in
          </a>

          <a href="#explore" className="btn btn--nav-cta navbar__cta">
            Start Learning
          </a>

          <button
            type="button"
            className="navbar__menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Expandable search bar */}
      {searchOpen && (
        <div className="navbar__search-bar container-inner">
          <input
            type="search"
            autoFocus
            className="navbar__search-input"
            placeholder="Filter Inside Ateion (e.g. courses, labs, films, audio)..."
            value={searchText}
            onChange={handleSearchChange}
          />
          {searchText && (
            <button
              type="button"
              className="navbar__search-clear"
              onClick={() => {
                setSearchText('')
                if (onSearch) onSearch('')
              }}
            >
              Clear
            </button>
          )}
        </div>
      )}

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="navbar__mobile-drawer container-inner">
          <ul className="navbar__mobile-links">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="navbar__mobile-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="navbar__mobile-actions">
            <a href="#explore" className="btn btn--secondary" onClick={() => setMenuOpen(false)}>
              Log in
            </a>
            <a href="#explore" className="btn btn--primary" onClick={() => setMenuOpen(false)}>
              Start Learning
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
