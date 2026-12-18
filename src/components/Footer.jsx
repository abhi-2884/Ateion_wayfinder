import './Footer.css'

const CURRENT_YEAR = new Date().getFullYear()

const FOOTER_COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Courses & Masters', href: '#explore' },
      { label: 'Interactive Labs', href: '#explore' },
      { label: 'Documentaries & Films', href: '#explore' },
      { label: 'Audiobooks & Soundscapes', href: '#explore' },
    ],
  },
  {
    heading: 'Wayfinders',
    links: [
      { label: 'Curriculum Map', href: '#curriculum-map' },
      { label: 'How It Works', href: '#curriculum-map' },
      { label: 'Curated Paths', href: '#explore' },
      { label: 'Reading Lists', href: '#explore' },
    ],
  },
  {
    heading: 'Ateion',
    links: [
      { label: 'Our Philosophy', href: '#discover' },
      { label: 'Editorial Standards', href: '#discover' },
      { label: 'Membership', href: '#explore' },
      { label: 'Contact', href: '#footer' },
    ],
  },
]

// Anchored deep forest-green footer with light logo, links, and copyright
export function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="site-footer__inner container-inner">
        <div className="site-footer__brand">
          <a href="#top" className="site-footer__logo" aria-label="Back to top">
            <svg width="36" height="36" viewBox="0 0 44 44" fill="none" aria-hidden="true">
              <circle cx="22" cy="22" r="16.5" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
              <path
                d="M22 3.5L24.7 19.3L40.5 22L24.7 24.7L22 40.5L19.3 24.7L3.5 22L19.3 19.3L22 3.5Z"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <circle cx="22" cy="22" r="2.2" fill="var(--color-ochre)" />
            </svg>
            <span className="site-footer__brand-text">
              <span className="site-footer__brand-primary">ATEION</span>
              <span className="site-footer__brand-secondary">WAYFINDER</span>
            </span>
          </a>

          <p className="site-footer__tagline">
            A calm, curated home for courses, documentaries, audiobooks, and living maps of ideas.
          </p>
        </div>

        <div className="site-footer__columns">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="site-footer__heading">{col.heading}</h3>
              <ul className="site-footer__list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="site-footer__link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="site-footer__bottom container-inner">
        <p>© {CURRENT_YEAR} Ateion Wayfinder. All rights reserved.</p>
        <p className="site-footer__note">Selected with intention. Worth your time, by design.</p>
      </div>
    </footer>
  )
}
