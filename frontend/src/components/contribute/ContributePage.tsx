import { FiDollarSign } from 'react-icons/fi'
import { HiOutlineMicrophone, HiOutlinePhoto } from 'react-icons/hi2'
import { useSearchParams } from 'react-router-dom'
import Footer from '../layout/Footer'
import Navbar from '../layout/Navbar'
import PhotoTab from './PhotoTab'
import PriceTab from './PriceTab'
import VoiceTab from './VoiceTab'

type ContributeTab = 'photo' | 'voice' | 'price'

const tabs: { id: ContributeTab; label: string; icon: typeof HiOutlinePhoto }[] =
  [
    { id: 'photo', label: 'Photo', icon: HiOutlinePhoto },
    { id: 'voice', label: 'Voice', icon: HiOutlineMicrophone },
    { id: 'price', label: 'Price', icon: FiDollarSign },
  ]

function ContributePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tabParam = searchParams.get('tab')

  const activeTab: ContributeTab =
    tabParam === 'voice' || tabParam === 'price' ? tabParam : 'photo'

  function selectTab(tab: ContributeTab) {
    setSearchParams({ tab })
  }

  return (
    <div className="min-h-screen bg-[#FAF8F1] text-[#14221b]">
      <Navbar isOverlay={false} />

      <main className="mx-auto w-full max-w-[1440px] px-4 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-10 lg:px-24">
        {/* Page header with sample bark photo */}
        <div className="flex flex-col justify-between gap-5 sm:gap-8 lg:flex-row lg:items-center">
          <div className="lg:max-w-[520px]">
            <h1 className="text-[28px] font-bold leading-[1.12] tracking-tight text-[#14221b] sm:text-[38px] lg:text-[48px]">
              Contribute to GumChainAI
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#5e6560] sm:mt-3 sm:text-[15px]">
              Help build an open, graded photo set, train quality models, and
              track verified market prices. No account needed.
            </p>
          </div>

          <div className="relative h-[170px] w-full shrink-0 overflow-hidden rounded-2xl sm:h-[190px] sm:rounded-3xl lg:w-[400px]">
            <img
              src="/images/gum4.jpeg"
              alt="Gum arabic on acacia bark"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <hr className="mt-6 border-[#e5e2d9] sm:mt-8" />

        {/* Photo / Voice / Price switcher (full width on mobile, centered pill on desktop) */}
        <div className="my-6 flex justify-center sm:my-8">
          <div className="grid w-full grid-cols-3 items-center gap-1 rounded-full border border-[#dfdacf] bg-white p-1 shadow-xs sm:inline-flex sm:w-auto sm:gap-1.5 sm:p-1.5">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors sm:gap-2 sm:px-5 sm:text-sm ${
                    isActive
                      ? 'bg-forest text-white'
                      : 'text-[#5e6560] hover:text-[#14221b]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active tab content */}
        {activeTab === 'photo' && <PhotoTab />}
        {activeTab === 'voice' && <VoiceTab />}
        {activeTab === 'price' && <PriceTab />}
      </main>

      <Footer />
    </div>
  )
}

export default ContributePage
