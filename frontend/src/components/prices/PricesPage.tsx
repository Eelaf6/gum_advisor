import { useState } from 'react'
import { FiArrowDown, FiArrowUp, FiEdit, FiSearch } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Footer from '../layout/Footer'
import Navbar from '../layout/Navbar'

type GumFilter = 'All gum' | 'Hashab' | 'Talha'
type MarketFilter = 'All markets' | 'El Obeid' | 'Bara' | 'Umm Rawaba' | 'En Nahud'
type WeekRange = '4w' | '8w' | '12w'

interface MarketReport {
  id: string
  gumType: 'Hashab' | 'Talha'
  productName: string
  market: Exclude<MarketFilter, 'All markets'>
  price: number
  rangeText: string
  chartChangePercent: number
  sevenDayChange: {
    type: 'up' | 'down' | 'new' | 'old'
    label: string
  }
  reportsCount: number
  lastReport: string
  isOld?: boolean
  weeklyPrices: number[]
}

const gumOptions: GumFilter[] = ['All gum', 'Hashab', 'Talha']
const marketOptions: MarketFilter[] = [
  'All markets',
  'El Obeid',
  'Bara',
  'Umm Rawaba',
  'En Nahud',
]

const weekLabels: Record<WeekRange, string[]> = {
  '4w': ['3w', '2w', '1w', 'Now'],
  '8w': ['7w', '6w', '5w', '4w', '3w', '2w', '1w', 'Now'],
  '12w': ['11w', '10w', '9w', '8w', '7w', '6w', '5w', '4w', '3w', '2w', '1w', 'Now'],
}

const marketReports: MarketReport[] = [
  {
    id: 'hashab-cleaned-el-obeid',
    gumType: 'Hashab',
    productName: 'Hashab, cleaned',
    market: 'El Obeid',
    price: 185000,
    rangeText: '176,000 to 190,000',
    chartChangePercent: 5.1,
    sevenDayChange: { type: 'up', label: '3.2%' },
    reportsCount: 6,
    lastReport: 'Today',
    weeklyPrices: [158000, 161000, 164000, 166000, 168000, 171000, 169000, 174000, 176000, 173000, 180000, 185000],
  },
  {
    id: 'hashab-raw-el-obeid',
    gumType: 'Hashab',
    productName: 'Hashab, raw',
    market: 'El Obeid',
    price: 148000,
    rangeText: '142,000 to 152,000',
    chartChangePercent: 3.5,
    sevenDayChange: { type: 'down', label: '1.0%' },
    reportsCount: 4,
    lastReport: 'Yesterday',
    weeklyPrices: [132000, 134000, 135000, 137000, 138000, 140000, 139000, 142000, 143000, 144000, 146000, 148000],
  },
  {
    id: 'hashab-cleaned-bara',
    gumType: 'Hashab',
    productName: 'Hashab, cleaned',
    market: 'Bara',
    price: 170000,
    rangeText: '165,000 to 174,000',
    chartChangePercent: 4.2,
    sevenDayChange: { type: 'up', label: '1.4%' },
    reportsCount: 3,
    lastReport: '19 Dec',
    weeklyPrices: [150000, 152000, 154000, 156000, 158000, 160000, 161000, 163000, 164000, 166000, 168000, 170000],
  },
  {
    id: 'hashab-cleaned-umm-rawaba',
    gumType: 'Hashab',
    productName: 'Hashab, cleaned',
    market: 'Umm Rawaba',
    price: 176000,
    rangeText: 'One report',
    chartChangePercent: 2.8,
    sevenDayChange: { type: 'new', label: 'New' },
    reportsCount: 1,
    lastReport: '19 Dec',
    weeklyPrices: [160000, 162000, 163000, 165000, 166000, 168000, 169000, 171000, 172000, 173000, 175000, 176000],
  },
  {
    id: 'talha-el-obeid',
    gumType: 'Talha',
    productName: 'Talha',
    market: 'El Obeid',
    price: 99000,
    rangeText: '96,000 to 101,000',
    chartChangePercent: 2.1,
    sevenDayChange: { type: 'up', label: '0.8%' },
    reportsCount: 5,
    lastReport: '20 Dec',
    weeklyPrices: [90000, 91000, 92000, 93000, 93500, 94000, 95000, 95500, 96000, 97000, 98000, 99000],
  },
  {
    id: 'talha-en-nahud',
    gumType: 'Talha',
    productName: 'Talha',
    market: 'En Nahud',
    price: 95000,
    rangeText: 'One report',
    chartChangePercent: 1.5,
    sevenDayChange: { type: 'old', label: 'Older than 7 days' },
    reportsCount: 1,
    lastReport: '9 Dec',
    isOld: true,
    weeklyPrices: [88000, 89000, 89500, 90000, 91000, 91500, 92000, 92500, 93000, 93500, 94500, 95000],
  },
]

