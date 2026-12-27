import { useState } from 'react'
import { HiOutlineLockClosed } from 'react-icons/hi2'

const markets = ['El Obeid', 'Bara', 'Umm Rawaba', 'En Nahud', 'Other']

function PriceTab() {
  const [market, setMarket] = useState('El Obeid')
  const [saleDate, setSaleDate] = useState('2026-12-21')
  const [gumType, setGumType] = useState('Hashab')
  const [condition, setCondition] = useState('Cleaned')
  const [price, setPrice] = useState('182,000')
  const [unit, setUnit] = useState<'SDG / qantar' | 'SDG total batch'>(
    'SDG / qantar',
  )
  const [quantity, setQuantity] = useState('')
  const [saleType, setSaleType] = useState('Sold')
  const [name, setName] = useState('')
  const [notes, setNotes] = useState('')
  const [phone, setPhone] = useState('+249')
  const [canContact, setCanContact] = useState(false)
  const [submitted, setSubmitted] = useState(false)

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
            <span>Market and date</span>
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                Market or place
              </label>
              <select
                value={market}
                onChange={(e) => setMarket(e.target.value)}
                className="w-full rounded-xl border border-[#dfdacf] bg-white px-3.5 py-2.5 text-sm text-[#14221b] focus:outline-none focus:ring-2 focus:ring-forest/30"
              >
                {markets.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                Date of sale or offer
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
            <span>Gum details and price</span>
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <div>
              <p className="mb-2 text-xs font-semibold text-[#14221b]">
                Gum type
              </p>
              <div className="flex flex-wrap gap-2">
                {['Hashab', 'Talha'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setGumType(opt)}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                      gumType === opt
                        ? 'border-forest bg-forest text-white'
                        : 'border-[#dfdacf] bg-white text-[#37423c] hover:border-forest'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-[#14221b]">
                Condition
              </p>
              <div className="flex flex-wrap gap-2">
                {['Cleaned', 'Partly', 'Raw'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setCondition(opt)}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                      condition === opt
                        ? 'border-forest bg-forest text-white'
                        : 'border-[#dfdacf] bg-white text-[#37423c] hover:border-forest'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                Price got or offered
              </label>
              <div className="flex items-center rounded-xl border border-[#dfdacf] px-3.5 py-2.5">
                <input
                  type="text"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full text-sm text-[#14221b] focus:outline-none"
                />
                <span className="shrink-0 text-xs text-[#666d68]">{unit}</span>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                Unit
              </label>
              <select
                value={unit}
                onChange={(e) =>
                  setUnit(
                    e.target.value as 'SDG / qantar' | 'SDG total batch',
                  )
                }
                className="w-full rounded-xl border border-[#dfdacf] bg-white px-3.5 py-2.5 text-sm text-[#14221b] focus:outline-none focus:ring-2 focus:ring-forest/30"
              >
                <option value="SDG / qantar">SDG / qantar</option>
                <option value="SDG total batch">SDG total batch</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
              Quantity / Amount{' '}
              <span className="font-normal text-[#666d68]">(optional)</span>
            </label>
            <input
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="e.g., 25 qantars or 1.2 tons"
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
            <span>Source &amp; optional details</span>
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-semibold text-[#14221b]">
                Sale type
              </p>
              <div className="flex flex-wrap gap-2">
                {['Sold', 'Offered price'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSaleType(opt)}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                      saleType === opt
                        ? 'border-forest bg-forest text-white'
                        : 'border-[#dfdacf] bg-white text-[#37423c] hover:border-forest'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                Your name{' '}
                <span className="font-normal text-[#666d68]">(optional)</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="So we can credit you"
                className="w-full rounded-xl border border-[#dfdacf] px-3.5 py-2.5 text-sm text-[#14221b] placeholder:text-[#8c928e] focus:outline-none focus:ring-2 focus:ring-forest/30"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
              Notes or place of sale{' '}
              <span className="font-normal text-[#666d68]">(optional)</span>
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., sold at El Obeid auction, clean batch, dry"
              className="w-full rounded-xl border border-[#dfdacf] px-3.5 py-2.5 text-sm text-[#14221b] placeholder:text-[#8c928e] focus:outline-none focus:ring-2 focus:ring-forest/30"
            />
          </div>

          <div className="mt-4 grid grid-cols-1 items-start gap-3 sm:grid-cols-2 sm:items-end sm:gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                Phone or WhatsApp{' '}
                <span className="font-normal text-[#666d68]">(optional)</span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-[#dfdacf] px-3.5 py-2.5 text-sm text-[#14221b] focus:outline-none focus:ring-2 focus:ring-forest/30"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-xs text-[#37423c] sm:pb-2.5">
              <input
                type="checkbox"
                checked={canContact}
                onChange={(e) => setCanContact(e.target.checked)}
                className="h-4 w-4 rounded accent-forest"
              />
              <span>You can contact me to verify this price.</span>
            </label>
          </div>
        </div>

        {submitted ? (
          <p className="rounded-2xl bg-[#dff3e7] px-5 py-3.5 text-sm font-medium text-[#187948]">
            Thank you! Your price report has been sent for review.
          </p>
        ) : (
          <button
            type="submit"
            className="w-full cursor-pointer rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark sm:w-auto"
          >
            Submit price for review →
          </button>
        )}
      </form>

      {/* Sidebar tips */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="rounded-3xl border border-[#e5e2d9] bg-white p-6">
          <h3 className="text-[15px] font-bold text-[#14221b]">
            How prices are verified
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e6560]">
            All submitted prices go to a human reviewer at the market. Approved
            prices are added to the official database. The AI never guesses or
            generates prices.
          </p>
        </div>

        <div className="rounded-3xl border border-[#e5e2d9] bg-white p-6">
          <h3 className="text-[15px] font-bold text-[#14221b]">
            Recent reference
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e6560]">
            El Obeid Hashab was 180,000–185,000 SDG/qantar on 21 Dec. Reporting
            prices helps fellow producers negotiate fairly.
          </p>
        </div>

        <div className="rounded-3xl border border-[#ecd9ad] bg-[#faebd0]/70 p-6">
          <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#14221b]">
            <HiOutlineLockClosed className="h-4 w-4 text-[#9b6412]" />
            <span>Your privacy</span>
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e523a]">
            No account needed. Your phone number is only used by the review team
            if verification is needed. It is never shared or shown to the
            public.
          </p>
        </div>
      </aside>
    </div>
  )
}

export default PriceTab
