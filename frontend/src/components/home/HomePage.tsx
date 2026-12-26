import Footer from '../layout/Footer'
import AskTraderSection from './AskTraderSection'
import ContributeSection from './ContributeSection'
import HeroSection from './HeroSection'
import HowItWorksSection from './HowItWorksSection'
import InsightsCarouselSection from './InsightsCarouselSection'
import LatestPricesSection from './LatestPricesSection'
import TrustAndSmsSection from './TrustAndSmsSection'

function HomePage() {
  return (
    <>
      <main>
        <HeroSection />
        <AskTraderSection />
        <HowItWorksSection />
        <InsightsCarouselSection />
        <LatestPricesSection />
        <ContributeSection />
        <TrustAndSmsSection />
      </main>
      <Footer />
    </>
  )
}

export default HomePage
