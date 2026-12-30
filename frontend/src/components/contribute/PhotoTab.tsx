import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { HiOutlineLockClosed } from 'react-icons/hi2'
import { IoChatbubbleEllipses, IoCloudUploadOutline } from 'react-icons/io5'
import { Link } from 'react-router-dom'

const marketKeys = ['elObeid', 'bara', 'ummRawaba', 'enNahud', 'other'] as const

interface PillOption {
  value: string
  labelKey: string
}

function PillGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: PillOption[]
  value: string
  onChange: (val: string) => void
}) {
  const { t } = useTranslation()

  return (
    <div>
      <p className="mb-2 text-xs font-semibold text-[#14221b]">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = value === option.value
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${active
                ? 'border-forest bg-forest text-white'
                : 'border-[#dfdacf] bg-white text-[#37423c] hover:border-forest'
                }`}
            >
              {t(option.labelKey)}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function PhotoTab() {
  const { t } = useTranslation()
  const [previews, setPreviews] = useState<string[]>([
    '/images/gum6.jpeg',
    '/images/gum4.jpeg',
  ])
  const [gumType, setGumType] = useState('hashab')
  const [cleaned, setCleaned] = useState('cleaned')
  const [colour, setColour] = useState('amber')
  const [bark, setBark] = useState('little')
  const [dryness, setDryness] = useState('dryHard')
  const [grade, setGrade] = useState('medium')
  const [market, setMarket] = useState('elObeid')
  const [dateTaken, setDateTaken] = useState('2026-12-21')
  const [price, setPrice] = useState('182,000')
  const [name, setName] = useState('')
  const [qualityNotes, setQualityNotes] = useState('')
  const [phone, setPhone] = useState('+249')
  const [canContact, setCanContact] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files || files.length === 0) return
    const urls = Array.from(files).map((file) => URL.createObjectURL(file))
    setPreviews((prev) => [...prev, ...urls])
    e.target.value = ''
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Main form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 lg:col-span-8 lg:space-y-8 lg:rounded-3xl lg:border lg:border-[#e5e2d9] lg:bg-white lg:p-8"
      >
        {/* Step 1: Photos */}
        <div className="rounded-3xl border border-[#e5e2d9] bg-white p-4 sm:p-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
          <h2 className="flex items-center gap-2.5 text-[15px] font-bold text-[#14221b]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest text-xs text-white">
              1
            </span>
            <span>{t('photoTab.step1')}</span>
          </h2>

          <label className="mt-3 flex cursor-pointer flex-row items-center gap-3.5 rounded-2xl border-2 border-dashed border-[#dfdacf] bg-[#FAF8F1]/60 px-4 py-4 text-start transition-colors hover:border-forest sm:mt-4 sm:flex-col sm:justify-center sm:px-6 sm:py-9 sm:text-center">
            <IoCloudUploadOutline className="h-7 w-7 shrink-0 text-[#4c5d54] sm:h-8 sm:w-8" />
            <div>
              <span className="block text-sm font-semibold text-[#14221b]">
                {t('photoTab.dropTitle')}
                <span className="hidden sm:inline">
                  {t('photoTab.dropTitleExtra')}
                </span>
              </span>
              <span className="mt-0.5 block text-xs text-[#666d68]">
                {t('photoTab.dropHint')}
              </span>
            </div>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          <div className="mt-3 flex flex-wrap gap-2.5 sm:mt-4 sm:gap-3">
            {previews.map((src, index) => (
              <img
                key={`${src}-${index}`}
                src={src}
                alt={t('photoTab.sampleAlt', { num: index + 1 })}
                className="h-14 w-14 rounded-xl border border-[#e5e2d9] object-cover sm:h-16 sm:w-16 sm:rounded-2xl"
              />
            ))}
          </div>
        </div>

        {/* Step 2: Gum description */}
        <div className="rounded-3xl border border-[#e5e2d9] bg-white p-4 sm:p-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
          <h2 className="flex items-center gap-2.5 text-[15px] font-bold text-[#14221b]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest text-xs text-white">
              2
            </span>
            <span>
              {t('photoTab.step2')}
              <span className="hidden lg:inline">
                {t('photoTab.step2HintInline')}
              </span>
            </span>
          </h2>
          <p className="mt-1 ps-8 text-xs text-[#5e6560] lg:hidden">
            {t('photoTab.step2Hint')}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <PillGroup
              label={t('photoTab.gumType')}
              options={[
                { value: 'hashab', labelKey: 'common.gumTypes.hashab' },
                { value: 'talha', labelKey: 'common.gumTypes.talha' },
              ]}
              value={gumType}
              onChange={setGumType}
            />
            <PillGroup
              label={t('photoTab.cleaned')}
              options={[
                { value: 'cleaned', labelKey: 'common.conditions.cleaned' },
                { value: 'partly', labelKey: 'common.conditions.partly' },
                { value: 'raw', labelKey: 'common.conditions.raw' },
              ]}
              value={cleaned}
              onChange={setCleaned}
            />
            <PillGroup
              label={t('photoTab.colour')}
              options={[
                { value: 'light', labelKey: 'photoTab.colourOpts.light' },
                { value: 'amber', labelKey: 'photoTab.colourOpts.amber' },
                { value: 'dark', labelKey: 'photoTab.colourOpts.dark' },
              ]}
              value={colour}
              onChange={setColour}
            />
            <PillGroup
              label={t('photoTab.bark')}
              options={[
                { value: 'none', labelKey: 'photoTab.barkOpts.none' },
                { value: 'little', labelKey: 'photoTab.barkOpts.little' },
                { value: 'lot', labelKey: 'photoTab.barkOpts.lot' },
              ]}
              value={bark}
              onChange={setBark}
            />
            <PillGroup
              label={t('photoTab.dryness')}
              options={[
                { value: 'dryHard', labelKey: 'photoTab.drynessOpts.dryHard' },
                { value: 'bitSoft', labelKey: 'photoTab.drynessOpts.bitSoft' },
                { value: 'notSure', labelKey: 'photoTab.drynessOpts.notSure' },
              ]}
              value={dryness}
              onChange={setDryness}
            />
            <PillGroup
              label={t('photoTab.grade')}
              options={[
                { value: 'high', labelKey: 'photoTab.gradeOpts.high' },
                { value: 'medium', labelKey: 'photoTab.gradeOpts.medium' },
                { value: 'low', labelKey: 'photoTab.gradeOpts.low' },
                { value: 'notSure', labelKey: 'photoTab.gradeOpts.notSure' },
              ]}
              value={grade}
              onChange={setGrade}
            />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                {t('photoTab.market')}
              </label>
              <select
                value={market}
                onChange={(e) => setMarket(e.target.value)}
                className="w-full rounded-xl border border-[#dfdacf] bg-white px-3.5 py-2.5 text-sm text-[#14221b] focus:outline-none focus:ring-2 focus:ring-forest/30"
              >
                {marketKeys.map((key) => (
                  <option key={key} value={key}>
                    {t(`common.markets.${key}`)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                {t('photoTab.dateTaken')}
              </label>
              <input
                type="date"
                value={dateTaken}
                onChange={(e) => setDateTaken(e.target.value)}
                className="w-full rounded-xl border border-[#dfdacf] bg-white px-3.5 py-2.5 text-sm text-[#14221b] focus:outline-none focus:ring-2 focus:ring-forest/30"
              />
            </div>
          </div>
        </div>

        {/* Step 3: Optional details */}
        <div className="rounded-3xl border border-[#e5e2d9] bg-white p-4 sm:p-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
          <h2 className="flex items-center gap-2.5 text-[15px] font-bold text-[#14221b]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest text-xs text-white">
              3
            </span>
            <span>{t('photoTab.step3')}</span>
          </h2>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                {t('photoTab.priceLabel')}{' '}
                <span className="font-normal text-[#666d68]">
                  {t('common.optional')}
                </span>
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-[#dfdacf] px-3.5 py-2.5">
                <input
                  type="text"
                  dir="ltr"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full text-sm text-[#14221b] focus:outline-none rtl:text-right"
                />
                <span className="shrink-0 text-xs text-[#666d68]">
                  {t('common.sdgPerQantar')}
                </span>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                {t('photoTab.nameLabel')}{' '}
                <span className="font-normal text-[#666d68]">
                  {t('common.optional')}
                </span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('photoTab.namePlaceholder')}
                className="w-full rounded-xl border border-[#dfdacf] px-3.5 py-2.5 text-sm text-[#14221b] placeholder:text-[#8c928e] focus:outline-none focus:ring-2 focus:ring-forest/30"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
              {t('photoTab.qualityNotesLabel')}{' '}
              <span className="font-normal text-[#666d68]">
                {t('common.optional')}
              </span>
            </label>
            <textarea
              rows={2}
              value={qualityNotes}
              onChange={(e) => setQualityNotes(e.target.value)}
              placeholder={t('photoTab.qualityNotesPlaceholder')}
              className="w-full rounded-xl border border-[#dfdacf] px-3.5 py-2.5 text-sm text-[#14221b] placeholder:text-[#8c928e] focus:outline-none focus:ring-2 focus:ring-forest/30"
            />
          </div>

          <div className="mt-4 grid grid-cols-1 items-start gap-3 sm:grid-cols-2 sm:items-end sm:gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                {t('photoTab.phoneLabel')}{' '}
                <span className="font-normal text-[#666d68]">
                  {t('common.optional')}
                </span>
              </label>
              <input
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-[#dfdacf] px-3.5 py-2.5 text-left text-sm text-[#14221b] focus:outline-none focus:ring-2 focus:ring-forest/30"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-xs text-[#37423c] sm:pb-2.5">
              <input
                type="checkbox"
                checked={canContact}
                onChange={(e) => setCanContact(e.target.checked)}
                className="h-4 w-4 rounded accent-forest"
              />
              <span>{t('photoTab.canContact')}</span>
            </label>
          </div>

          {submitted ? (
            <p className="mt-6 rounded-2xl bg-[#dff3e7] px-5 py-3.5 text-sm font-medium text-[#187948]">
              {t('photoTab.success')}
            </p>
          ) : (
            <button
              type="submit"
              className="mt-6 cursor-pointer rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
            >
              {t('photoTab.submit')}
            </button>
          )}
        </div>
      </form>

      {/* Sidebar tips */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="rounded-2xl border border-[#e5e2d9] bg-[#f4f1e8]/70 p-4 lg:rounded-3xl lg:bg-white lg:p-6">
          <h3 className="text-[14px] font-bold text-[#14221b] lg:text-[16px]">
            {t('photoTab.goodPhotoTitle')}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#5e6560] lg:hidden">
            {t('photoTab.goodPhotoMobile')}
          </p>
          <ol className="mt-4 hidden space-y-3 text-xs leading-relaxed text-[#5e6560] lg:block">
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0eee6] font-semibold text-[#14221b]">
                1
              </span>
              <span>{t('photoTab.goodPhotoTip1')}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0eee6] font-semibold text-[#14221b]">
                2
              </span>
              <span>{t('photoTab.goodPhotoTip2')}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0eee6] font-semibold text-[#14221b]">
                3
              </span>
              <span>{t('photoTab.goodPhotoTip3')}</span>
            </li>
          </ol>
        </div>

        <div className="hidden rounded-3xl border border-[#e5e2d9] bg-white p-6 lg:block">
          <h3 className="text-[15px] font-bold text-[#14221b]">
            {t('photoTab.whyAskTitle')}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e6560]">
            {t('photoTab.whyAskBody')}
          </p>
        </div>

        <div className="hidden rounded-3xl border border-[#e5e2d9] bg-white p-6 lg:block">
          <h3 className="text-[15px] font-bold text-[#14221b]">
            {t('photoTab.onlyPriceTitle')}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e6560]">
            {t('photoTab.onlyPriceBody')}
          </p>
          <Link
            to="/#ask"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#dfdacf] bg-white px-4 py-2 text-xs font-semibold text-[#14221b] transition-colors hover:bg-[#f4f1e8]"
          >
            <IoChatbubbleEllipses className="h-3.5 w-3.5" />
            <span>{t('photoTab.shareInChat')}</span>
          </Link>
        </div>

        <div className="rounded-3xl border border-[#ecd9ad] bg-[#faebd0]/70 p-6">
          <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#14221b]">
            <HiOutlineLockClosed className="h-4 w-4 text-[#9b6412]" />
            <span>{t('photoTab.privacyTitle')}</span>
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e523a]">
            {t('photoTab.privacyBody')}
          </p>
        </div>
      </aside>
    </div>
  )
}

export default PhotoTab
