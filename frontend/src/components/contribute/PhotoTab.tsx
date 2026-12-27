import { useState } from 'react'
import { HiOutlineLockClosed } from 'react-icons/hi2'
import { IoChatbubbleEllipses, IoCloudUploadOutline } from 'react-icons/io5'
import { Link } from 'react-router-dom'

const markets = ['El Obeid', 'Bara', 'Umm Rawaba', 'En Nahud', 'Other']

function PillGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: string[]
  value: string
  onChange: (val: string) => void
}) {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold text-[#14221b]">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = value === option
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? 'border-forest bg-forest text-white'
                  : 'border-[#dfdacf] bg-white text-[#37423c] hover:border-forest'
              }`}
            >
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function PhotoTab() {
  const [previews, setPreviews] = useState<string[]>([
    '/images/gum6.jpeg',
    '/images/gum4.jpeg',
  ])
  const [gumType, setGumType] = useState('Hashab')
  const [cleaned, setCleaned] = useState('Cleaned')
  const [colour, setColour] = useState('Amber')
  const [bark, setBark] = useState('A little')
  const [dryness, setDryness] = useState('Dry and hard')
  const [grade, setGrade] = useState('Medium')
  const [market, setMarket] = useState('El Obeid')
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
      {/* Main form (3 separate cards on mobile, unified card on desktop) */}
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
            <span>Photos</span>
          </h2>

          <label className="mt-3 flex cursor-pointer flex-row items-center gap-3.5 rounded-2xl border-2 border-dashed border-[#dfdacf] bg-[#FAF8F1]/60 px-4 py-4 text-left transition-colors hover:border-forest sm:mt-4 sm:flex-col sm:justify-center sm:px-6 sm:py-9 sm:text-center">
            <IoCloudUploadOutline className="h-7 w-7 shrink-0 text-[#4c5d54] sm:h-8 sm:w-8" />
            <div>
              <span className="block text-sm font-semibold text-[#14221b]">
                Choose photos
                <span className="hidden sm:inline"> or drop them here</span>
              </span>
              <span className="mt-0.5 block text-xs text-[#666d68]">
                JPG or PNG, up to 5 MB each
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
                alt={`Gum sample ${index + 1}`}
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
              Describe the gum
              <span className="hidden lg:inline">
                . Tap one answer in each row.
              </span>
            </span>
          </h2>
          <p className="mt-1 pl-8 text-xs text-[#5e6560] lg:hidden">
            Tap one answer in each row.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <PillGroup
              label="Gum type"
              options={['Hashab', 'Talha']}
              value={gumType}
              onChange={setGumType}
            />
            <PillGroup
              label="Is it cleaned?"
              options={['Cleaned', 'Partly', 'Raw']}
              value={cleaned}
              onChange={setCleaned}
            />
            <PillGroup
              label="Colour"
              options={['Light', 'Amber', 'Dark']}
              value={colour}
              onChange={setColour}
            />
            <PillGroup
              label="Bark or dirt in it"
              options={['None', 'A little', 'A lot']}
              value={bark}
              onChange={setBark}
            />
            <PillGroup
              label="How dry is it?"
              options={['Dry and hard', 'A bit soft', 'Not sure']}
              value={dryness}
              onChange={setDryness}
            />
            <PillGroup
              label="Grade you think it is"
              options={['High', 'Medium', 'Low', 'Not sure']}
              value={grade}
              onChange={setGrade}
            />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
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
                Date taken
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
            <span>Add more if you can</span>
          </h2>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                Price you got or were offered{' '}
                <span className="font-normal text-[#666d68]">(optional)</span>
              </label>
              <div className="flex items-center rounded-xl border border-[#dfdacf] px-3.5 py-2.5">
                <input
                  type="text"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full text-sm text-[#14221b] focus:outline-none"
                />
                <span className="shrink-0 text-xs text-[#666d68]">
                  SDG / qantar
                </span>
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
              How can you tell its quality?{' '}
              <span className="font-normal text-[#666d68]">(optional)</span>
            </label>
            <textarea
              rows={2}
              value={qualityNotes}
              onChange={(e) => setQualityNotes(e.target.value)}
              placeholder="For example: big clear pieces, a little bark"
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
              <span>You can contact me about these photos.</span>
            </label>
          </div>

          {submitted ? (
            <p className="mt-6 rounded-2xl bg-[#dff3e7] px-5 py-3.5 text-sm font-medium text-[#187948]">
              Thank you! Your photos have been queued for review.
            </p>
          ) : (
            <button
              type="submit"
              className="mt-6 cursor-pointer rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
            >
              Submit photos for review →
            </button>
          )}
        </div>
      </form>

      {/* Sidebar tips */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="rounded-2xl border border-[#e5e2d9] bg-[#f4f1e8]/70 p-4 lg:rounded-3xl lg:bg-white lg:p-6">
          <h3 className="text-[14px] font-bold text-[#14221b] lg:text-[16px]">
            A good photo
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#5e6560] lg:hidden">
            1. Daylight, no flash · 2. Plain cloth behind · 3. Whole batch +
            close-up
          </p>
          <ol className="mt-4 hidden space-y-3 text-xs leading-relaxed text-[#5e6560] lg:block">
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0eee6] font-semibold text-[#14221b]">
                1
              </span>
              <span>Daylight, in the shade, no flash.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0eee6] font-semibold text-[#14221b]">
                2
              </span>
              <span>A plain cloth or empty sack behind it.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0eee6] font-semibold text-[#14221b]">
                3
              </span>
              <span>The whole batch, plus one close-up.</span>
            </li>
          </ol>
        </div>

        <div className="hidden rounded-3xl border border-[#e5e2d9] bg-white p-6 lg:block">
          <h3 className="text-[15px] font-bold text-[#14221b]">
            Why we ask these questions
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e6560]">
            Your answers become labels for the photos. With a price, they show
            how quality affects price, and help train a quality model later.
          </p>
        </div>

        <div className="hidden rounded-3xl border border-[#e5e2d9] bg-white p-6 lg:block">
          <h3 className="text-[15px] font-bold text-[#14221b]">
            Only want to share a price?
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e6560]">
            Tell the chat what you sold. It checks the details with you, then
            sends it for review.
          </p>
          <Link
            to="/#ask"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#dfdacf] bg-white px-4 py-2 text-xs font-semibold text-[#14221b] transition-colors hover:bg-[#f4f1e8]"
          >
            <IoChatbubbleEllipses className="h-3.5 w-3.5" />
            <span>Share a price in the chat</span>
          </Link>
        </div>

        <div className="rounded-3xl border border-[#ecd9ad] bg-[#faebd0]/70 p-6">
          <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#14221b]">
            <HiOutlineLockClosed className="h-4 w-4 text-[#9b6412]" />
            <span>Your privacy</span>
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e523a]">
            No account needed. Your phone number is optional and only the team
            sees it. Location data is removed.
          </p>
        </div>
      </aside>
    </div>
  )
}

export default PhotoTab
