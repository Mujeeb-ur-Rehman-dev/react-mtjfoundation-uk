import { useEffect, useRef, useState } from 'react'

export default function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileHeaderRef = useRef(null)

  const handleMobileDropdownClick = (e) => {
    const link = e.target.closest('a')
    if (!link) return

    const li = link.closest('li.menu-item-has-children')
    if (!li) return

    const dropdownNav = e.currentTarget
    if (!dropdownNav.contains(li)) return

    if (link.classList.contains('elementor-item')) {
      e.preventDefault()
      const siblings = li.parentElement?.children || []
      for (const sibling of siblings) {
        const siblingLink = sibling?.querySelector?.(':scope > a.elementor-item')
        siblingLink?.classList?.remove('highlighted')
      }
      link.classList.toggle('highlighted')
    }
  }

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    if (mobileOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = prevOverflow || ''

    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [mobileOpen])

  useEffect(() => {
    const el = mobileHeaderRef.current
    if (!el) return

    const update = () => {
      const h = el.getBoundingClientRect().height || 0
      document.documentElement.style.setProperty('--mtj-mobile-header-h', `${Math.ceil(h)}px`)
    }

    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <header
      data-elementor-type="header"
      data-elementor-id="18"
      className="elementor elementor-18 elementor-location-header"
      style={{ position: 'sticky', top: 0, zIndex: 9995 }}
    >
      <style>{`
        .elementor-element-f502bbe { position: relative; z-index: 9995; }
        .elementor-element-f502bbe .elementor-element-4762f64 { position: relative; }
        .elementor-element-f502bbe .elementor-nav-menu__container.elementor-nav-menu--dropdown {
          position: fixed;
          top: var(--mtj-mobile-header-h, 70px);
          left: 0;
          right: 0;
          width: 100vw;
          height: calc(100vh - var(--mtj-mobile-header-h, 70px));
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          margin-top: 0 !important;
          background: #0b212a;
          z-index: 9998;
        }
        .elementor-element-f502bbe .elementor-nav-menu__container.elementor-nav-menu--dropdown[aria-hidden="true"] {
          display: none;
        }
        .elementor-element-f502bbe .elementor-nav-menu__container.elementor-nav-menu--dropdown[aria-hidden="false"] {
          display: block;
        }
        .elementor-element-f502bbe .elementor-nav-menu__container.elementor-nav-menu--dropdown .menu-item-has-children > .sub-menu {
          display: none;
        }
        .elementor-element-f502bbe .elementor-nav-menu__container.elementor-nav-menu--dropdown .menu-item-has-children > a.highlighted + .sub-menu {
          display: block;
        }
      `}</style>
      <section className="elementor-section elementor-top-section elementor-element elementor-element-dc1379a elementor-hidden-mobile elementor-section-full_width elementor-section-content-middle elementor-section-height-default elementor-section-height-default">
        <div className="elementor-container elementor-column-gap-default">
          <div className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-7155aa7">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-ee62162 elementor-widget__width-initial elementor-widget elementor-widget-image">
                <div className="elementor-widget-container">
                  <a href="/legacy/index.html">
                    <img
                      loading="eager"
                      width="115"
                      height="50"
                      src="/wp-content/uploads/2022/12/MTJF-Side-Logo.png"
                      className="attachment-full size-full wp-image-17194"
                      alt=""
                    />
                  </a>
                </div>
              </div>

              <div className="elementor-element elementor-element-2f20599 elementor-widget__width-auto elementor-widget-mobile__width-auto elementor-nav-menu--stretch elementor-nav-menu__text-align-center elementor-nav-menu--dropdown-tablet elementor-nav-menu--toggle elementor-nav-menu--burger elementor-widget elementor-widget-nav-menu">
                <div className="elementor-widget-container">
                  <nav
                    aria-label="Menu"
                    className="elementor-nav-menu--main elementor-nav-menu__container elementor-nav-menu--layout-horizontal e--pointer-underline e--animation-grow"
                  >
                    <ul className="elementor-nav-menu">
                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-26">
                        <a href="#" className="elementor-item elementor-item-anchor">
                          Religious Giving
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17723">
                            <a href="/legacy/zakat/index.html" className="elementor-sub-item">
                              Zakat
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17724">
                            <a href="/legacy/sadaqah-jariyah/index.html" className="elementor-sub-item">
                              Sadaqah
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-20385">
                            <a href="/legacy/food-relief/index.html" className="elementor-sub-item">
                              Ration Program
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-21340">
                            <a
                              href="/legacy/indexebef.html?form=automate-your-giving"
                              className="elementor-sub-item"
                            >
                              Automated Giving
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-27">
                        <a href="#" className="elementor-item elementor-item-anchor">
                          Emergencies
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-21550">
                            <a href="/legacy/emergency-relief-lebanon/index.html" className="elementor-sub-item">
                              EMERGENCY RELIEF – Lebanon
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17725">
                            <a href="/legacy/emergency-relief-palestine/index.html" className="elementor-sub-item">
                              Palestine Relief
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-appeal menu-item-19826">
                            <a href="/legacy/appeal/sri-lanka-floods/index.html" className="elementor-sub-item">
                              Sri Lanka Floods
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-28">
                        <a href="#" className="elementor-item elementor-item-anchor">
                          Support Campaigns
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-21336">
                            <a href="/legacy/apna-ghar/index.html" className="elementor-sub-item">
                              Apna Ghar
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18446">
                            <a href="/legacy/medical-healthcare/index.html" className="elementor-sub-item">
                              Medical Care / Health
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18450">
                            <a href="/legacy/food-relief/index.html" className="elementor-sub-item">
                              Food Relief
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18447">
                            <a href="/legacy/kasb/index.html" className="elementor-sub-item">
                              KASB
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-19554">
                            <a href="/legacy/hot-meals/index.html" className="elementor-sub-item">
                              Hot Meals
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18449">
                            <a href="/legacy/education/index.html" className="elementor-sub-item">
                              Education
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18451">
                            <a href="/legacy/clean-water/index.html" className="elementor-sub-item">
                              Clean Water
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-25">
                        <a href="#" className="elementor-item elementor-item-anchor">
                          Who We Are
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17727">
                            <a href="/legacy/blogs/index.html" className="elementor-sub-item">
                              Blogs
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18454">
                            <a href="/legacy/reports/index.html" className="elementor-sub-item">
                              Reports
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17728">
                            <a href="/legacy/about-us/index.html" className="elementor-sub-item">
                              About Us
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17731">
                            <a href="/legacy/our-team/index.html" className="elementor-sub-item">
                              Our Team
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-29">
                        <a href="#" className="elementor-item elementor-item-anchor">
                          Get Involved
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-19113">
                            <a href="/legacy/volunteer/index.html" className="elementor-sub-item">
                              Volunteer
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17730">
                            <a href="/legacy/events/index.html" className="elementor-sub-item">
                              Events
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18456">
                            <a href="/legacy/work-with-us/index.html" className="elementor-sub-item">
                              Careers
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17729">
                            <a href="/legacy/contact-us/index.html" className="elementor-sub-item">
                              Contact Us
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-17274">
                        <a href="/legacy/indexc06b.html?form=Quick-Donate" className="elementor-item">
                          Donate Now
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>

              <div className="elementor-element elementor-element-3175dc8 elementor-widget__width-initial quick-donation elementor-hidden-tablet elementor-hidden-mobile elementor-widget elementor-widget-button">
                <div className="elementor-widget-container">
                  <div className="elementor-button-wrapper">
                    <a
                      className="elementor-button elementor-button-link elementor-size-sm"
                      href="/legacy/indexc06b.html?form=Quick-Donate"
                    >
                      <span className="elementor-button-content-wrapper">
                        <span className="elementor-button-icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            id="Group_5152"
                            data-name="Group 5152"
                            width="20.096"
                            height="16.447"
                            viewBox="0 0 20.096 16.447"
                          >
                            <path
                              id="Path_115"
                              data-name="Path 115"
                              d="M17.953,20.546l-.274-.021a9.939,9.939,0,0,0-1.455-.057.263.263,0,0,0-.169.08c-.48.48-.962.931-1.249,1.181a1.9,1.9,0,0,1-1.524.45,1.882,1.882,0,0,1-1.329-.881.6.6,0,0,1,.082-.738L15.56,17,14.025,15.42a4.584,4.584,0,0,0-6.626,0,4.959,4.959,0,0,0,0,6.859l2.4,2.479,5.454,5.509a.626.626,0,0,0,.461.18,1.015,1.015,0,0,0,.7-.313.855.855,0,0,0,.132-1.174l-3.006-3.038a.234.234,0,0,1,.332-.331l3.006,3.035.2.2a.629.629,0,0,0,.457.178,1,1,0,0,0,.7-.313,1.04,1.04,0,0,0,.31-.71.659.659,0,0,0-.178-.466l-3.006-3.038a.236.236,0,0,1,0-.331.233.233,0,0,1,.329,0l3.2,3.234a.625.625,0,0,0,.457.178,1.006,1.006,0,0,0,.7-.313,1.04,1.04,0,0,0,.31-.71.644.644,0,0,0-.183-.466l-3-3.035a.234.234,0,1,1,.331-.331l3.2,3.231a.851.851,0,0,0,1.16-.135,1.018,1.018,0,0,0,.313-.708A.64.64,0,0,0,22,24.625l-4.045-4.091Z"
                              transform="translate(-6.022 -14)"
                              fill="#eac1a3"
                            ></path>
                            <path
                              id="Path_116"
                              data-name="Path 116"
                              d="M42.115,14.029a7.66,7.66,0,0,0-3.956,2.313l-4.493,4.536a.127.127,0,0,0-.018.155,1.454,1.454,0,0,0,1.007.667,1.436,1.436,0,0,0,1.149-.34c.278-.244.751-.688,1.224-1.16a.746.746,0,0,1,.47-.215,10.307,10.307,0,0,1,1.526.054,8.212,8.212,0,0,0,1.7.032,4.6,4.6,0,0,0,2.227-1.08.228.228,0,0,1,.327.045.234.234,0,0,1-.045.329,5.037,5.037,0,0,1-2.458,1.174,5.8,5.8,0,0,1-.824.029l3.679,3.716a1.122,1.122,0,0,1,.187.269L46,22.309a4.974,4.974,0,0,0,1.42-3.476A4.886,4.886,0,0,0,46.042,15.4a4.639,4.639,0,0,0-3.926-1.378Z"
                              transform="translate(-27.324 -13.987)"
                              fill="#eac1a3"
                            ></path>
                          </svg>
                        </span>
                        <span className="elementor-button-text">Quick Donate</span>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={mobileHeaderRef}
        className="elementor-section elementor-top-section elementor-element elementor-element-f502bbe elementor-hidden-desktop elementor-hidden-tablet elementor-section-boxed elementor-section-height-default elementor-section-height-default"
      >
        <div className="elementor-container elementor-column-gap-default">
          <div className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-48b4a28">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-2c287d2 elementor-widget__width-initial elementor-widget elementor-widget-image">
                <div className="elementor-widget-container">
                  <a href="/legacy/index.html">
                    <img
                      loading="eager"
                      width="115"
                      height="50"
                      src="/wp-content/uploads/2022/12/MTJF-Side-Logo.png"
                      className="attachment-full size-full wp-image-17194"
                      alt=""
                    />
                  </a>
                </div>
              </div>

              <div className="elementor-element elementor-element-4762f64 elementor-nav-menu--stretch elementor-nav-menu__text-align-center elementor-widget__width-auto elementor-widget-mobile__width-auto elementor-nav-menu--dropdown-tablet elementor-nav-menu--toggle elementor-nav-menu--burger elementor-widget elementor-widget-nav-menu">
                <div className="elementor-widget-container">
                  <nav
                    aria-label="Menu"
                    className="elementor-nav-menu--main elementor-nav-menu__container elementor-nav-menu--layout-horizontal e--pointer-underline e--animation-grow"
                  >
                    <ul id="menu-1-4762f64" className="elementor-nav-menu">
                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-26">
                        <a href="#" className="elementor-item elementor-item-anchor">
                          Religious Giving
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17723">
                            <a href="/legacy/zakat/index.html" className="elementor-sub-item">
                              Zakat
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17724">
                            <a href="/legacy/sadaqah-jariyah/index.html" className="elementor-sub-item">
                              Sadaqah
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-20385">
                            <a href="/legacy/food-relief/index.html" className="elementor-sub-item">
                              Ration Program
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-21340">
                            <a
                              href="/legacy/indexebef.html?form=automate-your-giving"
                              className="elementor-sub-item"
                            >
                              Automated Giving
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-27">
                        <a href="#" className="elementor-item elementor-item-anchor">
                          Emergencies
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-21550">
                            <a href="/legacy/emergency-relief-lebanon/index.html" className="elementor-sub-item">
                              EMERGENCY RELIEF – Lebanon
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17725">
                            <a href="/legacy/emergency-relief-palestine/index.html" className="elementor-sub-item">
                              Palestine Relief
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-appeal menu-item-19826">
                            <a href="/legacy/appeal/sri-lanka-floods/index.html" className="elementor-sub-item">
                              Sri Lanka Floods
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-28">
                        <a href="#" className="elementor-item elementor-item-anchor">
                          Support Campaigns
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-21336">
                            <a href="/legacy/apna-ghar/index.html" className="elementor-sub-item">
                              Apna Ghar
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18446">
                            <a href="/legacy/medical-healthcare/index.html" className="elementor-sub-item">
                              Medical Care / Health
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18450">
                            <a href="/legacy/food-relief/index.html" className="elementor-sub-item">
                              Food Relief
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18447">
                            <a href="/legacy/kasb/index.html" className="elementor-sub-item">
                              KASB
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-19554">
                            <a href="/legacy/hot-meals/index.html" className="elementor-sub-item">
                              Hot Meals
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18449">
                            <a href="/legacy/education/index.html" className="elementor-sub-item">
                              Education
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18451">
                            <a href="/legacy/clean-water/index.html" className="elementor-sub-item">
                              Clean Water
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-25">
                        <a href="#" className="elementor-item elementor-item-anchor">
                          Who We Are
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17727">
                            <a href="/legacy/blogs/index.html" className="elementor-sub-item">
                              Blogs
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18454">
                            <a href="/legacy/reports/index.html" className="elementor-sub-item">
                              Reports
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17728">
                            <a href="/legacy/about-us/index.html" className="elementor-sub-item">
                              About Us
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17731">
                            <a href="/legacy/our-team/index.html" className="elementor-sub-item">
                              Our Team
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-29">
                        <a href="#" className="elementor-item elementor-item-anchor">
                          Get Involved
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-19113">
                            <a href="/legacy/volunteer/index.html" className="elementor-sub-item">
                              Volunteer
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17730">
                            <a href="/legacy/events/index.html" className="elementor-sub-item">
                              Events
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18456">
                            <a href="/legacy/work-with-us/index.html" className="elementor-sub-item">
                              Careers
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17729">
                            <a href="/legacy/contact-us/index.html" className="elementor-sub-item">
                              Contact Us
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-17274">
                        <a href="/legacy/indexc06b.html?form=Quick-Donate" className="elementor-item">
                          Donate Now
                        </a>
                      </li>
                    </ul>
                  </nav>

                  <div
                    className={`elementor-menu-toggle${mobileOpen ? ' elementor-active' : ''}`}
                    role="button"
                    tabIndex="0"
                    aria-label="Menu Toggle"
                    aria-expanded={mobileOpen ? 'true' : 'false'}
                    onClick={() => setMobileOpen((v) => !v)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setMobileOpen((v) => !v)
                    }}
                  >
                    <i
                      aria-hidden="true"
                      role="presentation"
                      className="elementor-menu-toggle__icon--open eicon-menu-bar"
                    ></i>
                    <i
                      aria-hidden="true"
                      role="presentation"
                      className="elementor-menu-toggle__icon--close eicon-close"
                    ></i>
                  </div>

                  <nav
                    className="elementor-nav-menu--dropdown elementor-nav-menu__container"
                    aria-hidden={mobileOpen ? 'false' : 'true'}
                    onClick={handleMobileDropdownClick}
                  >
                    <ul id="menu-2-4762f64" className="elementor-nav-menu">
                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-26">
                        <a href="#" className="elementor-item elementor-item-anchor" tabIndex="-1">
                          Religious Giving
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17723">
                            <a href="/legacy/zakat/index.html" className="elementor-sub-item" tabIndex="-1">
                              Zakat
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17724">
                            <a
                              href="/legacy/sadaqah-jariyah/index.html"
                              className="elementor-sub-item"
                              tabIndex="-1"
                            >
                              Sadaqah
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-20385">
                            <a href="/legacy/food-relief/index.html" className="elementor-sub-item" tabIndex="-1">
                              Ration Program
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-21340">
                            <a
                              href="/legacy/indexebef.html?form=automate-your-giving"
                              className="elementor-sub-item"
                              tabIndex="-1"
                            >
                              Automated Giving
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-27">
                        <a href="#" className="elementor-item elementor-item-anchor" tabIndex="-1">
                          Emergencies
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-21550">
                            <a
                              href="/legacy/emergency-relief-lebanon/index.html"
                              className="elementor-sub-item"
                              tabIndex="-1"
                            >
                              EMERGENCY RELIEF – Lebanon
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17725">
                            <a
                              href="/legacy/emergency-relief-palestine/index.html"
                              className="elementor-sub-item"
                              tabIndex="-1"
                            >
                              Palestine Relief
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-appeal menu-item-19826">
                            <a
                              href="/legacy/appeal/sri-lanka-floods/index.html"
                              className="elementor-sub-item"
                              tabIndex="-1"
                            >
                              Sri Lanka Floods
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-28">
                        <a href="#" className="elementor-item elementor-item-anchor" tabIndex="-1">
                          Support Campaigns
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-21336">
                            <a href="/legacy/apna-ghar/index.html" className="elementor-sub-item" tabIndex="-1">
                              Apna Ghar
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18446">
                            <a
                              href="/legacy/medical-healthcare/index.html"
                              className="elementor-sub-item"
                              tabIndex="-1"
                            >
                              Medical Care / Health
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18450">
                            <a href="/legacy/food-relief/index.html" className="elementor-sub-item" tabIndex="-1">
                              Food Relief
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18447">
                            <a href="/legacy/kasb/index.html" className="elementor-sub-item" tabIndex="-1">
                              KASB
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-19554">
                            <a href="/legacy/hot-meals/index.html" className="elementor-sub-item" tabIndex="-1">
                              Hot Meals
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18449">
                            <a href="/legacy/education/index.html" className="elementor-sub-item" tabIndex="-1">
                              Education
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18451">
                            <a href="/legacy/clean-water/index.html" className="elementor-sub-item" tabIndex="-1">
                              Clean Water
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-25">
                        <a href="#" className="elementor-item elementor-item-anchor" tabIndex="-1">
                          Who We Are
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17727">
                            <a href="/legacy/blogs/index.html" className="elementor-sub-item" tabIndex="-1">
                              Blogs
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18454">
                            <a href="/legacy/reports/index.html" className="elementor-sub-item" tabIndex="-1">
                              Reports
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17728">
                            <a href="/legacy/about-us/index.html" className="elementor-sub-item" tabIndex="-1">
                              About Us
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17731">
                            <a href="/legacy/our-team/index.html" className="elementor-sub-item" tabIndex="-1">
                              Our Team
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-29">
                        <a href="#" className="elementor-item elementor-item-anchor" tabIndex="-1">
                          Get Involved
                        </a>
                        <ul className="sub-menu elementor-nav-menu--dropdown">
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-19113">
                            <a href="/legacy/volunteer/index.html" className="elementor-sub-item" tabIndex="-1">
                              Volunteer
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17730">
                            <a href="/legacy/events/index.html" className="elementor-sub-item" tabIndex="-1">
                              Events
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18456">
                            <a href="/legacy/work-with-us/index.html" className="elementor-sub-item" tabIndex="-1">
                              Careers
                            </a>
                          </li>
                          <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17729">
                            <a href="/legacy/contact-us/index.html" className="elementor-sub-item" tabIndex="-1">
                              Contact Us
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-17274">
                        <a href="/legacy/indexc06b.html?form=Quick-Donate" className="elementor-item" tabIndex="-1">
                          Donate Now
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </header>
  )
}
