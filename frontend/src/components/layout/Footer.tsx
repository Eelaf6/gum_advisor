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
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-24 pt-9 sm:px-8 sm:pb-24 sm:pt-12 md:py-12 lg:px-24">
        {/* Brand, links, and language toggle */}
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:justify-between md:gap-8 md:text-start">
          <div className="flex flex-col items-center md:max-w-[300px] md:items-start">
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
            <p className="mt-2.5 max-w-[310px] text-[12.5px] leading-relaxed text-[#5e6560] md:max-w-[300px] md:text-[13px]">
              {t('footer.description')}
            </p>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 md:gap-8 md:pt-1.5">
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-[13.5px] font-medium text-[#1b2e26] transition-colors hover:text-gold-hover md:text-[15px]"
                >
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop language toggle */}
          <div className="hidden items-center gap-2.5 rounded-full border border-[#dfdacf] bg-white/60 px-4 py-1.5 text-sm md:mt-0.5 md:flex">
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
            <span className="h-4 w-px bg-gray-300" aria-hidden="true" />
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
        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-[#e5e2d9] pt-5 text-center text-xs text-[#666d68] md:mt-10 md:flex-row md:border-t-0 md:pt-0 md:text-start">
          <p>
            <a
              href="mailto:gumchain@gmail.com"
              dir="ltr"
              className="font-medium text-[#4f5852] transition-colors hover:text-forest"
            >
              gumchain@gmail.com
            </a>
          </p>
          <p className="text-[11.5px] md:text-xs">
            {t('footer.copyright', { year: new Date().getFullYear() })}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
