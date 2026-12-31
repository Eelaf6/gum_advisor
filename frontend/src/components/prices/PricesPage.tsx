import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiArrowDown, FiArrowUp, FiEdit, FiSearch } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { fetchLatestPrice } from '../../api'
import Footer from '../layout/Footer'
import Navbar from '../layout/Navbar'

type GumFilter = 'all' | 'hashab' | 'talha'
type MarketFilter = 'all' | 'elObeid' | 'bara' | 'ummRawaba' | 'enNahud'
type WeekRange = '4w' | '8w' | '12w'

interface MarketReport {
  id: string
  gumType: Exclude<GumFilter, 'all'>
  productKey: string
  marketKey: Exclude<MarketFilter, 'all'>
  price: number
  rangeLow?: number
  rangeHigh?: number
  chartChangePercent: number
  sevenDayChange: {
    type: 'up' | 'down' | 'new' | 'old'
    percent?: string
  }
  reportsCount: number
  lastReportKey: string
  isOld?: boolean
  weeklyPrices: number[]
}

const gumOptions: { value: GumFilter; labelKey: string }[] = [
  { value: 'all', labelKey: 'common.gumTypes.all' },
  { value: 'hashab', labelKey: 'common.gumTypes.hashab' },
  { value: 'talha', labelKey: 'common.gumTypes.talha' },
]

const marketOptions: { value: MarketFilter; labelKey: string }[] = [
  { value: 'all', labelKey: 'pricesPage.allMarkets' },
  { value: 'elObeid', labelKey: 'common.markets.elObeid' },
  { value: 'bara', labelKey: 'common.markets.bara' },
  { value: 'ummRawaba', labelKey: 'common.markets.ummRawaba' },
  { value: 'enNahud', labelKey: 'common.markets.enNahud' },
]

const weekCounts: Record<WeekRange, number> = {
  '4w': 4,
  '8w': 8,
  '12w': 12,
}

const marketReports: MarketReport[] = [
  {
    id: 'hashab-cleaned-el-obeid',
    gumType: 'hashab',
    productKey: 'common.products.hashabCleaned',
    marketKey: 'elObeid',
    price: 185000,
    rangeLow: 176000,
    rangeHigh: 190000,
    chartChangePercent: 5.1,
    sevenDayChange: { type: 'up', percent: '3.2%' },
    reportsCount: 6,
    lastReportKey: 'common.dates.today',
    weeklyPrices: [158000, 161000, 164000, 166000, 168000, 171000, 169000, 174000, 176000, 173000, 180000, 185000],
  },
  {
    id: 'hashab-raw-el-obeid',
    gumType: 'hashab',
    productKey: 'common.products.hashabRaw',
    marketKey: 'elObeid',
    price: 148000,
    rangeLow: 142000,
    rangeHigh: 152000,
    chartChangePercent: 3.5,
    sevenDayChange: { type: 'down', percent: '1.0%' },
    reportsCount: 4,
    lastReportKey: 'common.dates.yesterday',
    weeklyPrices: [132000, 134000, 135000, 137000, 138000, 140000, 139000, 142000, 143000, 144000, 146000, 148000],
  },
  {
    id: 'hashab-cleaned-bara',
    gumType: 'hashab',
    productKey: 'common.products.hashabCleaned',
    marketKey: 'bara',
    price: 170000,
    rangeLow: 165000,
    rangeHigh: 174000,
    chartChangePercent: 4.2,
    sevenDayChange: { type: 'up', percent: '1.4%' },
    reportsCount: 3,
    lastReportKey: 'common.dates.dec19',
    weeklyPrices: [150000, 152000, 154000, 156000, 158000, 160000, 161000, 163000, 164000, 166000, 168000, 170000],
  },
  {
    id: 'hashab-cleaned-umm-rawaba',
    gumType: 'hashab',
    productKey: 'common.products.hashabCleaned',
    marketKey: 'ummRawaba',
    price: 176000,
    chartChangePercent: 2.8,
    sevenDayChange: { type: 'new' },
    reportsCount: 1,
    lastReportKey: 'common.dates.dec19',
    weeklyPrices: [160000, 162000, 163000, 165000, 166000, 168000, 169000, 171000, 172000, 173000, 175000, 176000],
  },
  {
    id: 'talha-el-obeid',
    gumType: 'talha',
    productKey: 'common.products.talha',
    marketKey: 'elObeid',
    price: 99000,
    rangeLow: 96000,
    rangeHigh: 101000,
    chartChangePercent: 2.1,
    sevenDayChange: { type: 'up', percent: '0.8%' },
    reportsCount: 5,
    lastReportKey: 'common.dates.dec20',
    weeklyPrices: [90000, 91000, 92000, 93000, 93500, 94000, 95000, 95500, 96000, 97000, 98000, 99000],
  },
  {
    id: 'talha-en-nahud',
    gumType: 'talha',
    productKey: 'common.products.talha',
    marketKey: 'enNahud',
    price: 95000,
    chartChangePercent: 1.5,
    sevenDayChange: { type: 'old' },
    reportsCount: 1,
    lastReportKey: 'common.dates.dec9',
    isOld: true,
    weeklyPrices: [88000, 89000, 89500, 90000, 91000, 91500, 92000, 92500, 93000, 93500, 94500, 95000],
  },
]

