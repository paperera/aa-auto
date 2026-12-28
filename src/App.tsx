import { useRef, useState } from 'react'
import './App.css'

const mapsUrl =
  'https://www.google.com/maps/place/A+A+Auto+Services/@40.0533957,-76.3017158,17z/data=!3m1!4b1!4m6!3m5!1s0x89c6249a2440880d:0x332b238ae8f726db!8m2!3d40.0533957!4d-76.3017158!16s%2Fg%2F1tdnm1xd'
const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=301+E+Liberty+St+%231%2C+Lancaster%2C+PA+17602'
const phoneUrl = 'tel:+17173942206'

const services = [
  {
    number: '01',
    title: 'Auto repair',
    description:
      'Quality repairs for all makes, with a clear explanation of what your car needs.',
    icon: 'wrench',
  },
  {
    number: '02',
    title: 'Pennsylvania state inspections',
    description:
      'Get your Pennsylvania inspection taken care of by a local, owner-run shop.',
    icon: 'inspection',
  },
  {
    number: '03',
    title: 'Maintenance & oil changes',
    description:
      'Stay on top of routine upkeep with practical service from a familiar face.',
    icon: 'search',
  },
] as const

const reviews = [
  {
    name: 'Chris Coburn',
    age: '2 years ago',
    summary:
      'A five-year customer recommends Harrison for fair prices, dependable repairs, and the trust built over time.',
    detail: 'The reviewer says the shop has consistently taken good care of the family’s cars.',
  },
  {
    name: 'Kiersha Lombardo',
    age: '1 year ago',
    summary:
      'Found the team helpful and welcoming, even without knowing much about what her car needed.',
    detail: 'A friendly shop dog made the visit even better.',
  },
  {
    name: 'Peter Radle',
    age: '5 years ago',
    summary:
      'A longtime customer says his family has trusted Harrison’s solo-run shop for more than 20 years.',
    detail: 'He appreciates the owner’s down-to-earth approach and reliable work.',
  },
  {
    name: 'Suzan Matos',
    age: '9 years ago',
    summary:
      'A decade-long customer continues bringing the family’s vehicles to Harry for prompt, fairly priced service.',
    detail: 'She describes the shop as honest and dependable.',
  },
  {
    name: 'Jennifer H. (Jenn, nej)',
    age: '4 years ago',
    summary:
      'Appreciated the helpful, friendly service when the shop worked on her daughter’s car.',
    detail: 'The reviewer said her daughter was happy with the visit, too.',
  },
]

function Icon({
  name,
  size = 22,
}: {
  name: 'wrench' | 'inspection' | 'search' | 'arrow' | 'pin' | 'phone' | 'menu' | 'close'
  size?: number
}) {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  }

  switch (name) {
    case 'wrench':
      return (
        <svg {...shared}>
          <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3.5 17.5a2.1 2.1 0 0 0 3 3l4.8-4.8a5 5 0 0 0 6.4-6.4l-3.1 3.1-3.5-.7-.7-3.5 3.1-3.1Z" />
        </svg>
      )
    case 'inspection':
      return (
        <svg {...shared}>
          <path d="M12 3 4.5 6v5.3c0 4.5 3 7.7 7.5 9.7 4.5-2 7.5-5.2 7.5-9.7V6L12 3Z" />
          <path d="m8.8 12.2 2.1 2.1 4.4-4.6" />
        </svg>
      )
    case 'search':
      return (
        <svg {...shared}>
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4.5 4.5M10.8 7.5v6.6M7.5 10.8h6.6" />
        </svg>
      )
    case 'arrow':
      return (
        <svg {...shared}>
          <path d="M4.5 12h14M13 5.5l6.5 6.5-6.5 6.5" />
        </svg>
      )
    case 'pin':
      return (
        <svg {...shared}>
          <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      )
    case 'phone':
      return (
        <svg {...shared}>
          <path d="M7.3 3.7 9.5 7l-1.6 2a14 14 0 0 0 7.1 7.1l2-1.6 3.3 2.2-.8 3.1a2 2 0 0 1-2.2 1.5C9.5 20.2 3.8 14.5 2.7 6.7a2 2 0 0 1 1.5-2.2l3.1-.8Z" />
        </svg>
      )
    case 'menu':
      return (
        <svg {...shared}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      )
    case 'close':
      return (
        <svg {...shared}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      )
  }
}

