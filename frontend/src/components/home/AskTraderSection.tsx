import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  FiArrowLeft,
  FiArrowUp,
  FiEdit,
  FiRefreshCw,
  FiXCircle,
} from 'react-icons/fi'
import { HiCheckCircle, HiOutlineTag } from 'react-icons/hi2'
import { LuAward } from 'react-icons/lu'

interface ChatMessage {
  id: number
  sender: 'bot' | 'user'
  text: string
}

const featureKeys = [
  'askTrader.features.approved',
  'askTrader.features.dated',
  'askTrader.features.honest',
]

const valueStats = [
  {
    target: 20,
    suffixKey: '',
    descKey: 'askTrader.stats.items.surveyed',
  },
  {
    target: 10,
    suffixKey: 'askTrader.stats.suffixOf15',
    descKey: 'askTrader.stats.items.firstOffer',
  },
  {
    target: 14,
    suffixKey: 'askTrader.stats.suffixOf15',
    descKey: 'askTrader.stats.items.qualityPrice',
  },
  {
    target: 7,
    suffixKey: 'askTrader.stats.suffixDays',
    descKey: 'askTrader.stats.items.oldestPrice',
  },
]

function AskTraderSection() {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.resolvedLanguage === 'ar'
  const [inputValue, setInputValue] = useState('')
  const [extraMessages, setExtraMessages] = useState<ChatMessage[]>([])

  function handleSend(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = inputValue.trim()
    if (!trimmed) return

    const userMsg: ChatMessage = {
      id: Date.now(),
      sender: 'user',
      text: trimmed,
    }
    const botMsg: ChatMessage = {
      id: Date.now() + 1,
      sender: 'bot',
      text: t('askTrader.demo.demoReply'),
    }

    setExtraMessages((prev) => [...prev, userMsg, botMsg])
    setInputValue('')
  }

  function handleReset() {
    setExtraMessages([])
    setInputValue('')
  }

  return (
    <section
      id="ask"
      className="w-full bg-[#FAF8F1] py-16 text-[#14221b] sm:py-20 lg:py-[112px]"
    >
      {/* Chat preview (desktop/tablet only) */}
      <div className="mx-auto hidden w-full max-w-[1440px] flex-col items-center justify-between gap-12 px-4 sm:px-8 md:flex lg:flex-row lg:gap-16 lg:px-24">
        <div className="w-full max-w-[520px]">
          <h2 className="text-[34px] font-bold leading-[1.15] tracking-tight text-[#14221b] sm:text-[42px]">
            {t('askTrader.heading')}
          </h2>
          <p className="mt-4 text-[17px] text-[#5e6560]">
            {t('askTrader.subtitle')}
          </p>

          <ul className="mt-8 space-y-4">
            {featureKeys.map((key) => (
              <li key={key} className="flex items-center gap-3 text-[16px]">
                <HiCheckCircle className="h-5 w-5 shrink-0 text-[#187948]" />
                <span className="text-[#1f2c25]">{t(key)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full max-w-[460px] overflow-hidden rounded-3xl border border-[#e5e2d9] bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-[#ebe8df] px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d6a944] bg-white p-1.5">
                <img
                  src="/favicon.png"
                  alt={t('askTrader.demo.logoAlt')}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-[#14221b]">
                  {t('askTrader.demo.title')}
                </h3>
                <p className="flex items-center gap-1.5 text-xs text-[#666d68]">
                  <span className="h-2 w-2 rounded-full bg-[#1fb562]" />
                  {t('askTrader.demo.status')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[#4c554f]">
              <button
                type="button"
                onClick={handleReset}
                aria-label={t('askTrader.demo.resetAria')}
                className="cursor-pointer rounded-full p-1.5 transition-colors hover:bg-[#f4f1e8]"
              >
                <FiRefreshCw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label={t('askTrader.demo.clearAria')}
                className="cursor-pointer rounded-full p-1.5 transition-colors hover:bg-[#f4f1e8]"
              >
                <FiXCircle className="h-[18px] w-[18px]" />
              </button>
            </div>
          </div>

          <div className="space-y-4 bg-[#f7f5ee] px-5 py-5">
            <div className="flex justify-center">
              <span className="rounded-full border border-[#e6e3da] bg-white px-3.5 py-1 text-xs text-[#666d68]">
                {t('askTrader.demo.badge')}
              </span>
            </div>

            {/* Bot greeting */}
            <div className="flex items-end justify-end gap-2">
              <p className="rounded-2xl rounded-tr-sm border border-[#e6e3da] bg-white px-4 py-2.5 text-sm text-[#1a2821]">
                {t('askTrader.demo.greeting')}
              </p>
              <SmallBotAvatar />
            </div>

            {/* User question */}
            <div className="flex justify-start">
              <p className="rounded-2xl rounded-tl-sm bg-forest px-4 py-2.5 text-sm text-white">
                {t('askTrader.demo.userQuestion')}
              </p>
            </div>

            {/* Bot price card reply */}
            <div className="flex items-end justify-end gap-2">
              <div className="w-full max-w-[300px] rounded-2xl rounded-tr-sm border border-[#e6e3da] bg-white p-4">
                <p className="text-sm text-[#2d3832]">
                  {t('askTrader.demo.avgLabel')}
                </p>

                <div
                  dir="ltr"
                  className="mt-3 flex items-baseline justify-end gap-2"
                >
                  <span className="text-[28px] font-bold tracking-tight text-[#111915]">
                    185,000
                  </span>
                  <span className="text-xs font-medium text-[#666d68]">
                    {t('askTrader.demo.unit')}
                  </span>
                </div>

                <div className="mt-2 flex justify-start">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f6ec] px-3 py-1 text-xs font-medium text-[#177e48]">
                    <FiArrowUp className="h-3 w-3" />
                    {t('askTrader.demo.change')}
                  </span>
                </div>

                <p className="mt-3 text-[11px] text-[#7a817c]">
                  {t('askTrader.demo.meta')}
                </p>
              </div>
              <SmallBotAvatar />
            </div>

            {/* Extra user/bot messages when someone tests the input */}
            {extraMessages.map((msg) =>
              msg.sender === 'user' ? (
                <div key={msg.id} className="flex justify-start">
                  <p
                    dir="auto"
                    className="rounded-2xl rounded-tl-sm bg-forest px-4 py-2.5 text-sm text-white"
                  >
                    {msg.text}
                  </p>
                </div>
              ) : (
                <div key={msg.id} className="flex items-end justify-end gap-2">
                  <p
                    dir="auto"
                    className="rounded-2xl rounded-tr-sm border border-[#e6e3da] bg-white px-4 py-2.5 text-sm text-[#1a2821]"
                  >
                    {msg.text}
                  </p>
                  <SmallBotAvatar />
                </div>
              ),
            )}
          </div>

          {/* Input bar and quick-fill topic buttons */}
          <div className="border-t border-[#ebe8df] bg-white px-4 pb-4 pt-3.5">
            <form onSubmit={handleSend} className="flex items-center gap-2.5">
              <button
                type="submit"
                aria-label={t('askTrader.demo.sendAria')}
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-forest text-white transition-colors hover:bg-forest-dark"
              >
                <FiArrowLeft
                  className={`h-4 w-4 ${isRtl ? '-scale-x-100' : ''}`}
                />
              </button>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t('askTrader.demo.placeholder')}
                className="w-full rounded-full bg-[#f0eee6] px-5 py-3 text-sm text-[#14221b] placeholder:text-[#7c827d] focus:outline-none focus:ring-2 focus:ring-forest/30"
              />
            </form>

            <div className="mt-4 flex items-center justify-center gap-8 sm:gap-12">
              <button
                type="button"
                onClick={() => setInputValue(t('askTrader.demo.quickPrompts.price'))}
                className="flex cursor-pointer flex-col items-center gap-1.5 text-xs text-[#5e6560] hover:text-forest"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5ebd2] text-[#2a332e]">
                  <HiOutlineTag className="h-4 w-4" />
                </span>
                <span>{t('askTrader.demo.topics.price')}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setInputValue(t('askTrader.demo.quickPrompts.report'))
                }
                className="flex cursor-pointer flex-col items-center gap-1.5 text-xs text-[#5e6560] hover:text-forest"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5ebd2] text-[#2a332e]">
                  <FiEdit className="h-4 w-4" />
                </span>
                <span>{t('askTrader.demo.topics.report')}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setInputValue(t('askTrader.demo.quickPrompts.quality'))
                }
                className="flex cursor-pointer flex-col items-center gap-1.5 text-xs text-[#5e6560] hover:text-forest"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5ebd2] text-[#2a332e]">
                  <LuAward className="h-4 w-4" />
                </span>
                <span>{t('askTrader.demo.topics.quality')}</span>
              </button>
            </div>

            <p className="mt-3 text-center text-[11px] text-[#7a817c]">
              {t('askTrader.demo.disclaimer')}
            </p>
          </div>
        </div>
      </div>

      {/* Survey stats */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 md:mt-20 lg:mt-28 lg:px-24">
        <h2 className="text-center text-[26px] font-bold tracking-tight text-[#14221b] sm:text-[42px]">
          <span className="rounded bg-[#f4dcae] px-2 py-0.5">
            {t('askTrader.stats.highlight1')}
          </span>{' '}
          {t('askTrader.stats.middle')}{' '}
          <span className="rounded bg-[#cdecd9] px-2 py-0.5">
            {t('askTrader.stats.highlight2')}
          </span>
          .
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:mt-12 sm:gap-5 lg:grid-cols-4">
          {valueStats.map((stat) => (
            <div
              key={stat.descKey}
              className="rounded-2xl bg-[#eef1ef] p-4 sm:p-7"
            >
              <p className="text-[28px] font-semibold tracking-tight text-[#286357] sm:text-[42px] lg:text-[46px]">
                <AnimatedCount
                  target={stat.target}
                  suffix={stat.suffixKey ? t(stat.suffixKey) : ''}
                />
              </p>
              <hr className="my-3 border-[#d8deda] sm:my-5" />
              <p className="text-[13px] font-semibold leading-snug text-[#222825] sm:text-[17px] lg:text-[18px]">
                {t(stat.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AnimatedCount({
  target,
  suffix,
}: {
  target: number
  suffix: string
}) {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const spanRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = spanRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!hasStarted) return

    const duration = 1000
    const startTime = performance.now()
    let frameId = 0

    function update(now: number) {
      const progress = Math.min((now - startTime) / duration, 1)
      setCount(Math.round(progress * target))

      if (progress < 1) {
        frameId = requestAnimationFrame(update)
      }
    }

    frameId = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frameId)
  }, [hasStarted, target])

  return (
    <span ref={spanRef}>
      {count}
      {suffix}
    </span>
  )
}

function SmallBotAvatar() {
  return (
    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#d6a944] bg-white p-0.5">
      <img
        src="/favicon.png"
        alt=""
        className="h-full w-full object-contain"
      />
    </div>
  )
}

export default AskTraderSection
