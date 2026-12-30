import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { HiOutlineLockClosed, HiOutlineMicrophone } from 'react-icons/hi2'
import {
  IoChatbubbleEllipses,
  IoCloudUploadOutline,
  IoPause,
  IoPlay,
  IoVolumeHighOutline,
} from 'react-icons/io5'
import { Link } from 'react-router-dom'

const marketKeys = ['elObeid', 'bara', 'ummRawaba', 'enNahud', 'other'] as const
const waveHeights = [18, 32, 46, 24, 54, 38, 22, 48, 34, 60, 28, 42, 20, 50, 36, 26, 44, 30, 52, 22, 38, 18]

const gumTypeOptions = [
  { value: 'hashab', labelKey: 'common.gumTypes.hashab' },
  { value: 'talha', labelKey: 'common.gumTypes.talha' },
  { value: 'both', labelKey: 'common.gumTypes.bothNotSure' },
]

const topicOptions = [
  { value: 'priceReport', labelKey: 'voiceTab.topicOpts.priceReport' },
  { value: 'qualityAdvice', labelKey: 'voiceTab.topicOpts.qualityAdvice' },
  { value: 'storageHarvest', labelKey: 'voiceTab.topicOpts.storageHarvest' },
  { value: 'other', labelKey: 'voiceTab.topicOpts.other' },
]