function Stars({ label = '5 out of 5 stars' }: { label?: string }) {
  return (
    <span className="stars" role="img" aria-label={label}>
      {'★★★★★'}
    </span>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const reviewsTrack = useRef<HTMLDivElement>(null)

  const closeMenu = () => setMenuOpen(false)
  const scrollReviews = (direction: -1 | 1) => {
    const track = reviewsTrack.current
    const card = track?.querySelector<HTMLElement>('.review-card')

    if (track && card) {
      track.scrollBy({
        left: direction * (card.offsetWidth + 15),
        behavior: 'smooth',
      })
    }
  }

  return (
    <>
      <div className="topline">
        <div className="topline-inner">
          <span>Owner-run auto care in Lancaster, PA</span>
          <a href={phoneUrl}>
            <Icon name="phone" size={15} />
            <span>(717) 394-2206</span>
          </a>
        </div>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="A A Auto Services home">
          <span className="brand-mark" aria-hidden="true">
            <span>A</span>
            <span>A</span>
          </span>
          <span className="brand-name">
            <strong>A A Auto Services</strong>
            <small>Lancaster, Pennsylvania</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>

        <nav
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#about" onClick={closeMenu}>Why A A Auto</a>
          <a href="#reviews" onClick={closeMenu}>Reviews</a>
          <a href="#visit" onClick={closeMenu}>Find us</a>
          <a className="button button-dark nav-cta" href={phoneUrl} onClick={closeMenu}>
            Call the shop <Icon name="arrow" size={17} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> A neighborhood shop since 1999</p>
            <h1>Good car care.<br /><em>No guesswork.</em></h1>
            <p className="hero-description">
              Thoughtful repairs, honest advice, and a team that treats your time
              like it matters. Right here in Lancaster, Pennsylvania.
            </p>
            <div className="hero-actions">
              <a className="button button-lime" href={phoneUrl}>
                <Icon name="phone" size={18} /> (717) 394-2206
              </a>
              <a className="text-link" href="#services">
                Explore services <Icon name="arrow" size={17} />
              </a>
            </div>
            <div className="hero-proof">
              <div className="google-mark" aria-hidden="true">G</div>
              <div>
                <div className="proof-rating"><Stars label="4.8 out of 5 stars" /> <strong>4.8</strong></div>
                <a href={mapsUrl} target="_blank" rel="noreferrer">Based on 11 Google reviews</a>
              </div>
            </div>
          </div>
          <div className="hero-image-wrap">
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1400&q=85"
              alt="A mechanic working on a vehicle in an auto repair shop"
            />
            <div className="image-caption">
              <span className="caption-dot" />
              <span>One mechanic. A familiar face.</span>
            </div>
            <div className="hero-sticker" aria-label="Local Lancaster auto care">
              <span>LANCASTER</span>
              <strong>LOCAL<br />AUTO CARE</strong>
              <span className="sticker-star" aria-hidden="true">✳</span>
            </div>
          </div>
          <a className="scroll-cue" href="#services" aria-label="Scroll to services">
            <span /> Scroll to explore
          </a>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> How we can help</p>
              <h2>Care that keeps<br />you moving.</h2>
            </div>
            <p className="section-intro">
              From a routine check to the repair you’ve been putting off, get
              quality service and a clear next step.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span className="service-number">{service.number}</span>
                  <span className="service-icon"><Icon name={service.icon} size={25} /></span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href={phoneUrl} aria-label={`Call to ask about ${service.title}`}>
                  Ask us about it <Icon name="arrow" size={17} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-photo">
            <img
              src="https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1200&q=85"
              alt="A car ready for the road"
              loading="lazy"
            />
            <span className="photo-tag">Serving Lancaster since 1999</span>
          </div>
          <div className="about-copy">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> The A A difference</p>
            <h2>Good work starts<br />with a good conversation.</h2>
            <p>
              A A Auto Services is a longtime, solo-run repair and maintenance
              shop in Lancaster. Owner Harrison Nguyen—also listed as Harry or
              Hung—has served local drivers since 1999. The business has an A+
              BBB rating and has been BBB accredited since 2009.
            </p>
            <div className="about-quote">
              <span className="quote-mark" aria-hidden="true">“</span>
              <div>
                <strong>One owner. One-on-one service.</strong>
                <span>Independent, local, and focused on doing right by your car.</span>
              </div>
            </div>
            <a
              className="button button-lime"
              href="https://www.bbb.org/us/pa/lancaster/profile/auto-repair/a-a-auto-service-0241-152530470"
              target="_blank"
              rel="noreferrer"
            >
              BBB accredited · A+ rated <Icon name="arrow" size={17} />
            </a>
          </div>
        </section>

        <section className="reviews-section section-pad" id="reviews">
          <div className="section-heading review-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Neighbor approved</p>
              <h2>Kind words.<br />Real people.</h2>
            </div>
            <div className="review-tools">
              <div className="review-score">
                <div className="score-top"><span className="google-mark" aria-hidden="true">G</span><strong>4.8</strong></div>
                <Stars label="4.8 out of 5 stars" />
                <a href={mapsUrl} target="_blank" rel="noreferrer">11 Google reviews <Icon name="arrow" size={15} /></a>
              </div>
              <div className="review-scroll-controls" aria-label="Review scroller controls">
                <button type="button" aria-label="Scroll reviews left" onClick={() => scrollReviews(-1)}>
                  <Icon name="arrow" size={17} />
                </button>
                <button type="button" aria-label="Scroll reviews right" onClick={() => scrollReviews(1)}>
                  <Icon name="arrow" size={17} />
                </button>
              </div>
            </div>
          </div>

          <div
            className="review-grid"
            ref={reviewsTrack}
            role="region"
            aria-label="Public Google review summaries"
            tabIndex={0}
          >
            {reviews.map((review) => (
              <article className="review-card" key={review.name}>
                <div className="review-card-top">
                  <Stars />
                  <span className="review-age">{review.age}</span>
                </div>
                <p className="review-summary">{review.summary}</p>
                <p className="review-detail">{review.detail}</p>
                <div className="review-author">
                  <span className="author-avatar" aria-hidden="true">{review.name.charAt(0)}</span>
                  <strong>{review.name}</strong>
                  <span className="google-mini" aria-hidden="true">G</span>
                </div>
              </article>
            ))}
          </div>
          <p className="review-disclaimer">
            Paraphrased summaries of five written reviews visible in the public listing. Google lists 11 reviews total. <a href={mapsUrl} target="_blank" rel="noreferrer">View all reviews on Google <Icon name="arrow" size={14} /></a>
          </p>
        </section>

        <section className="visit-section" id="visit">
          <div className="visit-copy">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Plan your visit</p>
            <h2>Good care is<br />right around<br />the corner.</h2>
            <div className="visit-details">
              <div className="visit-detail">
                <span className="detail-icon"><Icon name="pin" size={20} /></span>
                <div>
                  <strong>Google Maps address</strong>
                  <span>301 E Liberty St #1<br />Lancaster, PA 17602</span>
                </div>
              </div>
              <div className="visit-detail">
                <span className="detail-icon"><Icon name="phone" size={19} /></span>
                <div>
                  <strong>Call ahead</strong>
                  <a href={phoneUrl}>(717) 394-2206</a>
                </div>
              </div>
            </div>
            <a className="button button-lime visit-button" href={directionsUrl} target="_blank" rel="noreferrer">
              Get directions <Icon name="arrow" size={17} />
            </a>
            <p className="location-note">Directory listings vary on the building number. Call ahead to confirm the entrance and current hours.</p>
          </div>
          <div className="map-panel">
            <iframe
              title="Map showing A A Auto Services in Lancaster, Pennsylvania"
              src="https://maps.google.com/maps?q=301%20E%20Liberty%20St%20%231%2C%20Lancaster%2C%20PA%2017602&t=&z=15&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a className="map-link" href={directionsUrl} target="_blank" rel="noreferrer">
              <Icon name="pin" size={17} /> 301 E Liberty St #1, Lancaster <Icon name="arrow" size={16} />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home" aria-label="A A Auto Services home">
          <span className="brand-mark" aria-hidden="true"><span>A</span><span>A</span></span>
          <span className="brand-name"><strong>A A Auto Services</strong><small>Lancaster, Pennsylvania</small></span>
        </a>
        <p>Independent auto repair and maintenance, since 1999.</p>
        <a className="footer-phone" href={phoneUrl}><Icon name="phone" size={16} /> (717) 394-2206</a>
        <span className="copyright">© A A Auto Services · Lancaster, Pennsylvania</span>
      </footer>
    </>
  )
}

export default App
