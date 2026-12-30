import { useTranslation } from 'react-i18next'
import {
  HiOutlineCircleStack,
  HiOutlineDevicePhoneMobile,
  HiOutlineDocumentMagnifyingGlass,
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlinePhone,
} from 'react-icons/hi2'
import { LuLeaf } from 'react-icons/lu'
import Footer from '../layout/Footer'
import Navbar from '../layout/Navbar'

const surveyStats = [
  { value: '66.7%', colorClass: 'text-forest', key: 'noPrice' },
  { value: '66.7%', colorClass: 'text-forest', key: 'soldEarly' },
  { value: '60%', colorClass: 'text-[#a66c2e]', key: 'noNegotiate' },
]

const trustPoints = [
  { icon: HiOutlineCircleStack, key: 'database' },
  { icon: LuLeaf, key: 'rules' },
  { icon: HiOutlineDocumentMagnifyingGlass, key: 'sources' },
  { icon: HiOutlineDevicePhoneMobile, key: 'sms' },
]

function AboutPage() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-[#FAF8F1] text-[#14221b]">
      <Navbar isOverlay={false} />

      <main className="mx-auto w-full max-w-[1440px] px-4 pb-10 pt-5 sm:px-8 sm:pb-14 sm:pt-12 lg:px-24">
        {/* Hero section */}
        <section className="grid grid-cols-1 items-center gap-5 sm:gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h1 className="text-[26px] font-bold leading-[1.14] tracking-tight text-forest sm:text-[42px] lg:text-[50px]">
              {t('aboutPage.heroTitle')}
              <span className="block text-[#a66c2e]">
                {t('aboutPage.heroHighlight')}
              </span>
            </h1>
            <p className="mt-2.5 max-w-[500px] text-[13px] leading-relaxed text-[#4f5852] sm:mt-4 sm:text-[15px] lg:text-base">
              {t('aboutPage.heroDescription')}
            </p>
            <div className="mt-3.5 max-w-[460px] rounded-xl border border-[#e9d8b4] bg-[#f7ebd2] px-3.5 py-2 text-[12px] leading-snug text-[#4f4222] sm:mt-6 sm:px-4 sm:py-3 sm:text-sm sm:leading-relaxed">
              {t('aboutPage.prototypeNote')}
            </div>
          </div>

          {/* Three photos */}
          <div>
            <div className="grid grid-cols-[1.35fr_1fr] gap-2.5 sm:grid-cols-[1.6fr_1fr] sm:gap-3">
              <div className="overflow-hidden rounded-2xl border border-[#e5e2d9]">
                <img
                  src="/images/gum6.jpeg"
                  alt={t('aboutPage.photoAlts.hand')}
                  className="h-[220px] w-full object-cover object-[50%_60%] sm:h-[312px]"
                />
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:gap-3">
                <div className="overflow-hidden rounded-2xl border border-[#e5e2d9]">
                  <img
                    src="/images/gum3.jpeg"
                    alt={t('aboutPage.photoAlts.sacks')}
                    className="h-[105px] w-full object-cover object-[50%_72%] sm:h-[150px]"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#e5e2d9]">
                  <img
                    src="/images/gum1.jpeg"
                    alt={t('aboutPage.photoAlts.branch')}
                    className="h-[105px] w-full object-cover object-[50%_52%] sm:h-[150px]"
                  />
                </div>
              </div>
            </div>
            <p className="mt-2 text-[11px] text-[#5e6560] sm:text-xs">
              {t('aboutPage.photoCaption')}
            </p>
          </div>
        </section>


        <section className="mt-10 sm:mt-16">
          <h2 className="text-[18px] font-bold leading-snug tracking-tight text-[#14221b] sm:text-[26px]">
            {t('aboutPage.whyTitle')}
          </h2>

          <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:mt-6 sm:gap-4 md:grid-cols-3">
            {surveyStats.map((item) => (
              <div
                key={item.key}
                className="flex items-center gap-3.5 rounded-2xl border border-[#e5e2d9] bg-white px-4 py-3.5 md:block md:p-6"
              >
                <p
                  dir="ltr"
                  className={`w-[78px] shrink-0 text-[24px] font-bold leading-none md:w-auto md:text-[36px] ${item.colorClass} rtl:text-right`}
                >
                  {item.value}
                </p>
                <p className="text-[13px] font-semibold leading-snug text-[#14221b] md:mt-3 md:text-[15px]">
                  {t(`aboutPage.stats.${item.key}`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Trust principles */}
        <section className="mt-10 sm:mt-16">
          <h2 className="text-[18px] font-bold leading-snug tracking-tight text-[#14221b] sm:text-[26px]">
            {t('aboutPage.trustTitle')}
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-6 sm:gap-4 md:grid-cols-2">
            {trustPoints.map((point) => {
              const Icon = point.icon
              return (
                <div
                  key={point.key}
                  className="rounded-2xl border border-[#e5e2d9] bg-white p-4 sm:p-6"
                >
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <Icon
                      className="h-4 w-4 shrink-0 text-forest sm:h-5 sm:w-5"
                      aria-hidden="true"
                    />
                    <h3 className="text-[14px] font-bold text-[#14221b] sm:text-[15px]">
                      {t(`aboutPage.trust.${point.key}.title`)}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#5e6560] sm:mt-2 sm:text-sm">
                    {t(`aboutPage.trust.${point.key}.description`)}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Contact & Photo credits */}
        <section className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4">
          <div className="rounded-2xl border border-[#e5e2d9] bg-white p-4 sm:p-6">
            <h2 className="text-[14px] font-bold text-[#14221b] sm:text-base">
              {t('aboutPage.contactTitle')}
            </h2>
            <ul className="mt-3 space-y-2 text-[13px] text-[#4f5852] sm:mt-4 sm:space-y-2.5 sm:text-sm">
              <li className="flex items-center gap-2 sm:gap-2.5">
                <HiOutlineEnvelope
                  className="h-4 w-4 shrink-0 text-[#5e6560]"
                  aria-hidden="true"
                />
                <span dir="ltr" className="break-all sm:break-normal">
                  gumchain@gmail.com
                </span>
              </li>
              <li className="flex items-center gap-2 sm:gap-2.5">
                <HiOutlinePhone
                  className="h-4 w-4 shrink-0 text-[#5e6560]"
                  aria-hidden="true"
                />
                <span dir="ltr" className="break-all sm:break-normal">
                  {t('aboutPage.contact.whatsapp')}
                </span>
              </li>
              <li className="flex items-center gap-2 sm:gap-2.5">
                <HiOutlineMapPin
                  className="h-4 w-4 shrink-0 text-[#5e6560]"
                  aria-hidden="true"
                />
                <span>{t('aboutPage.contact.location')}</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#e5e2d9] bg-white p-4 sm:p-6">
            <h2 className="text-[14px] font-bold text-[#14221b] sm:text-base">
              {t('aboutPage.creditsTitle')}
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-[#4f5852] sm:mt-4 sm:text-sm">
              {t('aboutPage.creditsBody')}
            </p>
            <p className="mt-3 text-[11px] text-[#666d68] sm:mt-4 sm:text-xs">
              {t('aboutPage.creditsCopy')}
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default AboutPage