function PricesPage() {
  const [selectedGum, setSelectedGum] = useState<GumFilter>('All gum')
  const [selectedMarket, setSelectedMarket] = useState<MarketFilter>('All markets')
  const [searchQuery, setSearchQuery] = useState('')
  const [weekRange, setWeekRange] = useState<WeekRange>('8w')
  const [selectedRowId, setSelectedRowId] = useState<string>(marketReports[0].id)

  const filteredReports = marketReports.filter((report) => {
    const matchesGum =
      selectedGum === 'All gum' || report.gumType === selectedGum
    const matchesMarket =
      selectedMarket === 'All markets' || report.market === selectedMarket
    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !query ||
      report.productName.toLowerCase().includes(query) ||
      report.market.toLowerCase().includes(query)

    return matchesGum && matchesMarket && matchesSearch
  })

  const featuredReport =
    filteredReports.find((r) => r.id === selectedRowId) ??
    filteredReports[0] ??
    marketReports[0]

  const labels = weekLabels[weekRange]
  const barValues = featuredReport.weeklyPrices.slice(-labels.length)
  const maxVal = Math.max(...barValues)
  const minVal = Math.min(...barValues) - 15000

  const rangeNumber = weekRange === '4w' ? 4 : weekRange === '8w' ? 8 : 12

  return (
    <div className="min-h-screen bg-[#FAF8F1] text-[#14221b]">
      <Navbar isOverlay={false} />

      <main className="mx-auto w-full max-w-[1440px] px-4 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-10 lg:px-24">
        {/* Page header */}
        <div>
          <h1 className="text-[32px] font-bold tracking-tight text-[#14221b] sm:text-[48px]">
            Prices
          </h1>
          <p className="mt-1.5 text-[13px] text-[#5e6560] sm:mt-2 sm:text-[15px]">
            Approved reports from the last 7 days. Older prices are marked old.
          </p>
        </div>

        <hr className="mt-6 border-[#e5e2d9] sm:mt-8" />

        {/* Filter bar (search sits on top on mobile) */}
        <div className="mt-6 flex flex-col gap-3.5 sm:mt-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:order-last lg:w-[250px]">
            <FiSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c827d]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search markets or products..."
              aria-label="Search gum or market"
              className="w-full rounded-full border border-[#dfdacf] bg-white py-2.5 pl-10 pr-4 text-sm text-[#14221b] placeholder:text-[#7c827d] focus:outline-none focus:ring-2 focus:ring-forest/30"
            />
          </div>

          <div className="flex flex-col gap-2 lg:flex-row lg:flex-wrap lg:items-center lg:gap-3">
            {/* Gum type pills */}
            <div className="flex flex-wrap items-center gap-1.5 lg:rounded-full lg:border lg:border-[#dfdacf] lg:bg-white lg:p-1">
              {gumOptions.map((option) => {
                const isActive = selectedGum === option
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedGum(option)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors sm:px-4 sm:py-1.5 sm:text-sm lg:border-0 ${
                      isActive
                        ? 'border-forest bg-forest text-white'
                        : 'border-[#dfdacf] bg-white text-[#5e6560] hover:text-[#14221b]'
                    }`}
                  >
                    {option}
                  </button>
                )
              })}
            </div>

            {/* Market pills */}
            <div className="flex flex-wrap items-center gap-1.5 lg:rounded-full lg:border lg:border-[#dfdacf] lg:bg-white lg:p-1">
              {marketOptions.map((market) => {
                const isActive = selectedMarket === market
                return (
                  <button
                    key={market}
                    type="button"
                    onClick={() => setSelectedMarket(market)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors sm:px-3.5 sm:py-1.5 sm:text-sm lg:border-0 ${
                      isActive
                        ? 'border-forest bg-forest text-white'
                        : 'border-[#dfdacf] bg-white text-[#5e6560] hover:text-[#14221b]'
                    }`}
                  >
                    {market}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Weekly trend chart card */}
        <section className="mt-6 rounded-3xl border border-[#e5e2d9] bg-white p-5 sm:p-8">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-[#5e6560] sm:text-sm">
              {featuredReport.productName} · {featuredReport.market}
            </p>

            <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#dfdacf] bg-white p-0.5 sm:p-1">
              {(['4w', '8w', '12w'] as WeekRange[]).map((rangeKey) => {
                const isActive = weekRange === rangeKey
                const fullLabel =
                  rangeKey === '4w'
                    ? '4 weeks'
                    : rangeKey === '8w'
                      ? '8 weeks'
                      : '12 weeks'

                return (
                  <button
                    key={rangeKey}
                    type="button"
                    onClick={() => setWeekRange(rangeKey)}
                    className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors sm:px-4 sm:py-1.5 sm:text-sm ${
                      isActive
                        ? 'bg-forest text-white'
                        : 'text-[#5e6560] hover:text-[#14221b]'
                    }`}
                  >
                    <span className="sm:hidden">{rangeKey}</span>
                    <span className="hidden sm:inline">{fullLabel}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 sm:mt-3 sm:gap-3">
            <span className="text-[28px] font-bold tracking-tight text-[#14221b] sm:text-[42px]">
              {featuredReport.price.toLocaleString()}
            </span>
            <span className="text-xs text-[#666d68] sm:text-sm">
              SDG / qantar
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#dff3e7] px-2.5 py-0.5 text-[11px] font-medium text-[#187948] sm:px-3 sm:py-1 sm:text-xs">
              <FiArrowUp className="h-3 w-3" />
              {featuredReport.chartChangePercent}% over {rangeNumber} weeks
            </span>
          </div>

          <div className="mt-6 flex h-32 items-end justify-between gap-2 sm:mt-10 sm:h-48 sm:gap-4">
            {barValues.map((value, index) => {
              const label = labels[index]
              const isLast = index === barValues.length - 1
              const heightPercent =
                ((value - minVal) / (maxVal - minVal)) * 75 + 25

              return (
                <div
                  key={label}
                  title={`${label}: ${value.toLocaleString()} SDG`}
                  className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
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
                    className={`text-[11px] sm:text-xs ${
                      isLast
                        ? 'font-semibold text-[#14221b]'
                        : 'text-[#7a817c]'
                    }`}
                  >
                    {label}
                  </span>
                </div>
              )
            })}
          </div>

          <p className="mt-5 text-[11px] text-[#666d68] sm:mt-6 sm:text-xs">
            Pick a product and market above to change the chart.
            <span className="hidden sm:inline">
              {' '}
              Each bar is one week of approved reports.
            </span>
          </p>
        </section>

        {/* Mobile market cards */}
        <section className="mt-4 space-y-2 md:hidden">
          {filteredReports.length === 0 ? (
            <p className="rounded-2xl border border-[#e5e2d9] bg-white p-5 text-center text-sm text-[#666d68]">
              No matching market reports found. Try clearing your filters.
            </p>
          ) : (
            filteredReports.map((report) => {
              const isSelected = featuredReport.id === report.id
              return (
                <div
                  key={report.id}
                  onClick={() => setSelectedRowId(report.id)}
                  className={`cursor-pointer rounded-2xl border bg-white px-3.5 py-2.5 transition-colors ${
                    isSelected
                      ? 'border-forest/40 ring-1 ring-forest/20'
                      : 'border-[#e5e2d9]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <p className="text-xs font-medium text-[#5e6560]">
                        {report.productName} · {report.market}
                      </p>
                    </div>
                    <ChangeBadge change={report.sevenDayChange} />
                  </div>

                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <p
                      className={`text-[15px] font-bold tracking-tight ${
                        report.isOld ? 'text-[#8e9490]' : 'text-[#14221b]'
                      }`}
                    >
                      {report.price.toLocaleString()} SDG
                    </p>
                    <span className="text-[11px] text-[#666d68]">
                      {report.reportsCount}{' '}
                      {report.reportsCount === 1 ? 'report' : 'reports'} ·{' '}
                      {report.lastReport}
                    </span>
                  </div>

                  <p className="mt-0.5 text-[11px] text-[#7a817c]">
                    {report.rangeText === 'One report'
                      ? 'One report'
                      : `Range: ${report.rangeText}`}
                  </p>
                </div>
              )
            })
          )}
        </section>

        {/* Desktop market prices table */}
        <section className="mt-6 hidden overflow-hidden rounded-3xl border border-[#e5e2d9] bg-white md:block">
          {filteredReports.length === 0 ? (
            <p className="p-8 text-center text-sm text-[#666d68]">
              No matching market reports found. Try clearing your filters.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#ece9e0] text-xs font-medium text-[#7a817c]">
                    <th className="px-6 py-4 font-medium sm:px-7">Product</th>
                    <th className="px-4 py-4 font-medium">Market</th>
                    <th className="px-4 py-4 font-medium">Average / qantar</th>
                    <th className="px-4 py-4 font-medium">Range</th>
                    <th className="px-4 py-4 font-medium">7-day change</th>
                    <th className="px-4 py-4 font-medium">Reports</th>
                    <th className="px-6 py-4 font-medium sm:px-7">
                      Last report
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ece9e0]">
                  {filteredReports.map((report) => {
                    const isSelected = featuredReport.id === report.id
                    return (
                      <tr
                        key={report.id}
                        onClick={() => setSelectedRowId(report.id)}
                        className={`cursor-pointer transition-colors hover:bg-[#FAF8F1] ${
                          isSelected ? 'bg-[#FAF8F1]/60' : ''
                        }`}
                      >
                        <td className="px-6 py-4.5 font-semibold text-[#14221b] sm:px-7">
                          {report.productName}
                        </td>
                        <td className="px-4 py-4.5 text-[#37423c]">
                          {report.market}
                        </td>
                        <td
                          className={`px-4 py-4.5 font-semibold ${
                            report.isOld ? 'text-[#8e9490]' : 'text-[#14221b]'
                          }`}
                        >
                          {report.price.toLocaleString()} SDG
                        </td>
                        <td
                          className={`px-4 py-4.5 ${
                            report.isOld ? 'text-[#8e9490]' : 'text-[#37423c]'
                          }`}
                        >
                          {report.rangeText}
                        </td>
                        <td className="px-4 py-4.5">
                          <ChangeBadge change={report.sevenDayChange} />
                        </td>
                        <td className="px-4 py-4.5 text-[#37423c]">
                          {report.reportsCount}
                        </td>
                        <td className="px-6 py-4.5 text-[#37423c] sm:px-7">
                          {report.lastReport}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Footnote + Share a price button */}
        <div className="mt-5 flex flex-col items-start justify-between gap-4 sm:mt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#666d68]">
            1 qantar is about 45 kg. Prices in Sudanese pounds.
          </p>

          <Link
            to="/contribute?tab=price"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark md:w-auto md:border md:border-[#dfdacf] md:bg-white md:py-2.5 md:text-[#14221b] md:hover:bg-[#f4f1e8]"
          >
            <FiEdit className="h-4 w-4" />
            <span>Share a price</span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  )
}

function ChangeBadge({
  change,
}: {
  change: MarketReport['sevenDayChange']
}) {
  if (change.type === 'up') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#dff3e7] px-3 py-1 text-xs font-medium text-[#187948]">
        <FiArrowUp className="h-3 w-3" />
        {change.label}
      </span>
    )
  }

  if (change.type === 'down') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#faebd0] px-3 py-1 text-xs font-medium text-[#9b6412]">
        <FiArrowDown className="h-3 w-3" />
        {change.label}
      </span>
    )
  }

  if (change.type === 'old') {
    return (
      <span className="inline-flex items-center rounded-full bg-[#faebd0] px-3 py-1 text-xs font-medium text-[#9b6412]">
        {change.label}
      </span>
    )
  }

  return (
    <span className="inline-flex items-center rounded-full bg-[#efece2] px-3 py-1 text-xs font-medium text-[#666d68]">
      {change.label}
    </span>
  )
}

export default PricesPage
