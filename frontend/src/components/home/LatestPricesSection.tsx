import { useEffect, useRef, useState } from 'react'
import { FiArrowRight, FiArrowUp } from 'react-icons/fi'
import { HiOutlineChartBar, HiOutlineShieldCheck } from 'react-icons/hi2'
import { Link } from 'react-router-dom'

type TimeRange = '7d' | '30d' | '90d'

interface PriceRangeData {
  label: string
  periodText: string
  averagePrice: number
  sampleOffer: number
  changeText: string
  minOffer: number
  maxOffer: number
  fairLow: number
  fairHigh: number
  bars: { label: string; value: number }[]
}

const priceDataByRange: Record<TimeRange, PriceRangeData> = {
  '7d': {
    label: '7 days',
    periodText: 'last 7 days',
    averagePrice: 188000,
    sampleOffer: 188000,
    changeText: '1.8% vs last week',
    minOffer: 165000,
    maxOffer: 210000,
    fairLow: 180000,
    fairHigh: 196000,
    bars: [
      { label: 'D1', value: 180000 },
      { label: 'D2', value: 182000 },
      { label: 'D3', value: 181000 },
      { label: 'D4', value: 184000 },
      { label: 'D5', value: 185000 },
      { label: 'D6', value: 187000 },
      { label: 'Now', value: 188000 },
    ],
  },
  '30d': {
    label: '30 days',
    periodText: 'last 30 days',
    averagePrice: 185000,
    sampleOffer: 190000,
    changeText: '3.2% vs last month',
    minOffer: 160000,
    maxOffer: 210000,
    fairLow: 176500,
    fairHigh: 193500,
    bars: [
      { label: 'W1', value: 168000 },
      { label: 'W2', value: 171000 },
      { label: 'W3', value: 169000 },
      { label: 'W4', value: 173000 },
      { label: 'W5', value: 172000 },
      { label: 'W6', value: 176000 },
      { label: 'W7', value: 178000 },
      { label: 'W8', value: 175000 },
      { label: 'W9', value: 181000 },
      { label: 'Now', value: 185000 },
    ],
  },
  '90d': {
    label: '90 days',
    periodText: 'last 90 days',
    averagePrice: 179000,
    sampleOffer: 182000,
    changeText: '6.4% vs 3 months ago',
    minOffer: 155000,
    maxOffer: 210000,
    fairLow: 173000,
    fairHigh: 192000,
    bars: [
      { label: 'M1', value: 162000 },
      { label: 'M2', value: 165000 },
      { label: 'M3', value: 168000 },
      { label: 'M4', value: 170000 },
      { label: 'M5', value: 173000 },
      { label: 'M6', value: 176000 },
      { label: 'M7', value: 179000 },
      { label: 'M8', value: 182000 },
      { label: 'M9', value: 184000 },
      { label: 'Now', value: 185000 },
    ],
  },
}

const marketRows = [
  { grade: 'Hashab, cleaned', meta: 'El Obeid · 6 reports', price: '185,000' },
  { grade: 'Hashab, raw', meta: 'El Obeid · 4 reports', price: '148,000' },
  { grade: 'Hashab, cleaned', meta: 'Bara · 3 reports', price: '170,000' },
  { grade: 'Talha', meta: 'Um Rawaba · 2 reports', price: '99,000' },
]

