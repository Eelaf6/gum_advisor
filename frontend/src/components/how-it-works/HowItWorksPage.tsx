import { useTranslation } from 'react-i18next'
import { FiArrowDown, FiArrowRight, FiEdit } from 'react-icons/fi'
import { HiOutlineTag } from 'react-icons/hi2'
import { IoChatbubbleEllipses } from 'react-icons/io5'
import {
  LuBrain,
  LuClipboardCheck,
  LuLibrary,
  LuMessageSquare,
} from 'react-icons/lu'
import { Link } from 'react-router-dom'
import Footer from '../layout/Footer'
import Navbar from '../layout/Navbar'

const behindTheScenesSteps = [
  { icon: LuBrain, key: 'read' },
  { icon: LuLibrary, key: 'check' },
  { icon: LuClipboardCheck, key: 'match' },
  { icon: LuMessageSquare, key: 'reply' },
]

function HowItWorksPage() {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.resolvedLanguage === 'ar'

  return (
    <div className="min-h-screen bg-[#FAF8F1] text-[#14221b]">
      <Navbar isOverlay={false} />

      <main className="mx-auto w-full max-w-[1440px] px-4 pb-20 pt-7 sm:px-8 sm:pb-16 sm:pt-12 lg:px-24">
        {/* Page header */}
        <section>
          <h1 className="text-[26px] font-bold leading-[1.2] tracking-tight text-forest sm:text-[40px] lg:text-[46px]">
            {t('howItWorksPage.titlePrefix')}{' '}
            <span dir="ltr" className="font-brand inline-block">
              GumChain
              <span className="text-[#a66c2e]">
                {t('howItWorksPage.titleBrandSuffix')}
              </span>
            </span>
            {isRtl ? '؟' : ` ${t('howItWorksPage.titleEnd')}?`}
          </h1>
          <p className="mt-3 max-w-[820px] text-[13.5px] leading-[1.8] text-[#5e6560] sm:mt-4 sm:text-[15.5px] lg:text-base">
            {t('howItWorksPage.subtitle')}
          </p>
        </section>

        <hr className="mt-8 border-[#e5e2d9] sm:mt-10" />

        {/* Three core steps */}
        <section className="mt-8 sm:mt-10">
          <h2 className="text-[18px] font-bold tracking-tight text-[#14221b] sm:text-[24px]">
            {t('howItWorksPage.coreStepsTitle')}
          </h2>

          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:mt-5 sm:gap-4 lg:grid-cols-3 lg:gap-5">
            {/* Step 01 */}
            <div className="flex flex-col rounded-2xl border border-[#e5e2d9] bg-white p-4 sm:rounded-3xl sm:p-6">
              <div className="flex items-start justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f7ebd2] text-forest sm:h-10 sm:w-10">
                  <IoChatbubbleEllipses className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <span className="text-xs font-semibold text-[#9aa19c]">01</span>
              </div>

              <h3 className="mt-3.5 text-[16px] font-bold text-[#14221b] sm:mt-5 sm:text-[18px]">
                {t('howItWorksPage.steps.ask.title')}
              </h3>
              <p className="mt-1 text-[12.5px] text-[#5e6560] sm:text-sm">
                {t('howItWorksPage.steps.ask.subtitle')}
              </p>

              <ul className="mt-3 space-y-1.5 text-[12.5px] leading-relaxed text-[#4f5852] sm:mt-4 sm:space-y-2 sm:text-[13px]">
                {(['bullet1', 'bullet2', 'bullet3'] as const).map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest/70" />
                    <span>{t(`howItWorksPage.steps.ask.${b}`)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-4 sm:pt-5">
                <div className="space-y-2 rounded-2xl bg-[#f6f3ea] p-3 text-[12.5px] sm:p-3.5 sm:text-[13px]">
                  <div className="ms-auto w-fit rounded-xl bg-white px-3 py-1.5 text-[#14221b] shadow-xs">
                    {t('howItWorksPage.previews.userQuestion')}
                  </div>
                  <div className="rounded-xl border border-[#e5e2d9] bg-white px-3 py-2 leading-relaxed text-[#37423c]">
                    {t('howItWorksPage.previews.botReply')}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 02 */}
            <div className="flex flex-col rounded-2xl border border-[#e5e2d9] bg-white p-4 sm:rounded-3xl sm:p-6">
              <div className="flex items-start justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f7ebd2] text-forest sm:h-10 sm:w-10">
                  <HiOutlineTag className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <span className="text-xs font-semibold text-[#9aa19c]">02</span>
              </div>

              <h3 className="mt-3.5 text-[16px] font-bold text-[#14221b] sm:mt-5 sm:text-[18px]">
                {t('howItWorksPage.steps.price.title')}
              </h3>
              <p className="mt-1 text-[12.5px] text-[#5e6560] sm:text-sm">
                {t('howItWorksPage.steps.price.subtitle')}
              </p>

              <ul className="mt-3 space-y-1.5 text-[12.5px] leading-relaxed text-[#4f5852] sm:mt-4 sm:space-y-2 sm:text-[13px]">
                {(['bullet1', 'bullet2', 'bullet3'] as const).map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest/70" />
                    <span>{t(`howItWorksPage.steps.price.${b}`)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-4 sm:pt-5">
                <div className="rounded-2xl bg-[#f6f3ea] p-3 sm:p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[14px] font-bold text-[#14221b] sm:text-[15px]">
                      185,000 {t('common.sdg')}{' '}
                      <span className="text-[11px] font-normal text-[#5e6560] sm:text-xs">
                        {t('howItWorksPage.previews.perQantar')}
                      </span>
                    </p>
                    <span className="rounded-full bg-[#dff3e7] px-2.5 py-0.5 text-[11px] font-medium text-[#187948]">
                      {t('howItWorksPage.previews.verifiedReports')}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#5e6560]">
                    {t('howItWorksPage.previews.marketMeta')}
                  </p>
                </div>
              </div>
            </div>

            {/* Step 03 */}
            <div className="flex flex-col rounded-2xl border border-[#e5e2d9] bg-white p-4 sm:rounded-3xl sm:p-6">
              <div className="flex items-start justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f7ebd2] text-forest sm:h-10 sm:w-10">
                  <FiEdit className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <span className="text-xs font-semibold text-[#9aa19c]">03</span>
              </div>

              <h3 className="mt-3.5 text-[16px] font-bold text-[#14221b] sm:mt-5 sm:text-[18px]">
                {t('howItWorksPage.steps.share.title')}
              </h3>
              <p className="mt-1 text-[12.5px] text-[#5e6560] sm:text-sm">
                {t('howItWorksPage.steps.share.subtitle')}
              </p>

              <ul className="mt-3 space-y-1.5 text-[12.5px] leading-relaxed text-[#4f5852] sm:mt-4 sm:space-y-2 sm:text-[13px]">
                {(['bullet1', 'bullet2', 'bullet3'] as const).map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest/70" />
                    <span>{t(`howItWorksPage.steps.share.${b}`)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-4 sm:pt-5">
                <div className="rounded-2xl bg-[#f6f3ea] p-3 sm:p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[12.5px] font-semibold text-[#14221b] sm:text-[13px]">
                      {t('howItWorksPage.previews.talhaBara')}
                    </p>
                    <span className="rounded-full bg-[#faebd0] px-2.5 py-0.5 text-[11px] font-medium text-[#9b6412]">
                      {t('howItWorksPage.previews.pendingReview')}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-3 sm:mt-3">
                    <img
                      src="/images/gum6.jpeg"
                      alt={t('howItWorksPage.previews.sampleAlt')}
                      className="h-11 w-11 rounded-xl border border-[#e5e2d9] object-cover object-[50%_60%] sm:h-12 sm:w-12"
                    />
                    <Link
                      to="/contribute"
                      className="rounded-full border border-[#dfdacf] bg-white px-3.5 py-1.5 text-[11.5px] font-medium text-[#14221b] transition-colors hover:border-forest/40 sm:text-xs"
                    >
                      {t('howItWorksPage.previews.viewContribution')}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Behind the scenes */}
        <section className="mt-14 border-t border-[#e5e2d9] pt-12 sm:mt-16 sm:pt-14">
          <div className="text-center">
            <h2 className="text-[18px] font-bold tracking-tight text-[#14221b] sm:text-[24px]">
              {t('howItWorksPage.behindTitle')}
            </h2>
            <p className="mt-1 text-[12.5px] text-[#5e6560] sm:text-sm">
              {t('howItWorksPage.behindSubtitle')}
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center lg:grid lg:grid-cols-4 lg:items-start lg:gap-4">
            {behindTheScenesSteps.map((step, index) => {
              const Icon = step.icon
              const isLast = index === behindTheScenesSteps.length - 1

              return (
                <div
                  key={step.key}
                  className="relative flex flex-col items-center text-center lg:px-2"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f7ebd2] text-[#9a6324] lg:h-11 lg:w-11">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  {/* Horizontal connector on desktop */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="hidden items-center lg:pointer-events-none lg:absolute lg:start-[calc(50%+34px)] lg:top-[22px] lg:flex lg:w-[calc(100%-52px)] lg:-translate-y-1/2"
                    >
                      <span className="h-px flex-1 bg-[#d8d3c8]" />
                      <FiArrowRight
                        className={`-ms-2.5 h-4 w-4 shrink-0 text-[#b5b0a4] ${
                          isRtl ? '-scale-x-100' : ''
                        }`}
                      />
                    </div>
                  )}

                  <h3 className="mt-3 text-[14px] font-bold leading-5 text-[#14221b] sm:text-[15px] lg:mt-3.5">
                    {t(`howItWorksPage.pipeline.${step.key}.title`)}
                  </h3>
                  <p className="mt-1 max-w-[260px] text-[12.5px] leading-relaxed text-[#5e6560] sm:text-[13px] lg:mt-1.5 lg:max-w-[240px]">
                    {t(`howItWorksPage.pipeline.${step.key}.description`)}
                  </p>

                  {/* Vertical connector on mobile */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="my-4 flex flex-col items-center lg:hidden"
                    >
                      <span className="h-7 w-px bg-[#d8d3c8]" />
                      <FiArrowDown className="-mt-2 h-3.5 w-3.5 shrink-0 text-[#b5b0a4]" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default HowItWorksPage
