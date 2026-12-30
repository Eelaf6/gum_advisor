import { useTranslation } from 'react-i18next'
import type { IconType } from 'react-icons'
import { FiArrowUpRight, FiEdit } from 'react-icons/fi'
import { HiDevicePhoneMobile, HiOutlineTag } from 'react-icons/hi2'
import { IoChatbubbleEllipses } from 'react-icons/io5'
import { Link } from 'react-router-dom'
import Navbar from '../layout/Navbar'

interface QuickAction {
  key: string
  to?: string
  comingSoon?: boolean
  icon: IconType
}

const quickActions: QuickAction[] = [
  { key: 'hero.actions.prices', to: '/prices', icon: HiOutlineTag },
  { key: 'hero.actions.ask', to: '/chat', icon: IoChatbubbleEllipses },
  { key: 'hero.actions.share', to: '/contribute', icon: FiEdit },
  { key: 'hero.actions.sms', comingSoon: true, icon: HiDevicePhoneMobile },
]

function HeroSection() {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.resolvedLanguage === 'ar'

  return (
    <section
      id="home"
      className="relative flex min-h-[620px] w-full flex-col overflow-hidden bg-forest text-white sm:min-h-[680px] lg:min-h-[780px]"
    >
      {/* Background photo */}
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 right-0 ${
          isRtl ? 'md:left-0 md:right-[44%]' : 'md:left-[44%] md:right-0'
        }`}
      >
        <img
          src="/images/gum1.jpeg"
          alt={t('hero.photoAlt')}
          className="h-full w-full object-cover object-[50%_50%]"
        />
        {/* Mobile dark green overlay so white text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest/80 via-forest/75 to-forest/90 md:hidden" />
        {/* Desktop blend from solid green into the photo */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background: isRtl
              ? 'linear-gradient(to left, #0F3527 0%, rgba(15, 53, 39, 0.72) 24%, rgba(15, 53, 39, 0) 60%)'
              : 'linear-gradient(to right, #0F3527 0%, rgba(15, 53, 39, 0.72) 24%, rgba(15, 53, 39, 0) 60%)',
          }}
        />
        {/* Subtle top shade so the navbar blends with the sky */}
        <div className="absolute inset-0 hidden bg-gradient-to-b from-forest/35 via-transparent to-forest/20 md:block" />
      </div>

      <Navbar />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-24">
        <div className="flex w-full max-w-[560px] flex-col pb-12 pt-[116px] sm:pt-[132px] lg:pb-[72px] lg:pt-[156px]">
          <p className="mb-3 text-xs font-medium tracking-wide text-gold sm:mb-4 sm:text-sm">
            {t('hero.eyebrow')}
          </p>

          <h1 className="text-[36px] font-bold leading-[1.08] tracking-tight text-white sm:text-[56px] lg:text-[62px]">
            {t('hero.titleLine1')}
            <span className="mt-1 block font-serif text-[40px] font-medium italic leading-[1.04] tracking-normal text-gold sm:text-[64px] lg:text-[70px]">
              {t('hero.titleLine2')}
            </span>
          </h1>

          <ul className="mt-7 divide-y divide-white/15 border-t border-white/15 lg:mt-8 md:border-t-0">
            {quickActions.map((action) => {
              const Icon = action.icon
              const title = t(action.key)

              return (
                <li key={action.key}>
                  {action.comingSoon ? (
                    <div className="flex items-center justify-between py-3.5 text-white/75">
                      <div className="flex items-center gap-4">
                        <Icon className="h-5 w-5 text-gold/75" />
                        <span className="text-[15px] font-medium sm:text-[17px]">
                          {title}
                        </span>
                      </div>
                      <span className="rounded-full border border-gold/40 bg-forest-dark/40 px-3 py-1 text-xs font-medium text-gold/90">
                        {t('hero.comingSoon')}
                      </span>
                    </div>
                  ) : (
                    <Link
                      to={action.to ?? '/'}
                      className="group flex items-center justify-between py-3.5 text-white transition-colors hover:text-gold"
                    >
                      <div className="flex items-center gap-4">
                        <Icon className="h-5 w-5 text-gold" />
                        <span className="text-[15px] font-medium sm:text-[17px]">
                          {title}
                        </span>
                      </div>
                      <FiArrowUpRight
                        className={`h-4 w-4 text-gold transition-transform duration-200 group-hover:-translate-y-0.5 ${isRtl
                          ? '-scale-x-100 group-hover:-translate-x-0.5'
                          : 'group-hover:translate-x-0.5'
                          }`}
                      />
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="mt-7">
            <Link
              to="/chat"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-[15px] font-semibold text-forest-dark shadow-md transition-colors hover:bg-gold-hover md:w-auto"
            >
              <IoChatbubbleEllipses className="h-4 w-4" />
              <span>{t('hero.askGumChain')}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
