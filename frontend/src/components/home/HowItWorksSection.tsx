import { useTranslation } from 'react-i18next'
import type { IconType } from 'react-icons'
import { HiPencilSquare } from 'react-icons/hi2'
import { IoChatbubbleEllipses, IoPricetag } from 'react-icons/io5'

interface Step {
  number: string
  key: 'ask' | 'price' | 'share'
  icon: IconType
}

const steps: Step[] = [
  { number: '01', key: 'ask', icon: IoChatbubbleEllipses },
  { number: '02', key: 'price', icon: IoPricetag },
  { number: '03', key: 'share', icon: HiPencilSquare },
]

function HowItWorksSection() {
  const { t } = useTranslation()

  return (
    <section
      id="how-it-works"
      className="w-full bg-[#FAF8F1] pb-16 pt-6 text-[#14221b] sm:pb-20 lg:pb-[112px] lg:pt-8"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-24">
        <h2 className="text-[26px] font-bold tracking-tight text-[#14221b] sm:text-[42px]">
          {t('howItWorksSection.heading')}
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-3 md:gap-6">
          {steps.map((step) => {
            const Icon = step.icon

            return (
              <div
                key={step.number}
                className="flex flex-col justify-between rounded-3xl border border-[#e5e2d9] bg-white p-5 md:p-7"
              >
                <div className="flex items-start gap-4 md:block">
                  <div className="flex shrink-0 items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5ebd2] text-[#354c3f]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="hidden text-xs font-semibold text-[#b5872f] md:inline">
                      {step.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[16px] font-bold text-[#14221b] sm:text-[18px] md:mt-8 md:text-[19px]">
                      {t(`howItWorksSection.steps.${step.key}.title`)}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#5e6560] sm:text-[14px] md:mt-2">
                      {t(`howItWorksSection.steps.${step.key}.description`)}
                    </p>
                  </div>
                </div>

                {step.key === 'ask' && (
                  <div className="mt-7 hidden justify-end rounded-2xl bg-[#f7f5ee] px-4 py-3 md:flex">
                    <span className="rounded-full border border-[#e6e3da] bg-white px-4 py-1.5 text-sm text-[#1a2821]">
                      {t('howItWorksSection.previews.sampleQuestion')}
                    </span>
                  </div>
                )}

                {step.key === 'price' && (
                  <div className="mt-7 hidden items-center justify-between gap-2 rounded-2xl bg-[#f7f5ee] px-4 py-3.5 text-sm md:flex">
                    <p className="text-[#666d68]">
                      <span className="font-bold text-[#14221b]">
                        185,000 {t('common.sdg')}
                      </span>{' '}
                      {t('howItWorksSection.previews.perQantar')}
                    </p>
                    <span className="shrink-0 rounded-full bg-[#dff3e7] px-3 py-1 text-xs font-medium text-[#187948]">
                      {t('howItWorksSection.previews.reports')}
                    </span>
                  </div>
                )}

                {step.key === 'share' && (
                  <div className="mt-7 hidden items-center justify-between gap-2 rounded-2xl bg-[#f7f5ee] px-4 py-3.5 text-sm md:flex">
                    <span className="font-medium text-[#1a2821]">
                      {t('howItWorksSection.previews.talhaBara')}
                    </span>
                    <span className="shrink-0 rounded-full bg-[#faebd0] px-3 py-1 text-xs font-medium text-[#a46f1a]">
                      {t('howItWorksSection.previews.pendingReview')}
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection
