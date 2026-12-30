import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { IconType } from 'react-icons'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { HiDevicePhoneMobile } from 'react-icons/hi2'
import { IoChatbubbleEllipses, IoPricetag } from 'react-icons/io5'
import { LuAward } from 'react-icons/lu'

interface InsightSlide {
  id: string
  key: 'independent' | 'quality' | 'fresh' | 'anyPhone'
  icon: IconType
}

const slides: InsightSlide[] = [
  { id: '01 / 04', key: 'independent', icon: IoChatbubbleEllipses },
  { id: '02 / 04', key: 'quality', icon: LuAward },
  { id: '03 / 04', key: 'fresh', icon: IoPricetag },
  { id: '04 / 04', key: 'anyPhone', icon: HiDevicePhoneMobile },
]

function InsightsCarouselSection() {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.resolvedLanguage === 'ar'
  const [activeIndex, setActiveIndex] = useState(0)

  function handlePrev() {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  function handleNext() {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="w-full overflow-hidden bg-[#FAF8F1] pb-16 pt-6 text-[#14221b] sm:pb-20 lg:pb-[112px] lg:pt-8">
      {/* Heading and desktop arrows */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-[26px] font-bold tracking-tight text-[#14221b] sm:text-[42px]">
              {t('insights.heading')}{' '}
              <span className="font-serif text-[30px] font-medium italic text-[#b5872f] sm:text-[48px]">
                {t('insights.headingHighlight')}
              </span>
            </h2>
            <p className="mt-2 text-[13px] text-[#666d68] sm:text-sm">
              {t('insights.subtitle')}
            </p>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t('insights.prevAria')}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#dfdacf] bg-white text-[#14221b] transition-colors hover:bg-[#f4f1e8]"
            >
              <FiArrowLeft
                className={`h-4 w-4 ${isRtl ? '-scale-x-100' : ''}`}
              />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={t('insights.nextAria')}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#dfdacf] bg-white text-[#14221b] transition-colors hover:bg-[#f4f1e8]"
            >
              <FiArrowRight
                className={`h-4 w-4 ${isRtl ? '-scale-x-100' : ''}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Slide track (start-aligned with the container, next card peeks on the end side) */}
      <div className="mx-auto mt-6 w-full max-w-[1440px] ps-4 sm:mt-10 sm:ps-8 lg:ps-24">
        <div className="overflow-hidden pe-4 sm:pe-0">
          <div
            className="flex gap-6 transition-transform duration-500 ease-out [--slide-step:calc(100%+1.5rem)] lg:[--slide-step:calc(74%+1.5rem)]"
            style={{
              transform: isRtl
                ? `translateX(calc(${activeIndex} * var(--slide-step)))`
                : `translateX(calc(-${activeIndex} * var(--slide-step)))`,
            }}
          >
            {slides.map((slide, index) => {
              const Icon = slide.icon
              const isActive = index === activeIndex

              return (
                <article
                  key={slide.id}
                  onClick={() => setActiveIndex(index)}
                  className={`flex w-full shrink-0 cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#e5e2d9] bg-white transition-opacity duration-300 sm:min-h-[290px] sm:flex-row lg:w-[74%] ${
                    isActive ? 'opacity-100' : 'opacity-50 hover:opacity-75'
                  }`}
                >
                  {/* Gold label panel */}
                  <div className="flex flex-row items-center gap-4 bg-[#e2ac45] px-5 py-4 sm:w-[270px] sm:shrink-0 sm:flex-col sm:items-start sm:justify-between sm:p-7">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-[#e2ac45] sm:h-12 sm:w-12">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>

                    <div className="sm:mt-10">
                      <p className="text-[11px] font-medium text-[#4a3812] sm:text-xs">
                        {t('insights.researchInsight')}
                      </p>
                      <h3 className="mt-0.5 text-[16px] font-bold leading-snug text-[#18221d] sm:mt-1 sm:text-[22px]">
                        {t(`insights.slides.${slide.key}.title`)}
                      </h3>
                    </div>
                  </div>

                  {/* Quote panel */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-10">
                    <div>
                      <p className="flex items-center gap-2.5 text-xs font-medium text-[#666d68]">
                        <span className="h-px w-5 bg-[#e2ac45]" />
                        {t('insights.whatWeHeard')}
                      </p>

                      <blockquote className="mt-3 text-[15px] font-semibold leading-snug tracking-tight text-[#14221b] sm:mt-5 sm:text-[26px]">
                        {t(`insights.slides.${slide.key}.quote`)}
                      </blockquote>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#ece9e0] pt-3 text-xs text-[#666d68] sm:mt-8 sm:pt-4">
                      <span>{t(`insights.slides.${slide.key}.speaker`)}</span>
                      <span dir="ltr">{slide.id}</span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* Slide dots */}
        <div className="mt-8 flex items-center justify-center gap-2 pe-4 sm:pe-8 lg:pe-24">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={t('insights.dotAria', { num: index + 1 })}
              className={`h-1 cursor-pointer rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'w-8 bg-forest'
                  : 'w-5 bg-[#d8d4ca] hover:bg-[#bab5a8]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default InsightsCarouselSection
