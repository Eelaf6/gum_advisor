import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import { IoChatbubbleEllipses } from 'react-icons/io5'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { key: 'nav.prices', to: '/prices' },
  { key: 'nav.howItWorks', to: '/how-it-works' },
  { key: 'nav.contribute', to: '/contribute' },
  { key: 'nav.about', to: '/about' },
]

function Navbar({ isOverlay = true }: { isOverlay?: boolean }) {
  const { t, i18n } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  const isArabic = i18n.resolvedLanguage === 'ar'

  function switchLanguage(lang: 'en' | 'ar') {
    i18n.changeLanguage(lang)
  }

  const headerPositionClass = isOverlay
    ? 'absolute inset-x-0 top-0 z-20'
    : 'relative z-20'

  return (
    <header
      className={`${headerPositionClass} mx-auto w-full max-w-[1440px] px-4 pt-5 sm:px-8 lg:px-24`}
    >
      <nav className="flex h-[76px] items-center justify-between gap-10 rounded-2xl bg-[#FAF8F1] ps-6 pe-3 shadow-lg">
        {/* Brand logo */}
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img
            src="/favicon.png"
            alt={t('nav.logoAlt')}
            className="h-9 w-9 object-contain"
          />
          <span
            dir="ltr"
            className="font-brand text-[19px] font-bold tracking-tight text-forest"
          >
            GumChain<span className="text-gold">AI</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.to
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`text-[15px] transition-colors hover:text-gold-hover ${isActive
                    ? 'font-bold text-forest'
                    : 'font-medium text-[#1b2e26]'
                    }`}
                >
                  {t(link.key)}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Language switch and chat button */}
        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-2.5 rounded-full border border-gray-200 px-4 py-1.5 text-sm">
            <button
              type="button"
              onClick={() => switchLanguage('en')}
              className={`cursor-pointer transition-colors ${!isArabic
                ? 'font-bold text-forest'
                : 'font-normal text-gray-500 hover:text-forest'
                }`}
            >
              {t('common.en')}
            </button>
            <span className="h-4 w-px bg-gray-300" aria-hidden="true" />
            <button
              type="button"
              onClick={() => switchLanguage('ar')}
              className={`cursor-pointer transition-colors ${isArabic
                ? 'font-bold text-forest'
                : 'font-normal text-gray-500 hover:text-forest'
                }`}
            >
              {t('common.ar')}
            </button>
          </div>

          <Link
            to="/chat"
            className="flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
          >
            <IoChatbubbleEllipses className="h-4 w-4" />
            <span>{t('nav.askGumChain')}</span>
          </Link>
        </div>

        {/* Compact controls on mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => switchLanguage(isArabic ? 'en' : 'ar')}
            aria-label={t('common.switchLanguage')}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#dfdacf] text-xs font-semibold text-forest transition-colors hover:bg-gray-100"
          >
            {isArabic ? t('common.enShort') : t('common.arShort')}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={t('nav.toggleMenu')}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#dfdacf] text-forest transition-colors hover:bg-gray-100"
          >
            {menuOpen ? (
              <HiXMark className="h-5 w-5" />
            ) : (
              <HiBars3 className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="mt-2 rounded-2xl bg-[#FAF8F1] p-5 text-forest shadow-xl md:hidden">
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-2 py-1.5 text-[15px] font-medium hover:bg-gray-100"
                >
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-gray-100 pt-4">
            <Link
              to="/chat"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white"
            >
              <IoChatbubbleEllipses className="h-4 w-4" />
              <span>{t('nav.askGumChain')}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
