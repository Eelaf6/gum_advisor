export interface ChatResponse {
  type: 'price' | 'advice'
  reply: string
  notice: string | null
}

export interface LatestPriceRecord {
  date: string
  market: string
  gum_type: 'hashab' | 'talha'
  price_sdg: number
  source: string
}

export interface LatestPriceResponse {
  price: LatestPriceRecord | null
  reply: string
}

export interface BatchAnswers {
  warning_sign: boolean
  mixed_types: boolean
  not_dry: boolean
  dirty: boolean
  bad_storage: boolean
}

export interface QualityCheckResponse {
  rule_id: string
  recommend: string
  reply: string
  notice: string
}

export async function sendChatMessage(message: string): Promise<ChatResponse> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  })

  if (!response.ok) {
    throw new Error(`Chat request failed: ${response.status}`)
  }

  return response.json() as Promise<ChatResponse>
}

export async function fetchLatestPrice(
  gumType: 'hashab' | 'talha',
): Promise<LatestPriceResponse> {
  const response = await fetch(`/api/prices/latest?gum_type=${gumType}`)

  if (!response.ok) {
    throw new Error(`Price request failed: ${response.status}`)
  }

  return response.json() as Promise<LatestPriceResponse>
}

export async function checkBatchQuality(
  answers: BatchAnswers,
): Promise<QualityCheckResponse> {
  const response = await fetch('/api/quality-check', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(answers),
  })

  if (!response.ok) {
    throw new Error(`Quality check failed: ${response.status}`)
  }

  return response.json() as Promise<QualityCheckResponse>
}