function VoiceTab() {
  const { t } = useTranslation()
  const [recording, setRecording] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [audioFileName, setAudioFileName] = useState('')
  const [gumType, setGumType] = useState('hashab')
  const [topic, setTopic] = useState('priceReport')
  const [market, setMarket] = useState('elObeid')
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
      {/* Main form */}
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
            <span>{t('voiceTab.step1')}</span>
          </h2>

          <div className="mt-4 flex items-center justify-center gap-3.5 sm:mt-6 sm:gap-4">
            <button
              type="button"
              onClick={toggleRecording}
              aria-label={t('voiceTab.toggleAria')}
              className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-white shadow-md transition-transform active:scale-95 sm:h-14 sm:w-14 ${recording ? 'animate-pulse bg-[#b8322b]' : 'bg-[#c94136]'
                }`}
            >
              <HiOutlineMicrophone className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
            <div>
              <p className="text-sm font-bold text-[#14221b] sm:text-base">
                {recording ? t('voiceTab.recording') : t('voiceTab.tapToRecord')}
              </p>
              <p className="text-xs text-[#666d68]">
                {recording
                  ? t('voiceTab.tapToStop', { time: formattedTime })
                  : formattedTime}
              </p>
            </div>
          </div>

          {/* Waveform preview */}
          <div className="mt-4 flex h-12 items-center justify-center gap-1 rounded-2xl bg-[#eef4f1] px-4 sm:mt-6 sm:h-16 sm:gap-1.5 sm:px-6">
            {waveHeights.map((h, i) => (
              <span
                key={i}
                className={`w-1 rounded-full transition-all duration-300 ${recording ? 'bg-[#c94136]' : 'bg-[#6d9486]'
                  }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          <p className="mt-4 text-xs font-medium text-[#5e6560] sm:mt-5">
            {t('voiceTab.orUpload')}
          </p>

          <label className="mt-2 flex cursor-pointer flex-row items-center gap-3 rounded-2xl border-2 border-dashed border-[#dfdacf] bg-[#FAF8F1]/60 px-4 py-3 text-start transition-colors hover:border-forest sm:flex-col sm:justify-center sm:px-6 sm:py-5 sm:text-center">
            <IoCloudUploadOutline className="h-5 w-5 shrink-0 text-[#4c5d54]" />
            <div>
              <span className="block text-sm font-semibold text-[#14221b]">
                {audioFileName || t('voiceTab.uploadTitle')}
              </span>
              <span className="mt-0.5 block text-xs text-[#666d68]">
                {t('voiceTab.uploadHint')}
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
          <div
            dir="ltr"
            className="mt-3 flex items-center gap-3 rounded-xl border border-[#e5e2d9] bg-[#f7f5ee] px-3.5 py-2 sm:mt-4 sm:px-4 sm:py-2.5"
          >
            <button
              type="button"
              onClick={() => setPlaying((prev) => !prev)}
              aria-label={t('voiceTab.playAria')}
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
              {t('voiceTab.step2')}
              <span className="hidden lg:inline">
                {t('voiceTab.step2HintInline')}
              </span>
            </span>
          </h2>
          <p className="mt-1 ps-8 text-xs text-[#5e6560] lg:hidden">
            {t('voiceTab.step2Hint')}
          </p>

          <div className="mt-5 space-y-5">
            <div>
              <p className="mb-2 text-xs font-semibold text-[#14221b]">
                {t('voiceTab.gumType')}
              </p>
              <div className="flex flex-wrap gap-2">
                {gumTypeOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setGumType(opt.value)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors sm:px-3.5 sm:py-1.5 ${gumType === opt.value
                      ? 'border-forest bg-forest text-white'
                      : 'border-[#dfdacf] bg-white text-[#37423c] hover:border-forest'
                      }`}
                  >
                    {t(opt.labelKey)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-[#14221b]">
                {t('voiceTab.topic')}
              </p>
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {topicOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setTopic(opt.value)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-center text-xs font-medium whitespace-nowrap transition-colors sm:px-3.5 sm:py-1.5 ${topic === opt.value
                      ? 'border-forest bg-forest text-white'
                      : 'border-[#dfdacf] bg-white text-[#37423c] hover:border-forest'
                      }`}
                  >
                    {t(opt.labelKey)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                  {t('voiceTab.market')}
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
                  {t('voiceTab.dateRecorded')}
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
            <span>{t('voiceTab.step3')}</span>
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                {t('voiceTab.nameLabel')}{' '}
                <span className="font-normal text-[#666d68]">
                  {t('common.optional')}
                </span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('voiceTab.namePlaceholder')}
                className="w-full rounded-xl border border-[#dfdacf] px-3.5 py-2.5 text-sm text-[#14221b] placeholder:text-[#8c928e] focus:outline-none focus:ring-2 focus:ring-forest/30"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
                {t('voiceTab.phoneLabel')}{' '}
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
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold text-[#14221b]">
              {t('voiceTab.notesLabel')}{' '}
              <span className="font-normal text-[#666d68]">
                {t('common.optional')}
              </span>
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t('voiceTab.notesPlaceholder')}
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
            <span>{t('voiceTab.canContact')}</span>
          </label>

          {submitted ? (
            <p className="mt-6 rounded-2xl bg-[#dff3e7] px-5 py-3.5 text-sm font-medium text-[#187948]">
              {t('voiceTab.success')}
            </p>
          ) : (
            <button
              type="submit"
              className="mt-6 w-full cursor-pointer rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark sm:w-auto"
            >
              {t('voiceTab.submit')}
            </button>
          )}
        </div>
      </form>

      {/* Sidebar tips */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="rounded-3xl border border-[#e5e2d9] bg-white p-6">
          <h3 className="text-[16px] font-bold text-[#14221b]">
            {t('voiceTab.tipsTitle')}
          </h3>
          <ol className="mt-4 space-y-3 text-xs leading-relaxed text-[#5e6560]">
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0eee6] font-semibold text-[#14221b]">
                1
              </span>
              <span>{t('voiceTab.tip1')}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0eee6] font-semibold text-[#14221b]">
                2
              </span>
              <span>{t('voiceTab.tip2')}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0eee6] font-semibold text-[#14221b]">
                3
              </span>
              <span>{t('voiceTab.tip3')}</span>
            </li>
          </ol>
        </div>

        <div className="hidden rounded-3xl border border-[#e5e2d9] bg-white p-6 lg:block">
          <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#14221b]">
            <HiOutlineMicrophone className="h-4 w-4 text-[#4c5d54]" />
            <span>{t('voiceTab.howHelpsTitle')}</span>
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e6560]">
            {t('voiceTab.howHelpsBody')}
          </p>
        </div>

        <div className="hidden rounded-3xl border border-[#e5e2d9] bg-white p-6 lg:block">
          <h3 className="text-[15px] font-bold text-[#14221b]">
            {t('voiceTab.onlyPriceTitle')}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e6560]">
            {t('voiceTab.onlyPriceBody')}
          </p>
          <Link
            to="/#ask"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#dfdacf] bg-white px-4 py-2 text-xs font-semibold text-[#14221b] transition-colors hover:bg-[#f4f1e8]"
          >
            <IoChatbubbleEllipses className="h-3.5 w-3.5" />
            <span>{t('voiceTab.shareInChat')}</span>
          </Link>
        </div>

        <div className="rounded-3xl border border-[#ecd9ad] bg-[#faebd0]/70 p-6">
          <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#14221b]">
            <HiOutlineLockClosed className="h-4 w-4 text-[#9b6412]" />
            <span>{t('voiceTab.privacyTitle')}</span>
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5e523a]">
            {t('voiceTab.privacyBody')}
          </p>
        </div>
      </aside>
    </div>
  )
}

export default VoiceTab
