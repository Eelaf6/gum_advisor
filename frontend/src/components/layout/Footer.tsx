import { useState } from 'react'
import { Link } from 'react-router-dom'

type Language = 'en' | 'ar'

const footerLinks = [
  { label: 'Prices', to: '/prices' },
  { label: 'How it works', to: '/#how-it-works' },
  { label: 'Contribute', to: '/contribute' },
  { label: 'About', to: '/#about' },
]

function Footer() {
  const [language, setLanguage] = useState<Language>('en')

  return (
    <footer className="w-full border-t border-[#e5e2d9] bg-[#FAF8F1] text-[#14221b]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-8 lg:px-24">
        {/* Brand, links, and language toggle */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <img
              src="/favicon.png"
              alt="GumChainAI logo"
              className="h-8 w-8 object-contain"
            />
            <span className="text-[19px] font-bold tracking-tight text-forest">
              GumChain<span className="text-gold">AI</span>
            </span>
          </Link>

          <ul className="flex flex-wrap items-center gap-6 sm:gap-8">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="text-[15px] font-medium text-[#1b2e26] transition-colors hover:text-gold-hover"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2.5 rounded-full border border-[#dfdacf] bg-white/60 px-4 py-1.5 text-sm md:flex">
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
        </div>

        {/* Contact email and copyright */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 text-xs text-[#666d68] md:flex-row md:items-center">
          <p>
            <a
              href="mailto:gumchanai@gmail.com"
              className="transition-colors hover:text-forest"
            >
              gumchanai@gmail.com
            </a>
          </p>
          <p>© {new Date().getFullYear()} GumChainAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
