import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { HiOutlineLockClosed } from 'react-icons/hi2'

const marketKeys = ['elObeid', 'bara', 'ummRawaba', 'enNahud', 'other'] as const

function PriceTab() {
  const { t } = useTranslation()
  const [market, setMarket] = useState('elObeid')
  const [saleDate, setSaleDate] = useState('2026-12-21')
  const [gumType, setGumType] = useState('hashab')
  const [condition, setCondition] = useState('cleaned')
  const [price, setPrice] = useState('182,000')
  const [unit, setUnit] = useState<'qantar' | 'batch'>('qantar')
  const [quantity, setQuantity] = useState('')
  const [saleType, setSaleType] = useState('sold')
  const [name, setName] = useState('')
  const [notes, setNotes] = useState('')
  const [phone, setPhone] = useState('+249')
  const [canContact, setCanContact] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const unitLabel =
    unit === 'qantar' ? t('common.sdgPerQantar') : t('common.sdgTotalBatch')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Main form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-7 rounded-3xl border border-[#e5e2d9] bg-white p-4 sm:space-y-8 sm:p-8 lg:col-span-8"
      >
        {/* Step 1: Market and date */}
        <div>
          <h2 className="flex items-center gap-2.5 text-[15px] font-bold text-[#14221b]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest text-xs text-white">
              1
            </span>
            <span>{t('priceTab.step1')}</span>
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                {t('priceTab.market')}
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
                {t('priceTab.saleDate')}
              </label>
              <input
                type="date"
                value={saleDate}
                onChange={(e) => setSaleDate(e.target.value)}
                className="w-full rounded-xl border border-[#dfdacf] bg-white px-3.5 py-2.5 text-sm text-[#14221b] focus:outline-none focus:ring-2 focus:ring-forest/30"
              />
            </div>
          </div>
        </div>

        {/* Step 2: Gum details and price */}
        <div>
          <h2 className="flex items-center gap-2.5 text-[15px] font-bold text-[#14221b]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest text-xs text-white">
              2
            </span>
            <span>{t('priceTab.step2')}</span>
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <div>
              <p className="mb-2 text-xs font-semibold text-[#14221b]">
                {t('priceTab.gumType')}
              </p>
              <div className="flex flex-wrap gap-2">
                {(['hashab', 'talha'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setGumType(opt)}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${gumType === opt
                      ? 'border-forest bg-forest text-white'
                      : 'border-[#dfdacf] bg-white text-[#37423c] hover:border-forest'
                      }`}
                  >
                    {t(`common.gumTypes.${opt}`)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-[#14221b]">
                {t('priceTab.condition')}
              </p>
              <div className="flex flex-wrap gap-2">
                {(['cleaned', 'partly', 'raw'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setCondition(opt)}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${condition === opt
                      ? 'border-forest bg-forest text-white'
                      : 'border-[#dfdacf] bg-white text-[#37423c] hover:border-forest'
                      }`}
                  >
                    {t(`common.conditions.${opt}`)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                {t('priceTab.priceLabel')}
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
                  {unitLabel}
                </span>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                {t('priceTab.unitLabel')}
              </label>
              <select
                value={unit}
                onChange={(e) =>
                  setUnit(e.target.value as 'qantar' | 'batch')
                }
                className="w-full rounded-xl border border-[#dfdacf] bg-white px-3.5 py-2.5 text-sm text-[#14221b] focus:outline-none focus:ring-2 focus:ring-forest/30"
              >
                <option value="qantar">{t('common.sdgPerQantar')}</option>
                <option value="batch">{t('common.sdgTotalBatch')}</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
              {t('priceTab.quantityLabel')}{' '}
              <span className="font-normal text-[#666d68]">
                {t('common.optional')}
              </span>
            </label>
            <input
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder={t('priceTab.quantityPlaceholder')}
              className="w-full rounded-xl border border-[#dfdacf] px-3.5 py-2.5 text-sm text-[#14221b] placeholder:text-[#8c928e] focus:outline-none focus:ring-2 focus:ring-forest/30"
            />
          </div>
        </div>

        {/* Step 3: Source and optional details */}
        <div>
          <h2 className="flex items-center gap-2.5 text-[15px] font-bold text-[#14221b]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest text-xs text-white">
              3
            </span>
            <span>{t('priceTab.step3')}</span>
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-semibold text-[#14221b]">
                {t('priceTab.saleType')}
              </p>
              <div className="flex flex-wrap gap-2">
                {(['sold', 'offered'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSaleType(opt)}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${saleType === opt
                      ? 'border-forest bg-forest text-white'
                      : 'border-[#dfdacf] bg-white text-[#37423c] hover:border-forest'
                      }`}
                  >
                    {t(`priceTab.saleTypeOpts.${opt}`)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                {t('priceTab.nameLabel')}{' '}
                <span className="font-normal text-[#666d68]">
                  {t('common.optional')}
                </span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('priceTab.namePlaceholder')}
                className="w-full rounded-xl border border-[#dfdacf] px-3.5 py-2.5 text-sm text-[#14221b] placeholder:text-[#8c928e] focus:outline-none focus:ring-2 focus:ring-forest/30"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
              {t('priceTab.notesLabel')}{' '}
              <span className="font-normal text-[#666d68]">
                {t('common.optional')}
              </span>
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t('priceTab.notesPlaceholder')}
              className="w-full rounded-xl border border-[#dfdacf] px-3.5 py-2.5 text-sm text-[#14221b] placeholder:text-[#8c928e] focus:outline-none focus:ring-2 focus:ring-forest/30"
            />
          </div>

          <div className="mt-4 grid grid-cols-1 items-start gap-3 sm:grid-cols-2 sm:items-end sm:gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                {t('priceTab.phoneLabel')}{' '}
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
              <span>{t('priceTab.canContact')}</span>
            </label>
          </div>
        </div>

        {submitted ? (
          <p className="rounded-2xl bg-[#dff3e7] px-5 py-3.5 text-sm font-medium text-[#187948]">
            {t('priceTab.success')}
          </p>
        ) : (
          <button
            type="submit"
            className="w-full cursor-pointer rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark sm:w-auto"
          >
            {t('priceTab.submit')}
          </button>
        )}
      </form>

      {/* Sidebar tips */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="rounded-3xl border border-[#e5e2d9] bg-white p-6">
          <h3 className="text-[15px] font-bold text-[#14221b]">
            {t('priceTab.howVerifiedTitle')}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e6560]">
            {t('priceTab.howVerifiedBody')}
          </p>
        </div>

        <div className="rounded-3xl border border-[#e5e2d9] bg-white p-6">
          <h3 className="text-[15px] font-bold text-[#14221b]">
            {t('priceTab.referenceTitle')}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e6560]">
            {t('priceTab.referenceBody')}
          </p>
        </div>

        <div className="rounded-3xl border border-[#ecd9ad] bg-[#faebd0]/70 p-6">
          <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#14221b]">
            <HiOutlineLockClosed className="h-4 w-4 text-[#9b6412]" />
            <span>{t('priceTab.privacyTitle')}</span>
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e523a]">
            {t('priceTab.privacyBody')}
          </p>
        </div>
      </aside>
    </div>
  )
}

export default PriceTab
