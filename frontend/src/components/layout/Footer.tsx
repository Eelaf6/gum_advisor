import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const footerLinks = [
  { key: 'footer.prices', to: '/prices' },
  { key: 'footer.howItWorks', to: '/how-it-works' },
  { key: 'footer.contribute', to: '/contribute' },
  { key: 'footer.about', to: '/about' },
]

function Footer() {
  const { t, i18n } = useTranslation()
  const isArabic = i18n.resolvedLanguage === 'ar'

  return (
    <footer className="w-full border-t border-[#e5e2d9] bg-[#FAF8F1] text-[#14221b]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-8 sm:py-12 lg:px-24">
        {/* Brand, links, and language toggle */}
        <div className="flex flex-col items-center gap-5 text-center md:flex-row md:justify-between md:gap-6 md:text-start">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <img
              src="/favicon.png"
              alt={t('footer.logoAlt')}
              className="h-8 w-8 object-contain"
            />
            <span
              dir="ltr"
              className="font-brand text-[19px] font-bold tracking-tight text-forest"
            >
              GumChain<span className="text-gold">AI</span>
            </span>
          </Link>

          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 md:gap-8">
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-[14px] font-medium text-[#1b2e26] transition-colors hover:text-gold-hover md:text-[15px]"
                >
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5 rounded-full border border-[#dfdacf] bg-white/60 px-3.5 py-1 text-xs md:px-4 md:py-1.5 md:text-sm">
            <button
              type="button"
              onClick={() => i18n.changeLanguage('en')}
              className={`cursor-pointer transition-colors ${!isArabic
                ? 'font-bold text-forest'
                : 'font-normal text-gray-500 hover:text-forest'
                }`}
            >
              {t('common.en')}
            </button>
            <span className="h-3.5 w-px bg-gray-300 md:h-4" aria-hidden="true" />
            <button
              type="button"
              onClick={() => i18n.changeLanguage('ar')}
              className={`cursor-pointer transition-colors ${isArabic
                ? 'font-bold text-forest'
                : 'font-normal text-gray-500 hover:text-forest'
                }`}
            >
              {t('common.ar')}
            </button>
          </div>
        </div>

        {/* Contact email and copyright */}
        <div className="mt-6 flex flex-col items-center justify-between gap-1.5 border-t border-[#e5e2d9] pt-4 text-center text-xs text-[#666d68] md:mt-10 md:flex-row md:border-t-0 md:pt-0 md:text-start">
          <p>
            <a
              href="mailto:gumchain@gmail.com"
              dir="ltr"
              className="transition-colors hover:text-forest"
            >
              gumchain@gmail.com
            </a>
          </p>
          <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
