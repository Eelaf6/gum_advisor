import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { IconType } from 'react-icons'
import {
  HiCalendar,
  HiDevicePhoneMobile,
  HiOutlineLockClosed,
  HiShieldCheck,
} from 'react-icons/hi2'
import { IoPricetag } from 'react-icons/io5'

interface Principle {
  key: 'realPrices' | 'checkedByPeople' | 'datedAndCounted' | 'private'
  icon: IconType
}

const principles: Principle[] = [
  { key: 'realPrices', icon: IoPricetag },
  { key: 'checkedByPeople', icon: HiShieldCheck },
  { key: 'datedAndCounted', icon: HiCalendar },
  { key: 'private', icon: HiOutlineLockClosed },
]

function TrustAndSmsSection() {
  const { t } = useTranslation()
  const [phone, setPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleNotify(e: React.FormEvent) {
    e.preventDefault()
    if (!phone.trim()) return
    setSubmitted(true)
    setPhone('')
  }

  return (
    <section
      id="about"
      className="w-full bg-[#FAF8F1] py-16 text-[#14221b] sm:py-20 lg:py-[104px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:ps-28 lg:pe-24">
        <h2 className="text-[26px] font-bold tracking-tight text-[#14221b] sm:text-[46px]">
          {t('trustAndSms.heading')}
        </h2>

        <hr className="mt-8 border-[#e5e2d9]" />

        {/* Principles grid */}
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-7 sm:mt-10 sm:gap-8 lg:grid-cols-4">
          {principles.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.key}>
                <Icon className="h-6 w-6 text-[#c29b59] sm:h-7 sm:w-7" />
                <h3 className="mt-3 text-[16px] font-bold leading-snug text-[#14221b] sm:mt-4 sm:text-[19px]">
                  {t(`trustAndSms.principles.${item.key}.title`)}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5e6560] sm:mt-2 sm:text-[16px]">
                  {t(`trustAndSms.principles.${item.key}.description`)}
                </p>
              </div>
            )
          })}
        </div>

        {/* SMS waitlist banner */}
        <div className="mt-16 flex flex-col justify-between gap-8 rounded-3xl bg-forest p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:px-12 lg:py-11">
          <div className="flex items-start gap-5 sm:items-center">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#244736] text-[#c7a04b]">
              <HiDevicePhoneMobile className="h-7 w-7" />
            </span>

            <div>
              <h3 className="text-[22px] font-bold tracking-tight text-white sm:text-[32px]">
                {t('trustAndSms.sms.title')}
              </h3>
              <p className="mt-1.5 max-w-[440px] text-[13px] leading-relaxed text-white/75 sm:text-[16px]">
                {t('trustAndSms.sms.description')}
              </p>
            </div>
          </div>

          <div className="w-full lg:w-auto">
            {submitted ? (
              <p className="rounded-full bg-[#244736] px-5 py-3 text-center text-sm font-medium text-gold">
                {t('trustAndSms.sms.success')}
              </p>
            ) : (
              <form
                onSubmit={handleNotify}
                className="flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <input
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t('trustAndSms.sms.placeholder')}
                  className="w-full rounded-full bg-white px-5 py-3 text-left text-sm text-[#14221b] placeholder:text-[#7a817c] focus:outline-none focus:ring-2 focus:ring-gold sm:w-[240px]"
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer rounded-full bg-gold px-6 py-3 text-sm font-semibold text-forest-dark transition-colors hover:bg-gold-hover"
                >
                  {t('trustAndSms.sms.button')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrustAndSmsSection
