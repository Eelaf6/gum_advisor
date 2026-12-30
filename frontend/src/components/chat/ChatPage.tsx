import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  LuArrowLeft,
  LuBadgeCheck,
  LuChartColumn,
  LuRotateCcw,
  LuSendHorizontal,
  LuSquarePen,
  LuTag,
} from 'react-icons/lu'
import { Link } from 'react-router-dom'
import {
  type ChatConnectionStatus,
  ChatStatusLine,
  ErrorCard,
  OfflineBanner,
  PendingLabel,
  TypingBubble,
} from './ChatStatusUI'

interface ChatMessage {
  id: number
  sender: 'user' | 'bot'
  text: string
  pending?: boolean
}

const promptItems = [
  { icon: LuTag, key: 'chatWidget.prompts.price' },
  { icon: LuSquarePen, key: 'chatWidget.prompts.share' },
  { icon: LuBadgeCheck, key: 'chatWidget.prompts.quality' },
  { icon: LuChartColumn, key: 'chatWidget.prompts.fair' },
]

function ChatPage() {
  const { t, i18n } = useTranslation()
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isOnline, setIsOnline] = useState(() => navigator.onLine)
  const [isTyping, setIsTyping] = useState(false)
  const [failedText, setFailedText] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  const nextIdRef = useRef(1)
  const replyTimerRef = useRef<number | null>(null)

  const isRtl = i18n.resolvedLanguage === 'ar'

  const getDemoReply = useCallback(
    (question: string) => {
      const lower = question.toLowerCase()

      if (
        lower.includes('هشاب') ||
        lower.includes('سعر') ||
        lower.includes('hashab') ||
        lower.includes('price')
      ) {
        if (
          lower.includes('أشارك') ||
          lower.includes('مشاركة') ||
          lower.includes('بيع') ||
          lower.includes('share') ||
          lower.includes('sale')
        ) {
          return t('chatWidget.replies.share')
        }
        return t('chatWidget.replies.price')
      }
      if (
        lower.includes('أشارك') ||
        lower.includes('مشاركة') ||
        lower.includes('بيع') ||
        lower.includes('share') ||
        lower.includes('sale')
      ) {
        return t('chatWidget.replies.share')
      }
      if (lower.includes('جودة') || lower.includes('quality')) {
        return t('chatWidget.replies.quality')
      }
      return t('chatWidget.replies.fallback')
    },
    [t],
  )

  const requestReply = useCallback(
    (question: string) => {
      if (replyTimerRef.current) {
        window.clearTimeout(replyTimerRef.current)
      }
      setFailedText(null)
      setIsTyping(true)

      replyTimerRef.current = window.setTimeout(() => {
        try {
          const replyText = getDemoReply(question)
          const botId = nextIdRef.current++
          setMessages((prev) => [
            ...prev,
            { id: botId, sender: 'bot', text: replyText },
          ])
        } catch {
          setFailedText(question)
        } finally {
          setIsTyping(false)
          replyTimerRef.current = null
        }
      }, 900)
    },
    [getDemoReply],
  )

  // Listen to browser online / offline events and send queued messages when back online
  useEffect(() => {
    function handleOnline() {
      setIsOnline(true)
      setMessages((prev) => {
        const pendingMessages = prev.filter((m) => m.pending)
        if (pendingMessages.length > 0) {
          const lastPending = pendingMessages[pendingMessages.length - 1]
          requestReply(lastPending.text)
        }
        return prev.map((m) => (m.pending ? { ...m, pending: false } : m))
      })
    }

    function handleOffline() {
      setIsOnline(false)
      setIsTyping(false)
      if (replyTimerRef.current) {
        window.clearTimeout(replyTimerRef.current)
        replyTimerRef.current = null
      }
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      if (replyTimerRef.current) {
        window.clearTimeout(replyTimerRef.current)
      }
    }
  }, [requestReply])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping, failedText])

  const headerStatus: ChatConnectionStatus = !isOnline
    ? 'offline'
    : failedText
      ? 'error'
      : isTyping
        ? 'typing'
        : 'online'

  function sendMessage(text: string) {
    const trimmed = text.trim()
    if (!trimmed) return

    const userId = nextIdRef.current++
    setInput('')

    if (!isOnline) {
      setMessages((prev) => [
        ...prev,
        { id: userId, sender: 'user', text: trimmed, pending: true },
      ])
      return
    }

    setMessages((prev) => [
      ...prev,
      { id: userId, sender: 'user', text: trimmed },
    ])
    requestReply(trimmed)
  }

  function handleRetry() {
    if (!failedText || !isOnline) return
    requestReply(failedText)
  }

  function handleReset() {
    if (replyTimerRef.current) {
      window.clearTimeout(replyTimerRef.current)
      replyTimerRef.current = null
    }
    setMessages([])
    setIsTyping(false)
    setFailedText(null)
    setInput('')
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <div className="flex h-dvh flex-col bg-[#FAF8F1] text-[#14221b]">
      {/* Top header */}
      <header className="shrink-0 border-b border-[#e5e2d9] bg-white">
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-24">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              aria-label={t('chatWidget.backHome')}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dfdacf] text-[#14221b] transition-colors hover:bg-[#f4f1e8]"
            >
              <LuArrowLeft
                className={`h-4 w-4 ${isRtl ? '-scale-x-100' : ''}`}
              />
            </Link>

            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-gold/80 bg-[#FAF8F1] p-1">
                <img
                  src="/favicon.png"
                  alt={t('chatWidget.logoAlt')}
                  className="h-full w-full object-contain"
                />
              </span>
              <div className="leading-tight">
                <p className="text-[14px] font-bold text-[#14221b] sm:text-[15px]">
                  {t('chatWidget.headerTitle')}
                </p>
                <ChatStatusLine status={headerStatus} />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#dfdacf] bg-white px-3 text-xs font-medium text-[#5e6560] transition-colors hover:bg-[#f4f1e8] hover:text-[#14221b]"
              >
                <LuRotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {t('chatWidget.newChat')}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => i18n.changeLanguage(isRtl ? 'en' : 'ar')}
              title={t('common.switchLanguage')}
              className="flex h-9 cursor-pointer items-center justify-center rounded-full border border-[#dfdacf] bg-[#FAF8F1] px-3.5 text-xs font-semibold text-forest transition-colors hover:bg-[#efece2]"
            >
              {isRtl ? t('common.en') : t('common.ar')}
            </button>
          </div>
        </div>
      </header>

      {/* Scrollable conversation area */}
      <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 sm:py-10">
        <div className="mx-auto flex h-full w-full max-w-3xl flex-col">
          {!isOnline && <OfflineBanner />}

          {messages.length === 0 ? (
            <div className="my-auto flex flex-col items-center py-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#f7ebd2] bg-white p-3 shadow-xs">
                <img
                  src="/favicon.png"
                  alt={t('chatWidget.assistantAlt')}
                  className="h-full w-full object-contain"
                />
              </div>

              <h1 className="mt-5 text-center text-[22px] font-bold tracking-tight text-forest sm:text-[28px]">
                {t('chatWidget.welcomeTitle')}
              </h1>
              <p className="mt-2 max-w-[420px] text-center text-[13.5px] leading-relaxed text-[#5e6560] sm:text-[15px]">
                {t('chatWidget.welcomeSubtitle')}
              </p>

              <div className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
                {promptItems.map((prompt) => {
                  const Icon = prompt.icon
                  const label = t(prompt.key)
                  return (
                    <button
                      key={prompt.key}
                      type="button"
                      onClick={() => sendMessage(label)}
                      className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#e5e2d9] bg-white px-4 py-3.5 text-start text-[13.5px] font-medium text-[#14221b] shadow-2xs transition-colors hover:border-gold/70 hover:bg-[#fffdf8]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f7ebd2] text-[#9a6324]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="flex-1 leading-snug">{label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-4 pb-4">
              {messages.map((msg) =>
                msg.sender === 'user' ? (
                  <div key={msg.id} className="flex flex-col items-end">
                    <div
                      dir="auto"
                      className={`max-w-[85%] rounded-2xl rounded-ee-sm px-4 py-2.5 text-[14px] leading-relaxed text-white sm:max-w-[75%] ${
                        msg.pending ? 'bg-[#6d8078]' : 'bg-forest'
                      }`}
                    >
                      {msg.text}
                    </div>
                    {msg.pending && <PendingLabel />}
                  </div>
                ) : (
                  <div key={msg.id} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/80 bg-white p-1">
                      <img
                        src="/favicon.png"
                        alt=""
                        className="h-full w-full object-contain"
                      />
                    </span>
                    <div
                      dir="auto"
                      className="max-w-[85%] rounded-2xl rounded-es-sm border border-[#e5e2d9] bg-white px-4 py-2.5 text-[14px] leading-relaxed text-[#14221b] shadow-2xs sm:max-w-[75%]"
                    >
                      {msg.text}
                    </div>
                  </div>
                ),
              )}

              {isTyping && <TypingBubble />}
              {failedText && !isTyping && <ErrorCard onRetry={handleRetry} />}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </main>

      {/* Bottom message composer */}
      <footer className="shrink-0 border-t border-[#e5e2d9] bg-white px-4 py-3 sm:py-4">
        <form onSubmit={handleSubmit} className="mx-auto w-full max-w-3xl">
          <div className="flex items-center gap-2 rounded-2xl border border-[#dfdacf] bg-[#FAF8F1] px-2.5 py-2 focus-within:border-forest/50">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('chatWidget.placeholder')}
              className="flex-1 bg-transparent px-2 text-[14px] text-[#14221b] placeholder:text-[#7c827d] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label={t('chatWidget.sendMessage')}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-gold text-forest-dark transition-colors hover:bg-gold-hover disabled:cursor-not-allowed disabled:bg-[#9aa9a2] disabled:text-white"
            >
              <LuSendHorizontal
                className={`h-4 w-4 ${isRtl ? '-scale-x-100' : ''}`}
              />
            </button>
          </div>
          <p className="mt-2 text-center text-[11px] text-[#8a908c]">
            {t('chatWidget.demoNote')}
          </p>
        </form>
      </footer>
    </div>
  )
}

export default ChatPage
