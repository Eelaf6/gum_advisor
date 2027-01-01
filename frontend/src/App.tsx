import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import AboutPage from './components/about/AboutPage'
import { ChatProvider } from './components/chat/ChatContext'
import ChatPage from './components/chat/ChatPage'
import ChatWidget from './components/chat/ChatWidget'
import ContributePage from './components/contribute/ContributePage'
import HomePage from './components/home/HomePage'
import HowItWorksPage from './components/how-it-works/HowItWorksPage'
import PricesPage from './components/prices/PricesPage'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ChatProvider>
        <ScrollManager />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/prices" element={<PricesPage />} />
          <Route path="/contribute" element={<ContributePage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/chat" element={<ChatPage />} />
        </Routes>
        <ChatWidget />
      </ChatProvider>
    </BrowserRouter>
  )
}

export default App
