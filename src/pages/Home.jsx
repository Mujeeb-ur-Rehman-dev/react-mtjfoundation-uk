import { useEffect, useMemo, useState } from 'react'

const actionCards = [
  {
    title: 'Healthcare',
    href: '/legacy/medical-healthcare/index.html',
    image: '/wp-content/uploads/2026/01/Healthcare-1.webp',
  },
  {
    title: 'Water Relief',
    href: '/legacy/clean-water/index.html',
    image: '/wp-content/uploads/2026/01/Water-Relief-1.webp',
  },
  {
    title: 'Palestine Relief',
    href: '/legacy/emergency-relief-palestine/index.html',
    image: '/wp-content/uploads/2026/01/Palestine-Emergency-Relief-1.webp',
  },
  {
    title: 'Education',
    href: '/legacy/education/index.html',
    image: '/wp-content/uploads/2026/01/Education-1.webp',
  },
]

const impactCards = [
  {
    stat: '100,000+',
    label: 'People helped during the floods in Pakistan',
    icon: '/wp-content/uploads/2025/10/help.svg',
  },
  {
    stat: '500,000+',
    label: 'Free tests and medicines provided',
    icon: '/wp-content/uploads/2025/10/medicine.svg',
  },
  {
    stat: '350,000+',
    label: 'People given access to clean water',
    icon: '/wp-content/uploads/2025/08/Group-5320.svg',
  },
  {
    stat: '10,000+',
    label: 'Scholarships gifted to students',
    icon: '/wp-content/uploads/2025/10/scholership.svg',
  },
]

const footerColumns = [
  {
    title: 'Our Appeals',
    links: [
      { label: 'Home', href: '/legacy/index.html' },
      { label: 'Zakat', href: '/legacy/zakat/index.html' },
      { label: 'Sadaqah', href: '/legacy/sadaqah-jariyah/index.html' },
    ],
  },
  {
    title: 'What We Do',
    links: [
      { label: 'Water Relief', href: '/legacy/clean-water/index.html' },
      { label: 'Food Support', href: '/legacy/food-relief/index.html' },
      { label: 'Education', href: '/legacy/education/index.html' },
      { label: 'Healthcare', href: '/legacy/medical-health/index.html' },
    ],
  },
  {
    title: 'Useful Links',
    links: [
      { label: 'About Us', href: '/legacy/about-us/index.html' },
      { label: 'Contact Us', href: '/legacy/contact-us/index.html' },
      { label: 'Volunteer', href: '/legacy/volunteer/index.html' },
      { label: 'Events', href: '/legacy/events/index.html' },
      { label: 'Our Team', href: '/legacy/our-team/index.html' },
      { label: 'Privacy Policy', href: '/legacy/privacy-policy/index.html' },
    ],
  },
]

const socialLinks = [
  { label: 'Instagram', short: 'IG', href: 'https://www.instagram.com/mtjf_canada/' },
  { label: 'Facebook', short: 'FB', href: 'https://www.facebook.com/mtjfcanada/' },
  { label: 'LinkedIn', short: 'IN', href: 'http://www.linkedin.com/' },
  { label: 'YouTube', short: 'YT', href: 'https://www.youtube.com/@mtjfoundationcanada5022' },
  { label: 'X', short: 'X', href: 'https://twitter.com/mtjfcanada' },
]

const LEBANON_DONATE_HREF = '/legacy/indexcc1b.html?form=FUNEBFWDGUD'
const LEBANON_BANNER_DESKTOP = '/wp-content/uploads/2026/06/Lebanon-Emergency-Banner_Desktop-01-scaled.png'
const LEBANON_BANNER_MOBILE = '/wp-content/uploads/2026/06/Lebanon-Emergency-Banner_Mobile-02-1024x730.png'
const STAMP_MASK = '/wp-content/uploads/2025/08/Group-5347.png'

