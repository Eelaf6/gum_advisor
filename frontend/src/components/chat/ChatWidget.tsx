import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  LuBadgeCheck,
  LuChartColumn,
  LuMaximize2,
  LuMinimize2,
  LuRotateCcw,
  LuSendHorizontal,
  LuSquarePen,
  LuTag,
  LuX,
} from 'react-icons/lu'
import { useLocation } from 'react-router-dom'
import { useChat } from './ChatContext'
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

function ChatWidget() {
  const { t, i18n } = useTranslation()
  const { isOpen, openChat, closeChat } = useChat()
  const { pathname } = useLocation()
  const [isExpanded, setIsExpanded] = useState(false)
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

  if (pathname === '/chat') {
    return null
  }

  return (
    <>
      {/* Floating trigger button shown on all pages */}
      {!isOpen && (
        <button
          type="button"
          onClick={openChat}
          aria-label={t('chatWidget.triggerLabel')}
          className="fixed bottom-5 end-4 z-40 flex cursor-pointer items-center gap-2.5 sm:bottom-6 sm:end-8 lg:end-12"
        >
          <span className="rounded-full border border-[#e5e2d9] bg-white px-3 py-1.5 text-[11px] font-medium text-[#14221b] shadow-md sm:px-3.5 sm:text-xs">
            {t('chatWidget.triggerLabel')}
          </span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold bg-white p-1.5 shadow-lg transition-transform hover:scale-105">
            <img
              src="/favicon.png"
              alt={t('chatWidget.triggerAlt')}
              className="h-full w-full object-contain"
            />
          </span>
        </button>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div
          onClick={closeChat}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/55 backdrop-blur-[2px]"
        />
      )}

      {/* Slide-over chat panel */}
      {isOpen && (
        <aside
          role="dialog"
          aria-label={t('chatWidget.assistantAlt')}
          className={`fixed inset-y-0 end-0 z-50 flex w-full flex-col bg-[#FAF8F1] text-[#14221b] shadow-2xl transition-all duration-200 sm:m-3 sm:rounded-3xl sm:border sm:border-[#e5e2d9] ${
            isExpanded ? 'sm:w-[540px]' : 'sm:w-[400px]'
          }`}
        >
          {/* Header */}
          <header className="flex shrink-0 items-center justify-between gap-2 border-b border-[#e5e2d9] bg-white px-4 py-3 sm:rounded-t-3xl">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-gold/80 bg-[#FAF8F1] p-1">
                <img
                  src="/favicon.png"
                  alt={t('chatWidget.logoAlt')}
                  className="h-full w-full object-contain"
                />
              </span>
              <div className="leading-tight">
                <p className="text-[14px] font-bold text-[#14221b]">
                  {t('chatWidget.headerTitle')}
                </p>
                <ChatStatusLine status={headerStatus} />
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Language switch */}
              <button
                type="button"
                onClick={() => i18n.changeLanguage(isRtl ? 'en' : 'ar')}
                title={t('common.switchLanguage')}
                className="flex h-8 cursor-pointer items-center justify-center rounded-full border border-[#dfdacf] bg-[#FAF8F1] px-2.5 text-[11px] font-semibold text-forest transition-colors hover:bg-[#efece2]"
              >
                {isRtl ? t('common.en') : t('common.ar')}
              </button>

              {/* Reset conversation */}
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label={t('chatWidget.clearChat')}
                  title={t('chatWidget.clearChat')}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#dfdacf] text-[#5e6560] transition-colors hover:bg-[#f4f1e8] hover:text-[#14221b]"
                >
                  <LuRotateCcw className="h-3.5 w-3.5" />
                </button>
              )}

              {/* Expand / collapse (desktop only) */}
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                aria-label={
                  isExpanded
                    ? t('chatWidget.collapseChat')
                    : t('chatWidget.expandChat')
                }
                title={
                  isExpanded
                    ? t('chatWidget.collapseChat')
                    : t('chatWidget.expandChat')
                }
                className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#dfdacf] text-[#5e6560] transition-colors hover:bg-[#f4f1e8] hover:text-[#14221b] sm:flex"
              >
                {isExpanded ? (
                  <LuMinimize2 className="h-3.5 w-3.5" />
                ) : (
                  <LuMaximize2 className="h-3.5 w-3.5" />
                )}
              </button>

              {/* Close */}
              <button
                type="button"
                onClick={closeChat}
                aria-label={t('chatWidget.closeChat')}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#dfdacf] text-[#5e6560] transition-colors hover:bg-[#f4f1e8] hover:text-[#14221b]"
              >
                <LuX className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* Messages / Welcome state */}
          <div className="flex-1 overflow-y-auto px-4 py-5">
            {!isOnline && <OfflineBanner />}

            {messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#f7ebd2] bg-white p-2.5 shadow-xs">
                  <img
                    src="/favicon.png"
                    alt={t('chatWidget.assistantAlt')}
                    className="h-full w-full object-contain"
                  />
                </div>

                <h2 className="mt-4 text-center text-[18px] font-bold text-[#14221b]">
                  {t('chatWidget.welcomeTitle')}
                </h2>
                <p className="mt-1 max-w-[290px] text-center text-[13px] leading-relaxed text-[#5e6560]">
                  {t('chatWidget.welcomeSubtitle')}
                </p>

                <div className="mt-6 w-full space-y-2.5">
                  {promptItems.map((prompt) => {
                    const Icon = prompt.icon
                    const label = t(prompt.key)
                    return (
                      <button
                        key={prompt.key}
                        type="button"
                        onClick={() => sendMessage(label)}
                        className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-[#e5e2d9] bg-white px-4 py-3 text-start text-[13px] font-medium text-[#14221b] shadow-2xs transition-colors hover:border-gold/70 hover:bg-[#fffdf8]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#f7ebd2] text-[#9a6324]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="flex-1 leading-snug">{label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      dir="auto"
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                        msg.sender === 'user'
                          ? msg.pending
                            ? 'bg-[#6d8078] text-white'
                            : 'bg-forest text-white'
                          : 'border border-[#e5e2d9] bg-white text-[#14221b]'
                      }`}
                    >
                      {msg.text}
                    </div>
                    {msg.pending && <PendingLabel />}
                  </div>
                ))}

                {isTyping && <TypingBubble />}
                {failedText && !isTyping && (
                  <ErrorCard onRetry={handleRetry} />
                )}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input bar */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 border-t border-[#e5e2d9] bg-white px-3.5 py-3 sm:rounded-b-3xl"
          >
            <div className="flex items-center gap-2 rounded-2xl border border-[#dfdacf] bg-[#FAF8F1] px-2 py-1.5 focus-within:border-forest/50">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('chatWidget.placeholder')}
                className="flex-1 bg-transparent px-2 text-[13.5px] text-[#14221b] placeholder:text-[#7c827d] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label={t('chatWidget.sendMessage')}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-gold text-forest-dark transition-colors hover:bg-gold-hover disabled:cursor-not-allowed disabled:bg-[#9aa9a2] disabled:text-white"
              >
                <LuSendHorizontal
                  className={`h-4 w-4 ${isRtl ? '-scale-x-100' : ''}`}
                />
              </button>
            </div>
            <p className="mt-1.5 text-center text-[10.5px] text-[#8a908c]">
              {t('chatWidget.demoNote')}
            </p>
          </form>
        </aside>
      )}
    </>
  )
}

export default ChatWidget