function LatestPricesSection() {
  const [selectedRange, setSelectedRange] = useState<TimeRange>('30d')
  const [meterVisible, setMeterVisible] = useState(false)
  const meterRef = useRef<HTMLDivElement>(null)

  // Delay the sweep slightly so the needle animates visibly after entering view
  useEffect(() => {
    const element = meterRef.current
    if (!element) return

    let timerId = 0

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          timerId = window.setTimeout(() => {
            setMeterVisible(true)
          }, 150)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(element)
    return () => {
      observer.disconnect()
      window.clearTimeout(timerId)
    }
  }, [])

  const currentData = priceDataByRange[selectedRange]
  const offerPrice = currentData.sampleOffer

  // Map the sample offer to -90deg (left) .. +90deg (right)
  const ratio =
    (offerPrice - currentData.minOffer) /
    (currentData.maxOffer - currentData.minOffer)
  const targetAngle = -90 + ratio * 180
  const needleAngle = meterVisible ? targetAngle : -90

  const offerStatus = getOfferStatus(
    offerPrice,
    currentData.fairLow,
    currentData.fairHigh,
  )

  const maxBarValue = Math.max(...currentData.bars.map((b) => b.value))
  const minBarValue = Math.min(...currentData.bars.map((b) => b.value)) - 12000

  return (
    <section
      id="prices"
      className="w-full bg-[#efece2] py-16 text-[#14221b] sm:py-20 lg:py-[104px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-24">
        {/* Title and range tabs */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-[26px] font-bold tracking-tight text-[#14221b] sm:text-[42px]">
              Latest prices
            </h2>
            <p className="mt-1.5 text-[13px] text-[#666d68] sm:mt-2 sm:text-sm">
              Hashab, cleaned, El Obeid market. Demo data until reports go live.
            </p>
          </div>

          <div className="grid w-full grid-cols-3 items-center gap-1 rounded-full border border-[#dfdacf] bg-white p-1 sm:inline-flex sm:w-fit">
            {(['7d', '30d', '90d'] as TimeRange[]).map((rangeKey) => {
              const isActive = selectedRange === rangeKey
              return (
                <button
                  key={rangeKey}
                  type="button"
                  onClick={() => setSelectedRange(rangeKey)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors sm:py-1.5 ${
                    isActive
                      ? 'bg-forest text-white'
                      : 'text-[#5e6560] hover:text-[#14221b]'
                  }`}
                >
                  {priceDataByRange[rangeKey].label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 lg:grid-cols-12 lg:gap-6">
          {/* Average price card (chart hidden on phones) */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#e5e2d9] bg-white p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="flex items-center gap-2 text-xs font-medium text-[#666d68]">
                <HiOutlineChartBar className="hidden h-4 w-4 text-[#7c837e] md:inline" />
                <span>Average price, {currentData.periodText}</span>
              </p>

              <div className="mt-3 flex flex-wrap items-baseline gap-2.5 sm:mt-4 sm:gap-3">
                <span className="text-[34px] font-bold tracking-tight text-[#14221b] sm:text-[46px]">
                  {currentData.averagePrice.toLocaleString()}
                </span>
                <span className="text-xs text-[#666d68] sm:text-sm">
                  SDG / qantar
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#dff3e7] px-3 py-1 text-xs font-medium text-[#187948]">
                  <FiArrowUp className="h-3 w-3" />
                  {currentData.changeText}
                </span>
              </div>
            </div>

            <div className="mt-10 hidden h-44 items-end justify-between gap-2 sm:gap-3 md:flex">
              {currentData.bars.map((bar, index) => {
                const isLast = index === currentData.bars.length - 1
                const heightPercent =
                  ((bar.value - minBarValue) / (maxBarValue - minBarValue)) *
                    65 +
                  35

                return (
                  <div
                    key={bar.label}
                    className="group flex h-full flex-1 flex-col items-center justify-end gap-2.5"
                    title={`${bar.label}: ${bar.value.toLocaleString()} SDG`}
                  >
                    <div
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        isLast
                          ? 'bg-forest'
                          : 'bg-[#dbe3de] group-hover:bg-[#bfd0c6]'
                      }`}
                      style={{ height: `${heightPercent}%` }}
                    />
                    <span
                      className={`text-[11px] ${
                        isLast
                          ? 'font-semibold text-[#14221b]'
                          : 'text-[#7a817c]'
                      }`}
                    >
                      {bar.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Compact market list shown on phones instead of the gauge */}
          <div className="divide-y divide-[#ece9e0] rounded-3xl border border-[#e5e2d9] bg-white px-6 py-2 md:hidden">
            {marketRows.map((row) => (
              <div
                key={`${row.grade}-${row.meta}`}
                className="flex items-center justify-between py-4"
              >
                <div>
                  <p className="text-[15px] font-bold text-[#14221b]">
                    {row.grade}
                  </p>
                  <p className="mt-0.5 text-xs text-[#666d68]">{row.meta}</p>
                </div>
                <span className="text-[15px] font-bold text-[#14221b]">
                  {row.price}
                </span>
              </div>
            ))}
          </div>

          {/* Fair-price gauge (tablet/desktop) */}
          <div
            ref={meterRef}
            className="hidden flex-col justify-between rounded-3xl border border-[#e5e2d9] bg-white p-7 sm:p-8 md:flex lg:col-span-5"
          >
            <p className="flex items-center justify-center gap-2 text-xs font-medium text-[#666d68]">
              <HiOutlineShieldCheck className="h-4 w-4 text-[#7c837e]" />
              <span>Is this offer fair?</span>
            </p>

            {/* Semicircle Gauge Meter */}
            <div className="mt-6 flex flex-col items-center">
              <div className="relative h-32 w-64">
                {/* Clip only the arc so the needle pivot circle stays unclipped */}
                <div className="h-32 w-64 overflow-hidden">
                  <div
                    className="relative h-64 w-64 rounded-full"
                    style={{
                      background:
                        'conic-gradient(from -90deg at 50% 50%, #efd6a1 0deg 58deg, #ffffff 58deg 62deg, #bfe3cd 62deg 118deg, #ffffff 118deg 122deg, #efd6a1 122deg 180deg, transparent 180deg)',
                    }}
                  >
                    {/* Inner white cutout */}
                    <div className="absolute inset-6 rounded-full bg-white" />
                  </div>
                </div>

                {/* Needle */}
                <div
                  className="absolute bottom-0 left-1/2 h-[106px] w-[5px] -translate-x-1/2 origin-bottom rounded-full bg-forest transition-transform duration-[1200ms] ease-out"
                  style={{ transform: `rotate(${needleAngle}deg)` }}
                />

                {/* Pivot dot */}
                <div className="absolute -bottom-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-forest" />
              </div>

              {/* Offer price readout + status */}
              <p className="mt-8 text-[30px] font-bold tracking-tight text-[#14221b]">
                {offerPrice.toLocaleString()} SDG
              </p>

              <span
                className={`mt-2 rounded-full px-4 py-1.5 text-sm font-medium ${offerStatus.badgeClass}`}
              >
                {offerStatus.label}
              </span>
            </div>

            {/* Min and max range labels */}
            <div className="mt-4 flex items-center justify-between px-4 text-xs text-[#666d68]">
              <span>{currentData.minOffer.toLocaleString()}</span>
              <span>{currentData.maxOffer.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Link bar (tablet/desktop) */}
        <div className="mt-6 hidden flex-col items-start justify-between gap-4 rounded-2xl border border-[#e5e2d9] bg-white px-7 py-5 sm:flex-row sm:items-center md:flex">
          <p className="text-sm text-[#5e6560]">
            Hashab and Talha in four markets, with weekly trends.
          </p>
          <Link
            to="/prices"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#dfdacf] bg-white px-5 py-2.5 text-sm font-semibold text-[#14221b] transition-colors hover:bg-[#f4f1e8]"
          >
            <span>See all prices</span>
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function getOfferStatus(price: number, fairLow: number, fairHigh: number) {
  if (price < fairLow) {
    return {
      label: 'Below usual range',
      badgeClass: 'bg-[#faebd0] text-[#9b6412]',
    }
  }
  if (price > fairHigh) {
    return {
      label: 'Above usual range',
      badgeClass: 'bg-[#faebd0] text-[#9b6412]',
    }
  }
  return {
    label: 'Fair: inside the usual range',
    badgeClass: 'bg-[#dff3e7] text-[#187948]',
  }
}

export default LatestPricesSection