function useMediaQuery(query) {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia(query)
    const update = () => setMatches(mql.matches)
    update()
    mql.addEventListener('change', update)
    return () => mql.removeEventListener('change', update)
  }, [query])

  return matches
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21.35 10.55 20C5.4 15.24 2 12.09 2 8.25A5.2 5.2 0 0 1 7.25 3C9.04 3 10.76 3.84 12 5.16 13.24 3.84 14.96 3 16.75 3A5.2 5.2 0 0 1 22 8.25c0 3.84-3.4 6.99-8.55 11.76L12 21.35Z"
        fill="currentColor"
      />
    </svg>
  )
}

function Carousel({ items, perView, renderItem, className }) {
  const pages = Math.max(1, Math.ceil(items.length / perView))
  const [page, setPage] = useState(0)

  useEffect(() => {
    setPage((p) => Math.min(p, pages - 1))
  }, [pages])

  const goPrev = () => setPage((p) => (p - 1 + pages) % pages)
  const goNext = () => setPage((p) => (p + 1) % pages)

  return (
    <div className={className}>
      <div className="mtj-carousel">
        <button type="button" className="mtj-carousel__arrow mtj-carousel__arrow--left" onClick={goPrev}>
          <img src="/wp-content/uploads/2025/08/leftarrow.png" alt="" aria-hidden="true" />
        </button>
        <div className="mtj-carousel__viewport">
          <div className="mtj-carousel__track" style={{ transform: `translateX(${-100 * page}%)` }}>
            {items.map((item, idx) => (
              <div key={idx} className="mtj-carousel__slide" style={{ flexBasis: `${100 / perView}%` }}>
                {renderItem(item)}
              </div>
            ))}
          </div>
        </div>
        <button type="button" className="mtj-carousel__arrow mtj-carousel__arrow--right" onClick={goNext}>
          <img src="/wp-content/uploads/2025/08/arrowright.png" alt="" aria-hidden="true" />
        </button>
      </div>
      <div className="mtj-carousel__dots" role="tablist" aria-label="Carousel pages">
        {Array.from({ length: pages }).map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === page ? 'is-active' : ''}
            onClick={() => setPage(i)}
            aria-label={`Page ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

function StampPhotoCard({ item }) {
  return (
    <a className="mtj-stampPhoto" href={item.href} style={{ ['--mtj-stamp-mask']: `url(${STAMP_MASK})` }}>
      <img className="mtj-stampPhoto__img" src={item.image} alt={item.title} />
      <div className="mtj-stampPhoto__label">
        <span>{item.title}</span>
        <img
          className="mtj-stampPhoto__labelIcon"
          src="/wp-content/uploads/2025/08/Icon-feather-arrow-right-circle.png"
          alt=""
          aria-hidden="true"
        />
      </div>
    </a>
  )
}

function ImpactStat({ item }) {
  return (
    <article className="mtj-impactStat">
      <div className="mtj-impactStat__icon">
        <img src={item.icon} alt="" aria-hidden="true" />
      </div>
      <div className="mtj-impactStat__stat">{item.stat}</div>
      <div className="mtj-impactStat__label">{item.label}</div>
    </article>
  )
}

function LebanonHero() {
  const isMobile = useMediaQuery('(max-width: 860px)')
  const banner = isMobile ? LEBANON_BANNER_MOBILE : LEBANON_BANNER_DESKTOP

  return (
    <section className="mtj-lebanonHero">
      <div className="mtj-shell">
        <div className="mtj-lebanonHero__frame">
          <img className="mtj-lebanonHero__bg" src={banner} alt="" aria-hidden="true" />
          <div className="mtj-lebanonHero__content">
            <h1 className="mtj-lebanonHero__title">LEBANON EMERGENCY</h1>
            <p className="mtj-lebanonHero__text">
              The crisis in Lebanon is growing every day. Over 1.1 million people have been forced from
              their homes, more than 390,000 of them children, crowded into shelters with no food, no
              hygiene, and no way to cook a meal.
            </p>
            <a className="mtj-lebanonHero__cta" href={LEBANON_DONATE_HREF}>
              <span className="mtj-lebanonHero__ctaIcon">
                <HeartIcon />
              </span>
              Donate Now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function NewsletterSection() {
  return (
    <section className="mtj-newsletter">
      <div className="mtj-shell mtj-newsletter__inner">
        <div className="mtj-newsletter__title">
          <img className="mtj-newsletter__titleIcon" src="/wp-content/uploads/2025/09/Group-5306.png" alt="" />
          <h2>ADD IMPACT TO YOUR INBOX</h2>
        </div>
        <div className="mtj-newsletter__formWrap" style={{ ['--mtj-stamp-mask']: `url(${STAMP_MASK})` }}>
          <form
            className="mtj-newsletterForm"
            onSubmit={(event) => {
              event.preventDefault()
            }}
          >
            <div className="mtj-newsletterForm__row">
              <label>
                <span>First Name</span>
                <input type="text" placeholder="First Name" />
              </label>
              <label>
                <span>Last Name</span>
                <input type="text" placeholder="Last Name" />
              </label>
            </div>
            <label className="mtj-newsletterForm__block">
              <span>Email Address</span>
              <input type="email" placeholder="Email Address" />
            </label>
            <label className="mtj-newsletterForm__consent">
              <input type="checkbox" />
              <span>Yes, keep me informed about MTJF programs and upcoming campaigns</span>
            </label>
            <button type="submit" className="mtj-newsletterForm__submit">
              Sign Up Now
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="mtj-footer">
      <div className="mtj-shell mtj-footer__main">
        <div className="mtj-footer__brand">
          <a href="/legacy/index.html">
            <img src="/wp-content/uploads/2022/12/footer-logo.png" alt="MTJF Canada" />
          </a>
        </div>
        {footerColumns.map((column) => (
          <div key={column.title} className="mtj-footer__column">
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mtj-shell mtj-footer__bottom">
        <p>
          Copyright 2026 MTJ Foundation is a registered charity with the Canada Revenue Agency. CRA
          no. 780700423 RR 0001. All rights reserved.
        </p>
        <div className="mtj-footer__socials">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} aria-label={link.label} target="_blank" rel="noreferrer">
              {link.short}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default function Home() {
  const isMobile = useMediaQuery('(max-width: 860px)')
  const actionPerView = isMobile ? 1 : 2
  const impactPerView = isMobile ? 1 : 4

  const actionItems = useMemo(() => actionCards, [])
  const impactItems = useMemo(() => impactCards, [])

  return (
    <div className="mtj-home">
      <LebanonHero />

      <section className="mtj-actionsSection">
        <div className="mtj-shell">
          <div className="mtj-actionsSection__head">
            <h2>
              READY TO MAKE A DIFFERENCE?
              <br />
              ACT TODAY
            </h2>
            <p>
              Provide food, clean water or emergency relief, where needed most. Your support brings care,
              relief, and dignity to those struggling every day.
            </p>
          </div>
          <Carousel
            className="mtj-actionsSection__carousel"
            items={actionItems}
            perView={actionPerView}
            renderItem={(item) => <StampPhotoCard item={item} />}
          />
        </div>
      </section>

      <section className="mtj-impactSection">
        <div className="mtj-shell">
          <div className="mtj-impactSection__frame" style={{ ['--mtj-stamp-mask']: `url(${STAMP_MASK})` }}>
            <div className="mtj-impactSection__head">
              <div className="mtj-impactSection__eyebrow">Our Work For Humanity</div>
              <h2>THE IMPACT OF YOUR DONATIONS</h2>
            </div>
            <Carousel
              className="mtj-impactSection__carousel"
              items={impactItems}
              perView={impactPerView}
              renderItem={(item) => <ImpactStat item={item} />}
            />
          </div>
        </div>
      </section>

      <section className="mtj-video">
        <div className="mtj-shell">
          <div className="mtj-video__frame">
            <iframe
              src="https://www.youtube.com/embed/KPg1Ux3juAU?rel=0"
              title="MTJF campaign video"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <NewsletterSection />

      <Footer />
    </div>
  )
}
