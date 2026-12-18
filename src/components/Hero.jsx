import heroStudyImg from '../assets/hero-study.png'
import './Hero.css'

// Hero banner: left editorial headline + buttons, right arched study portal illustration
export function Hero() {
  return (
    <section className="hero container-inner" id="discover" aria-labelledby="hero-heading">
      {/* Left column: Headline and action buttons */}
      <div className="hero__content">
        <p className="eyebrow hero__eyebrow">A Curated Knowledge &amp; Discovery Platform</p>

        <h1 className="hero__title" id="hero-heading">
          The world is full of things worth discovering.
        </h1>

        <p className="hero__subtitle">
          Courses, documentaries, audiobooks, ideas and experiences — thoughtfully brought
          together in one place.
        </p>

        <div className="hero__actions">
          <a href="#explore" className="btn btn--primary">
            <span>Start Exploring</span>
            <svg className="btn__arrow" width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3 8H13M9.2 4.2L13 8L9.2 11.8"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <a href="#curriculum-map" className="btn btn--secondary">
            <span>How Wayfinders Works</span>
            <svg className="btn__arrow" width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3 8H13M9.2 4.2L13 8L9.2 11.8"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Right column: Classical arch portal framing the sunlit study photo */}
      <figure className="hero__portal" aria-label="Sunlit library study framed by a classical arch">
        <svg
          className="hero__portal-svg"
          viewBox="0 0 470 392"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Woman studying at a wooden desk with books and an armillary sphere framed by a sage and terracotta arch"
        >
          <defs>
            <clipPath id="heroArchClip">
              <path d="M132 330V182C132 123 177.5 76 235 76C292.5 76 338 123 338 182V330H132Z" />
            </clipPath>
          </defs>

          {/* Left ringed planet */}
          <g className="hero__orbit-left">
            <ellipse
              cx="94"
              cy="98"
              rx="26"
              ry="8.5"
              transform="rotate(-24 94 98)"
              stroke="#2D3934"
              strokeWidth="1.25"
            />
            <circle cx="94" cy="98" r="11.5" fill="#D5A664" stroke="#2D3934" strokeWidth="1.2" />
            <path d="M84 96C89 99 99 97 104 94" stroke="#2D3934" strokeWidth="1.1" opacity="0.7" />
          </g>

          <path className="hero__star hero__star--1" d="M126 56L128 61L133 63L128 65L126 70L124 65L119 63L124 61L126 56Z" fill="#C9805D" />
          <path className="hero__star hero__star--2" d="M78 164L80.5 170L86.5 172.5L80.5 175L78 181L75.5 175L69.5 172.5L75.5 170L78 164Z" stroke="#6A706B" strokeWidth="1" />
          <circle cx="118" cy="142" r="2.2" fill="#D6A65D" opacity="0.85" />

          {/* Right orbital rings */}
          <g className="hero__orbit-right" opacity="0.8">
            <ellipse cx="378" cy="112" rx="38" ry="13" transform="rotate(-28 378 112)" stroke="#737974" strokeWidth="1.05" />
            <ellipse cx="378" cy="112" rx="38" ry="13" transform="rotate(28 378 112)" stroke="#8B918B" strokeWidth="1" />
            <ellipse cx="378" cy="112" rx="24" ry="24" stroke="#B4B8B2" strokeWidth="0.9" strokeDasharray="3 4" />
            <circle cx="378" cy="112" r="3.6" fill="#D6A65D" />
            <circle cx="408" cy="95" r="2.4" fill="#6F8F7D" />
            <circle cx="348" cy="84" r="2.8" stroke="#6F7671" strokeWidth="1" />
          </g>

          <path className="hero__star hero__star--3" d="M388 184L390 189L395 191L390 193L388 198L386 193L381 191L386 189L388 184Z" fill="#D6A65D" />

          {/* Botanical leaves: left */}
          <g stroke="#32433B" strokeWidth="1.2" strokeLinecap="round" fill="none">
            <path d="M98 334C78 308 62 282 54 246" />
            <path d="M88 318C68 314 55 305 51 294C64 293 79 304 88 318Z" fill="#6F8F7D" opacity="0.6" />
            <path d="M74 294C58 287 46 276 46 266C58 267 69 278 74 294Z" fill="#6F8F7D" opacity="0.52" />
            <path d="M76 289C83 272 91 264 99 260C97 273 88 283 76 289Z" fill="#9BB3A4" opacity="0.58" />
            <path d="M64 266C51 258 43 247 44 236C54 240 62 251 64 266Z" fill="#6F8F7D" opacity="0.52" />
            <path d="M98 334C95 308 99 278 92 242" stroke="#6E5D4E" />
            <circle cx="92" cy="238" r="3" fill="#CC7C5A" stroke="none" />
            <circle cx="81" cy="249" r="2.6" fill="#D9AC66" stroke="none" />
            <circle cx="101" cy="253" r="2.4" fill="#CC7C5A" stroke="none" />
          </g>

          {/* Botanical leaves: right */}
          <g stroke="#32433B" strokeWidth="1.2" strokeLinecap="round" fill="none">
            <path d="M372 334C394 310 410 282 418 246" />
            <path d="M382 318C402 313 415 304 419 293C406 293 391 304 382 318Z" fill="#6F8F7D" opacity="0.65" />
            <path d="M396 294C412 287 424 276 424 266C412 267 401 278 396 294Z" fill="#6F8F7D" opacity="0.55" />
            <path d="M394 288C385 271 378 262 370 258C372 271 381 281 394 288Z" fill="#9BB3A4" opacity="0.6" />
            <path d="M405 266C418 258 426 247 425 236C415 240 407 251 405 266Z" fill="#6F8F7D" opacity="0.55" />
            <path d="M372 334C374 310 372 284 379 250" stroke="#6E5D4E" />
            <circle cx="380" cy="246" r="3" fill="#CC7C5A" stroke="none" />
            <circle cx="392" cy="256" r="2.5" fill="#D9AC66" stroke="none" />
          </g>

          {/* Outer sage arch, middle terracotta arch, inner cream lip */}
          <path d="M110 334V182C110 109 166 52 235 52C304 52 360 109 360 182V334H110Z" fill="#6F8F7D" stroke="#2A3631" strokeWidth="1.6" />
          <path d="M121 334V182C121 116 172 63 235 63C298 63 349 116 349 182V334H121Z" fill="#CF805E" stroke="#2A3631" strokeWidth="1.45" />
          <path d="M128 334V182C128 120 176 71 235 71C294 71 342 120 342 182V334H128Z" fill="#EFE5D2" stroke="#2A3631" strokeWidth="1.2" />

          {/* Keystone */}
          <path d="M220 48H250L245 76H225L220 48Z" fill="#CF805E" stroke="#2A3631" strokeWidth="1.5" />
          <path d="M226 53H244L241 71H229L226 53Z" fill="#E4A98E" opacity="0.55" />

          {/* Study photo clipped inside the arch */}
          <g clipPath="url(#heroArchClip)">
            <image
              href={heroStudyImg}
              x="110"
              y="58"
              width="250"
              height="304"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>

          {/* Classical fluted columns */}
          <g>
            <rect x="106" y="182" width="26" height="152" fill="#F0E3CD" stroke="#2A3631" strokeWidth="1.4" />
            <line x1="113" y1="184" x2="113" y2="332" stroke="#C5B59B" strokeWidth="1.2" />
            <line x1="119" y1="184" x2="119" y2="332" stroke="#C5B59B" strokeWidth="1.2" />
            <line x1="125" y1="184" x2="125" y2="332" stroke="#C5B59B" strokeWidth="1.2" />
            <rect x="101" y="174" width="36" height="10" rx="2" fill="#E3CEAF" stroke="#2A3631" strokeWidth="1.4" />
            <rect x="99" y="334" width="40" height="10" rx="1.5" fill="#DFC39F" stroke="#2A3631" strokeWidth="1.4" />
            <rect x="94" y="344" width="50" height="8" rx="1.5" fill="#D4B58D" stroke="#2A3631" strokeWidth="1.4" />
          </g>

          <g>
            <rect x="338" y="182" width="26" height="152" fill="#F0E3CD" stroke="#2A3631" strokeWidth="1.4" />
            <line x1="345" y1="184" x2="345" y2="332" stroke="#C5B59B" strokeWidth="1.2" />
            <line x1="351" y1="184" x2="351" y2="332" stroke="#C5B59B" strokeWidth="1.2" />
            <line x1="357" y1="184" x2="357" y2="332" stroke="#C5B59B" strokeWidth="1.2" />
            <rect x="333" y="174" width="36" height="10" rx="2" fill="#E3CEAF" stroke="#2A3631" strokeWidth="1.4" />
            <rect x="331" y="334" width="40" height="10" rx="1.5" fill="#DFC39F" stroke="#2A3631" strokeWidth="1.4" />
            <rect x="326" y="344" width="50" height="8" rx="1.5" fill="#D4B58D" stroke="#2A3631" strokeWidth="1.4" />
          </g>

          <path d="M132 330V182C132 123 177.5 76 235 76C292.5 76 338 123 338 182V330" stroke="#2A3631" strokeWidth="1.4" fill="none" />
          <rect x="86" y="352" width="298" height="4" rx="2" fill="#C7B69B" opacity="0.5" />
        </svg>
      </figure>
    </section>
  )
}
