import { useState } from 'react'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import { IoChatbubbleEllipses } from 'react-icons/io5'

type Language = 'en' | 'ar'

const navLinks = [
  { label: 'Prices', href: '#prices' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Contribute', href: '#contribute' },
  { label: 'About', href: '#about' },
]

function Navbar() {
  const [language, setLanguage] = useState<Language>('en')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-20 mx-auto w-full max-w-[1440px] px-4 pt-5 sm:px-8 lg:px-24">
      <nav className="flex h-[76px] items-center justify-between gap-10 rounded-2xl bg-[#FAF8F1] pl-6 pr-3 shadow-lg">
        {/* Brand logo */}
        <a href="#home" className="flex shrink-0 items-center gap-2">
          <img
            src="/favicon.png"
            alt="GumChainAI logo"
            className="h-9 w-9 object-contain"
          />
          <span className="text-[19px] font-bold tracking-tight text-forest">
            GumChain<span className="text-gold">AI</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-[15px] font-medium text-[#1b2e26] transition-colors hover:text-gold-hover"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Language switch and chat button */}
        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-2.5 rounded-full border border-gray-200 px-4 py-1.5 text-sm">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`cursor-pointer transition-colors ${
                language === 'en'
                  ? 'font-bold text-forest'
                  : 'font-normal text-gray-500 hover:text-forest'
              }`}
            >
              EN
            </button>
            <span className="h-4 w-px bg-gray-300" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLanguage('ar')}
              className={`cursor-pointer transition-colors ${
                language === 'ar'
                  ? 'font-bold text-forest'
                  : 'font-normal text-gray-500 hover:text-forest'
              }`}
            >
              عربي
            </button>
          </div>

          <a
            href="#ask"
            className="flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
          >
            <IoChatbubbleEllipses className="h-4 w-4" />
            <span>Ask GumChain</span>
          </a>
        </div>

        {/* Compact controls on mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() =>
              setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'))
            }
            aria-label="Switch language"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#dfdacf] text-xs font-semibold text-forest transition-colors hover:bg-gray-100"
          >
            {language === 'en' ? 'AR' : 'EN'}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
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
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-2 py-1.5 text-[15px] font-medium hover:bg-gray-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
            <div className="flex items-center gap-2.5 rounded-full border border-gray-200 px-3.5 py-1.5 text-sm">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={
                  language === 'en' ? 'font-bold text-forest' : 'text-gray-500'
                }
              >
                EN
              </button>
              <span className="h-4 w-px bg-gray-300" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLanguage('ar')}
                className={
                  language === 'ar' ? 'font-bold text-forest' : 'text-gray-500'
                }
              >
                عربي
              </button>
            </div>

            <a
              href="#ask"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white"
            >
              <IoChatbubbleEllipses className="h-4 w-4" />
              <span>Ask GumChain</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
