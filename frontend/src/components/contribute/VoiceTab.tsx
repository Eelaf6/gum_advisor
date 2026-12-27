import { useEffect, useState } from 'react'
import { HiOutlineLockClosed, HiOutlineMicrophone } from 'react-icons/hi2'
import {
  IoChatbubbleEllipses,
  IoCloudUploadOutline,
  IoPause,
  IoPlay,
  IoVolumeHighOutline,
} from 'react-icons/io5'
import { Link } from 'react-router-dom'

const markets = ['El Obeid', 'Bara', 'Umm Rawaba', 'En Nahud', 'Other']
const waveHeights = [18, 32, 46, 24, 54, 38, 22, 48, 34, 60, 28, 42, 20, 50, 36, 26, 44, 30, 52, 22, 38, 18]

function VoiceTab() {
  const [recording, setRecording] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [audioFileName, setAudioFileName] = useState('')
  const [gumType, setGumType] = useState('Hashab')
  const [topic, setTopic] = useState('Price report')
  const [market, setMarket] = useState('El Obeid')
  const [dateRecorded, setDateRecorded] = useState('2026-12-21')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('+249')
  const [notes, setNotes] = useState('')
  const [canContact, setCanContact] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!recording) return
    const timer = window.setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [recording])

  function toggleRecording() {
    if (!recording) {
      setSeconds(0)
    }
    setRecording((prev) => !prev)
  }

  const formattedTime = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

  function handleAudioChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      setAudioFileName(file.name)
    }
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
        {/* Step 1: Record or upload */}
        <div className="rounded-3xl border border-[#e5e2d9] bg-white p-4 sm:p-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
          <h2 className="flex items-center gap-2.5 text-[15px] font-bold text-[#14221b]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest text-xs text-white">
              1
            </span>
            <span>Record or upload voice note</span>
          </h2>

          <div className="mt-4 flex items-center justify-center gap-3.5 sm:mt-6 sm:gap-4">
            <button
              type="button"
              onClick={toggleRecording}
              aria-label="Toggle voice recording"
              className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-white shadow-md transition-transform active:scale-95 sm:h-14 sm:w-14 ${
                recording ? 'animate-pulse bg-[#b8322b]' : 'bg-[#c94136]'
              }`}
            >
              <HiOutlineMicrophone className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
            <div>
              <p className="text-sm font-bold text-[#14221b] sm:text-base">
                {recording ? 'Recording...' : 'Tap to Record'}
              </p>
              <p className="text-xs text-[#666d68]">
                {recording ? `${formattedTime} · Tap to stop` : formattedTime}
              </p>
            </div>
          </div>

          {/* Waveform preview */}
          <div className="mt-4 flex h-12 items-center justify-center gap-1 rounded-2xl bg-[#eef4f1] px-4 sm:mt-6 sm:h-16 sm:gap-1.5 sm:px-6">
            {waveHeights.map((h, i) => (
              <span
                key={i}
                className={`w-1 rounded-full transition-all duration-300 ${
                  recording ? 'bg-[#c94136]' : 'bg-[#6d9486]'
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          <p className="mt-4 text-xs font-medium text-[#5e6560] sm:mt-5">
            Or upload audio file
          </p>

          <label className="mt-2 flex cursor-pointer flex-row items-center gap-3 rounded-2xl border-2 border-dashed border-[#dfdacf] bg-[#FAF8F1]/60 px-4 py-3 text-left transition-colors hover:border-forest sm:flex-col sm:justify-center sm:px-6 sm:py-5 sm:text-center">
            <IoCloudUploadOutline className="h-5 w-5 shrink-0 text-[#4c5d54]" />
            <div>
              <span className="block text-sm font-semibold text-[#14221b]">
                {audioFileName || 'Upload audio file'}
              </span>
              <span className="mt-0.5 block text-xs text-[#666d68]">
                MP3, M4A, WAV up to 10 MB
              </span>
            </div>
            <input
              type="file"
              accept="audio/*"
              onChange={handleAudioChange}
              className="hidden"
            />
          </label>

          {/* Simple player bar */}
          <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#e5e2d9] bg-[#f7f5ee] px-3.5 py-2 sm:mt-4 sm:px-4 sm:py-2.5">
            <button
              type="button"
              onClick={() => setPlaying((prev) => !prev)}
              aria-label="Play or pause preview"
              className="cursor-pointer text-[#14221b]"
            >
              {playing ? (
                <IoPause className="h-4 w-4" />
              ) : (
                <IoPlay className="h-4 w-4" />
              )}
            </button>
            <div className="h-1 flex-1 rounded-full bg-[#dcd8cd]">
              <div className="h-1 w-1/6 rounded-full bg-[#5e6560]" />
            </div>
            <IoVolumeHighOutline className="h-4 w-4 text-[#5e6560]" />
          </div>
        </div>

        {/* Step 2: Quick context */}
        <div className="rounded-3xl border border-[#e5e2d9] bg-white p-4 sm:p-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
          <h2 className="flex items-center gap-2.5 text-[15px] font-bold text-[#14221b]">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-xs text-white">
              2
            </span>
            <span>
              Quick context
              <span className="hidden lg:inline">
                . Tap one answer in each row.
              </span>
            </span>
          </h2>
          <p className="mt-1 pl-8 text-xs text-[#5e6560] lg:hidden">
            Tap one answer in each row.
          </p>

          <div className="mt-5 space-y-5">
            <div>
              <p className="mb-2 text-xs font-semibold text-[#14221b]">
                Gum type
              </p>
              <div className="flex flex-wrap gap-2">
                {['Hashab', 'Talha', 'Both / Not sure'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setGumType(opt)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors sm:px-3.5 sm:py-1.5 ${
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
                Topic of voice note
              </p>
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {[
                  'Price report',
                  'Quality / Advice',
                  'Storage / Harvest',
                  'Other',
                ].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setTopic(opt)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-center text-xs font-medium whitespace-nowrap transition-colors sm:px-3.5 sm:py-1.5 ${
                      topic === opt
                        ? 'border-forest bg-forest text-white'
                        : 'border-[#dfdacf] bg-white text-[#37423c] hover:border-forest'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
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
                  Date of recording
                </label>
                <input
                  type="date"
                  value={dateRecorded}
                  onChange={(e) => setDateRecorded(e.target.value)}
                  className="w-full rounded-xl border border-[#dfdacf] bg-white px-3.5 py-2.5 text-sm text-[#14221b] focus:outline-none focus:ring-2 focus:ring-forest/30"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Step 3: Optional details */}
        <div className="rounded-3xl border border-[#e5e2d9] bg-white p-4 sm:p-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
          <h2 className="flex items-center gap-2.5 text-[15px] font-bold text-[#14221b]">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-xs text-white">
              3
            </span>
            <span>Add more if you can</span>
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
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
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
              Any written notes?{' '}
              <span className="font-normal text-[#666d68]">(optional)</span>
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Type brief notes about your voice message..."
              className="w-full rounded-xl border border-[#dfdacf] px-3.5 py-2.5 text-sm text-[#14221b] placeholder:text-[#8c928e] focus:outline-none focus:ring-2 focus:ring-forest/30"
            />
          </div>

          <label className="mt-4 flex cursor-pointer items-center gap-2 text-xs text-[#37423c]">
            <input
              type="checkbox"
              checked={canContact}
              onChange={(e) => setCanContact(e.target.checked)}
              className="h-4 w-4 rounded accent-forest"
            />
            <span>You can contact me about this audio recording.</span>
          </label>

          {submitted ? (
            <p className="mt-6 rounded-2xl bg-[#dff3e7] px-5 py-3.5 text-sm font-medium text-[#187948]">
              Thank you! Your voice note has been sent for review.
            </p>
          ) : (
            <button
              type="submit"
              className="mt-6 w-full cursor-pointer rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark sm:w-auto"
            >
              Submit voice note →
            </button>
          )}
        </div>
      </form>

      {/* Sidebar tips */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="rounded-3xl border border-[#e5e2d9] bg-white p-6">
          <h3 className="text-[16px] font-bold text-[#14221b]">
            Tips for clear audio
          </h3>
          <ol className="mt-4 space-y-3 text-xs leading-relaxed text-[#5e6560]">
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0eee6] font-semibold text-[#14221b]">
                1
              </span>
              <span>Speak clearly in Sudanese Arabic or your local dialect.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0eee6] font-semibold text-[#14221b]">
                2
              </span>
              <span>Keep background wind and market noise to a minimum.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0eee6] font-semibold text-[#14221b]">
                3
              </span>
              <span>
                State details clearly (market, price per qantar, gum type, or
                quality issue).
              </span>
            </li>
          </ol>
        </div>

        <div className="hidden rounded-3xl border border-[#e5e2d9] bg-white p-6 lg:block">
          <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#14221b]">
            <HiOutlineMicrophone className="h-4 w-4 text-[#4c5d54]" />
            <span>How voice helps</span>
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e6560]">
            Many producers share knowledge best by speaking. We transcribe and
            analyze audio to understand local market prices and quality questions
            across Sudan.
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
            hears it. Your audio will only be used to improve the Arabic
            advisor.
          </p>
        </div>
      </aside>
    </div>
  )
}

export default VoiceTab
