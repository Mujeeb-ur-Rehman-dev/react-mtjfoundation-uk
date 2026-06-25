import { useEffect, useState } from 'react'

const LEGACY_HOME_URL = '/legacy/index.html'

function ensureScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`)
    if (existing) {
      if (existing.dataset.loaded === 'true') resolve()
      else existing.addEventListener('load', () => resolve(), { once: true })
      return
    }

    const script = document.createElement('script')
    script.src = src
    script.async = true
    script.addEventListener('load', () => {
      script.dataset.loaded = 'true'
      resolve()
    })
    script.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)))
    document.body.appendChild(script)
  })
}

function initOwlCarousels($) {
  const $appealsList = $('.appeals-list ul.elementor-icon-list-items')
  if ($appealsList.length) {
    $appealsList.addClass('owl-carousel')
    if (!$appealsList.hasClass('owl-loaded')) {
      $appealsList.owlCarousel({
        loop: false,
        center: false,
        margin: 0,
        nav: false,
        dots: false,
        responsive: {
          0: { items: 3, margin: 10, loop: true, autoWidth: true, center: true },
          600: { autoWidth: true, loop: true, center: true, items: 3, margin: 20 },
          1000: { items: 6 },
        },
      })
    }
  }

  const $donation = $('.donation-carousel .elementor-widget-wrap.elementor-element-populated')
  if ($donation.length) {
    $donation.addClass('owl-carousel')
    if (!$donation.hasClass('owl-loaded')) {
      $donation.owlCarousel({
        margin: 20,
        items: 4,
        nav: true,
        dots: false,
        loop: true,
        responsive: {
          0: { items: 2, nav: false, dots: true, center: true, autoWidth: true },
          800: { items: 2, nav: false, dots: true, autoWidth: true, center: true },
          1050: { items: 4, nav: false, dots: true },
          1100: { items: 4 },
        },
      })
    }
  }

  const $threeBox = $('.three-box-slider .elementor-container.elementor-column-gap-default')
  if ($threeBox.length) {
    $threeBox.addClass('owl-carousel')
    if (!$threeBox.hasClass('owl-loaded')) {
      $threeBox.owlCarousel({
        margin: 20,
        items: 3,
        nav: false,
        dots: false,
        loop: true,
        responsive: {
          0: { items: 1, nav: false, dots: true, center: true },
          768: { items: 3, nav: false, dots: true, center: true },
          1025: { items: 3, nav: false, dots: true },
          1100: { items: 3 },
        },
      })
    }
  }
}

export default function Home() {
  const [html, setHtml] = useState('')

  useEffect(() => {
    let cancelled = false
    let previousBodyClassName = document.body.className

    async function loadLegacy() {
      const res = await fetch(LEGACY_HOME_URL, { cache: 'no-cache' })
      const text = await res.text()
      const doc = new DOMParser().parseFromString(text, 'text/html')
      doc.querySelector('a.skip-link')?.remove()
      doc.querySelector('noscript')?.remove()
      doc.querySelector('header.elementor-location-header')?.remove()
      const legacyBody = doc.body

      if (cancelled) return

      document.body.className = legacyBody.className
      setHtml(legacyBody.innerHTML)
    }

    loadLegacy()

    return () => {
      cancelled = true
      document.body.className = previousBodyClassName
    }
  }, [])

  useEffect(() => {
    if (!html) return
    let disposed = false

    async function init() {
      await ensureScript('/ajax.googleapis.com/ajax/libs/jquery/2.1.1/jquery.min.js')
      await ensureScript('/cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.9.0/slick.min.js')
      await ensureScript('/cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/owl.carousel.min.js')
      await ensureScript('/wp-content/plugins/elementor/assets/lib/swiper/v8/swiper.min94a4.js')
      await ensureScript('/wp-content/themes/hello-elementor-child/js/script5152.js')

      if (disposed) return

      const $ = window.jQuery
      if (!$ || !$.fn || !$.fn.owlCarousel) return

      $(function () {
        initOwlCarousels($)
      })
    }

    init()

    return () => {
      disposed = true
    }
  }, [html])

  return <div dangerouslySetInnerHTML={{ __html: html }} />
}
