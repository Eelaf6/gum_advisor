import type { IconType } from 'react-icons'
import { FiArrowUpRight, FiEdit } from 'react-icons/fi'
import { HiDevicePhoneMobile, HiOutlineTag } from 'react-icons/hi2'
import { IoChatbubbleEllipses } from 'react-icons/io5'
import Navbar from '../layout/Navbar'

interface QuickAction {
  title: string
  href?: string
  comingSoon?: boolean
  icon: IconType
}

const quickActions: QuickAction[] = [
  { title: 'Today’s prices', href: '#prices', icon: HiOutlineTag },
  { title: 'Ask a question', href: '#ask', icon: IoChatbubbleEllipses },
  { title: 'Share a price or photo', href: '#contribute', icon: FiEdit },
  { title: 'SMS for basic phones', comingSoon: true, icon: HiDevicePhoneMobile },
]

function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[700px] w-full flex-col overflow-hidden bg-forest text-white sm:min-h-[780px] lg:min-h-[860px]"
    >
      {/* Background photo on desktop; mobile stays solid green for readability */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden md:left-[44%] md:block">
        <img
          src="/images/gum1.jpeg"
          alt="Raw gum arabic resin on an acacia branch"
          className="h-full w-full object-cover object-[50%_54%]"
        />
        {/* Blend the solid green left side into the photo */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, #0F3527 0%, rgba(15, 53, 39, 0.75) 28%, rgba(15, 53, 39, 0) 68%)',
          }}
        />
        {/* Subtle top shade so the navbar blends with the sky */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest/35 via-transparent to-forest/20" />
      </div>

      <Navbar />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-24">
        <div className="flex w-full max-w-[560px] flex-col pb-16 pt-[124px] sm:pt-[148px] lg:pb-[88px] lg:pt-[168px]">
          <p className="mb-4 text-xs font-medium tracking-wide text-gold sm:mb-6 sm:text-sm">
            Market information · North Kordofan
          </p>

          <h1 className="text-[36px] font-bold leading-[1.08] tracking-tight text-white sm:text-[62px] lg:text-[68px]">
            Trusted prices,
            <span className="mt-1 block font-serif text-[40px] font-medium italic leading-[1.04] tracking-normal text-gold sm:text-[70px] lg:text-[78px]">
              one message away.
            </span>
          </h1>

          <ul className="mt-10 divide-y divide-white/15 border-t border-white/15 md:border-t-0">
            {quickActions.map((action) => {
              const Icon = action.icon

              return (
                <li key={action.title}>
                  {action.comingSoon ? (
                    <div className="flex items-center justify-between py-4 text-white/75">
                      <div className="flex items-center gap-4">
                        <Icon className="h-5 w-5 text-gold/75" />
                        <span className="text-[15px] font-medium sm:text-[17px]">
                          {action.title}
                        </span>
                      </div>
                      <span className="rounded-full border border-gold/40 bg-forest-dark/40 px-3 py-1 text-xs font-medium text-gold/90">
                        Coming soon
                      </span>
                    </div>
                  ) : (
                    <a
                      href={action.href}
                      className="group flex items-center justify-between py-4 text-white transition-colors hover:text-gold"
                    >
                      <div className="flex items-center gap-4">
                        <Icon className="h-5 w-5 text-gold" />
                        <span className="text-[15px] font-medium sm:text-[17px]">
                          {action.title}
                        </span>
                      </div>
                      <FiArrowUpRight className="h-4 w-4 text-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="mt-9">
            <a
              href="#ask"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-[15px] font-semibold text-forest-dark shadow-md transition-colors hover:bg-gold-hover md:w-auto"
            >
              <IoChatbubbleEllipses className="h-4 w-4" />
              <span>Ask GumChain</span>
            </a>
          </div>
        </div>
      </div>

      {/* Floating shortcut in the bottom-right corner on larger screens */}
      <a
        href="#ask"
        className="absolute bottom-6 right-4 z-20 hidden items-center gap-2.5 sm:right-8 sm:flex lg:right-12"
      >
        <span className="rounded-full bg-[#FAF8F1] px-3.5 py-1.5 text-xs font-medium text-[#14221b] shadow-md">
          Ask about today&apos;s price
        </span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold bg-white p-1.5 shadow-lg">
          <img
            src="/favicon.png"
            alt="Ask GumChain"
            className="h-full w-full object-contain"
          />
        </span>
      </a>
    </section>
  )
}

export default HeroSection