function PricesPage() {
  const { t } = useTranslation()
  const [selectedGum, setSelectedGum] = useState<GumFilter>('all')
  const [selectedMarket, setSelectedMarket] = useState<MarketFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [weekRange, setWeekRange] = useState<WeekRange>('8w')
  const [selectedRowId, setSelectedRowId] = useState<string>(marketReports[0].id)
  const [reports, setReports] = useState<MarketReport[]>(marketReports)

  useEffect(() => {
    let active = true

    async function loadLivePrices() {
      try {
        const [hashabRes, talhaRes] = await Promise.all([
          fetchLatestPrice('hashab'),
          fetchLatestPrice('talha'),
        ])
        if (!active) return

        setReports((prev) =>
          prev.map((row) => {
            if (row.id === 'hashab-cleaned-el-obeid' && hashabRes.price) {
              return { ...row, price: hashabRes.price.price_sdg }
            }
            if (row.id === 'talha-el-obeid' && talhaRes.price) {
              return { ...row, price: talhaRes.price.price_sdg }
            }
            return row
          }),
        )
      } catch {
        // Keep demo prices when backend is unavailable
      }
    }

    void loadLivePrices()
    return () => {
      active = false
    }
  }, [])

  function getRangeText(report: MarketReport) {
    if (report.rangeLow == null || report.rangeHigh == null) {
      return t('pricesPage.oneReport')
    }
    return t('pricesPage.rangeTo', {
      low: report.rangeLow.toLocaleString(),
      high: report.rangeHigh.toLocaleString(),
    })
  }

  const filteredReports = reports.filter((report) => {
    const matchesGum = selectedGum === 'all' || report.gumType === selectedGum
    const matchesMarket =
      selectedMarket === 'all' || report.marketKey === selectedMarket
    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !query ||
      t(report.productKey).toLowerCase().includes(query) ||
      t(`common.markets.${report.marketKey}`).toLowerCase().includes(query)

    return matchesGum && matchesMarket && matchesSearch
  })

  const featuredReport =
    filteredReports.find((r) => r.id === selectedRowId) ??
    filteredReports[0] ??
    reports[0]

  const rangeNumber = weekCounts[weekRange]
  const barValues = featuredReport.weeklyPrices.slice(-rangeNumber)
  const labels = barValues.map((_, i) => {
    const weeksAgo = barValues.length - 1 - i
    return weeksAgo === 0
      ? t('pricesPage.now')
      : `${weeksAgo}${t('pricesPage.weekSuffix')}`
  })
  const maxVal = Math.max(...barValues)
  const minVal = Math.min(...barValues) - 15000

  return (
    <div className="min-h-screen bg-[#FAF8F1] text-[#14221b]">
      <Navbar isOverlay={false} />

      <main className="mx-auto w-full max-w-[1440px] px-4 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-10 lg:px-24">
        {/* Page header */}
        <div>
          <h1 className="text-[32px] font-bold tracking-tight text-[#14221b] sm:text-[48px]">
            {t('pricesPage.title')}
          </h1>
          <p className="mt-2 max-w-[780px] text-[13px] leading-[1.8] text-[#5e6560] sm:mt-2.5 sm:text-[15px]">
            {t('pricesPage.subtitle')}
          </p>
        </div>

        <hr className="mt-6 border-[#e5e2d9] sm:mt-8" />

        {/* Filter bar (search sits on top on mobile) */}
        <div className="mt-6 flex flex-col gap-4 sm:mt-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:order-last lg:w-[250px]">
            <FiSearch className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c827d]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('pricesPage.searchPlaceholder')}
              aria-label={t('pricesPage.searchAria')}
              className="w-full rounded-full border border-[#dfdacf] bg-white py-2.5 ps-10 pe-4 text-sm text-[#14221b] placeholder:text-[#7c827d] focus:outline-none focus:ring-2 focus:ring-forest/30"
            />
          </div>

          <div className="flex flex-col gap-3.5 lg:flex-row lg:flex-wrap lg:items-center lg:gap-3">
            {/* Gum type pills */}
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#666d68] lg:hidden">
                {t('pricesPage.gumTypeLabel')}
              </p>
              <div className="flex flex-wrap items-center gap-2 lg:gap-1.5 lg:rounded-full lg:border lg:border-[#dfdacf] lg:bg-white lg:p-1">
                {gumOptions.map((option) => {
                  const isActive = selectedGum === option.value
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setSelectedGum(option.value)}
                      className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors lg:border-0 lg:px-4 lg:text-sm ${
                        isActive
                          ? 'border-forest bg-forest text-white'
                          : 'border-[#dfdacf] bg-white text-[#14221b] hover:border-forest/40 lg:text-[#5e6560] lg:hover:text-[#14221b]'
                      }`}
                    >
                      {t(option.labelKey)}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Market pills */}
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#666d68] lg:hidden">
                {t('pricesPage.marketsLabel')}
              </p>
              <div className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:gap-1.5 lg:overflow-visible lg:rounded-full lg:border lg:border-[#dfdacf] lg:bg-white lg:p-1 lg:pb-1">
                {marketOptions.map((market) => {
                  const isActive = selectedMarket === market.value
                  return (
                    <button
                      key={market.value}
                      type="button"
                      onClick={() => setSelectedMarket(market.value)}
                      className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors lg:border-0 lg:px-3.5 lg:text-sm ${
                        isActive
                          ? 'border-forest bg-forest text-white'
                          : 'border-[#dfdacf] bg-white text-[#14221b] hover:border-forest/40 lg:text-[#5e6560] lg:hover:text-[#14221b]'
                      }`}
                    >
                      {t(market.labelKey)}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Weekly trend chart card */}
        <section className="mt-6 rounded-3xl border border-[#e5e2d9] bg-white p-5 sm:p-8">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-[#5e6560] sm:text-sm">
              {t(featuredReport.productKey)} ·{' '}
              {t(`common.markets.${featuredReport.marketKey}`)}
            </p>

            <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#dfdacf] bg-white p-0.5 sm:p-1">
              {(['4w', '8w', '12w'] as WeekRange[]).map((rangeKey) => {
                const isActive = weekRange === rangeKey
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
                    <span className="sm:hidden">
                      {t(`pricesPage.weekShort.${rangeKey}`)}
                    </span>
                    <span className="hidden sm:inline">
                      {t(`pricesPage.weekFull.${rangeKey}`)}
                    </span>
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
              {t('common.sdgPerQantar')}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#dff3e7] px-2.5 py-0.5 text-[11px] font-medium text-[#187948] sm:px-3 sm:py-1 sm:text-xs">
              <FiArrowUp className="h-3 w-3" />
              {t('pricesPage.overWeeks', {
                percent: featuredReport.chartChangePercent,
                count: rangeNumber,
              })}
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
                  key={`${index}-${label}`}
                  title={`${label}: ${value.toLocaleString()} ${t('common.sdg')}`}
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
            {t('pricesPage.chartNote')}
            <span className="hidden sm:inline">
              {t('pricesPage.chartNoteExtra')}
            </span>
          </p>
        </section>

        {/* Mobile market cards */}
        <section className="mt-4 space-y-2 md:hidden">
          {filteredReports.length === 0 ? (
            <p className="rounded-2xl border border-[#e5e2d9] bg-white p-5 text-center text-sm text-[#666d68]">
              {t('pricesPage.empty')}
            </p>
          ) : (
            filteredReports.map((report) => {
              const isSelected = featuredReport.id === report.id
              const rangeText = getRangeText(report)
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
                        {t(report.productKey)} ·{' '}
                        {t(`common.markets.${report.marketKey}`)}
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
                      {report.price.toLocaleString()} {t('common.sdg')}
                    </p>
                    <span className="text-[11px] text-[#666d68]">
                      {t('pricesPage.reportCount', {
                        count: report.reportsCount,
                      })}{' '}
                      · {t(report.lastReportKey)}
                    </span>
                  </div>

                  <p className="mt-0.5 text-[11px] text-[#7a817c]">
                    {report.rangeLow == null
                      ? rangeText
                      : t('pricesPage.rangePrefix', { range: rangeText })}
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
              {t('pricesPage.empty')}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-start text-sm">
                <thead>
                  <tr className="border-b border-[#ece9e0] text-xs font-medium text-[#7a817c]">
                    <th className="px-6 py-4 text-start font-medium sm:px-7">
                      {t('pricesPage.headers.product')}
                    </th>
                    <th className="px-4 py-4 text-start font-medium">
                      {t('pricesPage.headers.market')}
                    </th>
                    <th className="px-4 py-4 text-start font-medium">
                      {t('pricesPage.headers.average')}
                    </th>
                    <th className="px-4 py-4 text-start font-medium">
                      {t('pricesPage.headers.range')}
                    </th>
                    <th className="px-4 py-4 text-start font-medium">
                      {t('pricesPage.headers.change7d')}
                    </th>
                    <th className="px-4 py-4 text-start font-medium">
                      {t('pricesPage.headers.reports')}
                    </th>
                    <th className="px-6 py-4 text-start font-medium sm:px-7">
                      {t('pricesPage.headers.lastReport')}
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
                          {t(report.productKey)}
                        </td>
                        <td className="px-4 py-4.5 text-[#37423c]">
                          {t(`common.markets.${report.marketKey}`)}
                        </td>
                        <td
                          className={`px-4 py-4.5 font-semibold ${
                            report.isOld ? 'text-[#8e9490]' : 'text-[#14221b]'
                          }`}
                        >
                          {report.price.toLocaleString()} {t('common.sdg')}
                        </td>
                        <td
                          className={`px-4 py-4.5 ${
                            report.isOld ? 'text-[#8e9490]' : 'text-[#37423c]'
                          }`}
                        >
                          {getRangeText(report)}
                        </td>
                        <td className="px-4 py-4.5">
                          <ChangeBadge change={report.sevenDayChange} />
                        </td>
                        <td className="px-4 py-4.5 text-[#37423c]">
                          {report.reportsCount}
                        </td>
                        <td className="px-6 py-4.5 text-[#37423c] sm:px-7">
                          {t(report.lastReportKey)}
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
          <p className="text-xs text-[#666d68]">{t('pricesPage.footnote')}</p>

          <Link
            to="/contribute?tab=price"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark md:w-auto md:border md:border-[#dfdacf] md:bg-white md:py-2.5 md:text-[#14221b] md:hover:bg-[#f4f1e8]"
          >
            <FiEdit className="h-4 w-4" />
            <span>{t('pricesPage.sharePrice')}</span>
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
  const { t } = useTranslation()

  if (change.type === 'up') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#dff3e7] px-3 py-1 text-xs font-medium text-[#187948]">
        <FiArrowUp className="h-3 w-3" />
        {change.percent}
      </span>
    )
  }

  if (change.type === 'down') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#faebd0] px-3 py-1 text-xs font-medium text-[#9b6412]">
        <FiArrowDown className="h-3 w-3" />
        {change.percent}
      </span>
    )
  }

  if (change.type === 'old') {
    return (
      <span className="inline-flex items-center rounded-full bg-[#faebd0] px-3 py-1 text-xs font-medium text-[#9b6412]">
        {t('pricesPage.olderThan7Days')}
      </span>
    )
  }

  return (
    <span className="inline-flex items-center rounded-full bg-[#efece2] px-3 py-1 text-xs font-medium text-[#666d68]">
      {t('pricesPage.newBadge')}
    </span>
  )
}

export default PricesPage
