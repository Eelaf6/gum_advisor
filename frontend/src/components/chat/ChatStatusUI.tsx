import { useTranslation } from 'react-i18next'
import {
  LuClock,
  LuRotateCcw,
  LuTriangleAlert,
  LuWifiOff,
} from 'react-icons/lu'

export type ChatConnectionStatus = 'online' | 'typing' | 'error' | 'offline'

export function ChatStatusLine({ status }: { status: ChatConnectionStatus }) {
  const { t } = useTranslation()

  const config: Record<
    ChatConnectionStatus,
    { dotClass: string; label: string }
  > = {
    online: { dotClass: 'bg-emerald-500', label: t('chatWidget.status') },
    typing: { dotClass: 'bg-emerald-500', label: t('chatWidget.statusTyping') },
    error: { dotClass: 'bg-amber-600', label: t('chatWidget.statusError') },
    offline: { dotClass: 'bg-[#9aa19c]', label: t('chatWidget.statusOffline') },
  }

  const current = config[status]

  return (
    <p className="flex items-center gap-1.5 text-[11px] text-[#5e6560]">
      <span className={`h-1.5 w-1.5 rounded-full ${current.dotClass}`} />
      <span>{current.label}</span>
    </p>
  )
}

export function TypingBubble() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/80 bg-white p-1">
        <img
          src="/favicon.png"
          alt=""
          className="h-full w-full object-contain"
        />
      </span>
      <div
        aria-label="Typing"
        className="flex items-center gap-1.5 rounded-2xl border border-[#e5e2d9] bg-white px-4 py-3 shadow-2xs"
      >
        <span className="h-2 w-2 animate-bounce rounded-full bg-[#9aa19c] [animation-delay:0ms]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-[#9aa19c] [animation-delay:150ms]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-[#9aa19c] [animation-delay:300ms]" />
      </div>
    </div>
  )
}

export function ErrorCard({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation()

  return (
    <div
      role="alert"
      className="rounded-2xl bg-[#fae6e4] px-4 py-4 text-center sm:px-5"
    >
      <p className="flex items-center justify-center gap-2 text-[13.5px] font-medium text-[#b42318]">
        <LuTriangleAlert className="h-4 w-4 shrink-0" />
        <span>{t('chatWidget.errorMessage')}</span>
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e5d5d3] bg-white px-4 py-1.5 text-xs font-semibold text-[#14221b] shadow-2xs transition-colors hover:bg-[#fff8f7]"
      >
        <LuRotateCcw className="h-3.5 w-3.5" />
        <span>{t('chatWidget.retry')}</span>
      </button>
    </div>
  )
}

export function OfflineBanner() {
  const { t } = useTranslation()

  return (
    <div className="mb-4 flex items-start gap-2.5 rounded-2xl bg-[#eeece6] px-4 py-3 text-[13px] leading-relaxed text-[#37423c]">
      <LuWifiOff className="mt-0.5 h-4 w-4 shrink-0 text-[#5e6560]" />
      <p>{t('chatWidget.offlineBanner')}</p>
    </div>
  )
}

export function PendingLabel() {
  const { t } = useTranslation()

  return (
    <p className="mt-1 flex items-center gap-1 text-[11px] text-[#666d68]">
      <LuClock className="h-3 w-3 shrink-0" />
      <span>{t('chatWidget.pending')}</span>
    </p>
  )
}

function renderLineWithBoldPrices(line: string) {
  const parts = line.split(/(\d{1,3}(?:,\d{3})+(?:\s*(?:جنيه|SDG))?|\d{4}-\d{2}-\d{2})/g)
  return parts.map((part, index) => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(part)) {
      return (
        <span key={index} dir="ltr" className="inline-block font-medium">
          {part}
        </span>
      )
    }
    if (/^\d{1,3}(?:,\d{3})+/.test(part)) {
      return (
        <strong key={index} dir="ltr" className="inline-block font-bold text-forest">
          {part}
        </strong>
      )
    }
    return <span key={index}>{part}</span>
  })
}

export function BotMessageContent({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/).filter(Boolean)

  return (
    <div className="space-y-3 text-start">
      {blocks.map((block, blockIndex) => {
        const lines = block
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean)

        const priceMatch = lines[0]?.match(/^(.+?):\s*([\d,]+)\s*(.+)$/)
        const dateLine = lines.find((l) => l.startsWith('التاريخ:'))
        const sourceLine = lines.find((l) => l.startsWith('المصدر:'))
        const warningLine = lines.find((l) => l.includes('هذا السعر قديم'))

        if (priceMatch) {
          const [, title, amount, unit] = priceMatch
          const dateValue = dateLine?.replace('التاريخ:', '').trim()
          const sourceValue = sourceLine?.replace('المصدر:', '').trim()

          return (
            <div key={blockIndex} className="space-y-2.5">
              <p className="text-[12.5px] font-medium text-[#5e6560]">{title}</p>

              <p className="flex items-baseline gap-1.5">
                <span
                  dir="ltr"
                  className="text-[22px] font-bold tracking-tight text-forest"
                >
                  {amount}
                </span>
                <span className="text-[13px] font-semibold text-[#4f5852]">
                  {unit}
                </span>
              </p>

              {(dateValue || sourceValue) && (
                <div className="space-y-1 border-t border-[#ece9e0] pt-2 text-[12px] text-[#4f5852]">
                  {dateValue && (
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#7a817c]">التاريخ</span>
                      <span dir="ltr" className="font-medium text-[#14221b]">
                        {dateValue}
                      </span>
                    </div>
                  )}
                  {sourceValue && (
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#7a817c]">المصدر</span>
                      <span className="font-medium text-[#14221b]">
                        {sourceValue}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {warningLine && (
                <div className="flex items-start gap-2 rounded-xl border border-[#eed7a1] bg-[#fbf1da] px-3 py-2 text-[11.5px] leading-relaxed text-[#7c5312]">
                  <LuTriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{warningLine}</span>
                </div>
              )}
            </div>
          )
        }

        return (
          <div key={blockIndex} className="space-y-1.5 leading-relaxed">
            {lines.map((line, i) => (
              <p key={i}>{renderLineWithBoldPrices(line)}</p>
            ))}
          </div>
        )
      })}
    </div>
  )
}
