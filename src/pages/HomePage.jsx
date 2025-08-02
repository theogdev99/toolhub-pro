import { useState } from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import ToolGrid from '../components/ToolGrid'
import SEOContent from '../components/SEOContent'
import Footer from '../components/Footer'
import SEOHead from '../components/SEOHead'
import AdBanner from '../components/AdBanner'

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (query) => {
    setSearchQuery(query)
    // Scroll to tools section
    const toolsSection = document.querySelector('#tools-section')
    if (toolsSection) {
      toolsSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen">
      <SEOHead
        title=""
        description="Access 100+ free online tools including PDF converters, image editors, video converters, text tools, calculators and more. Fast, secure, and no registration required."
        keywords="online tools, free converters, PDF tools, image converter, video converter, text tools, calculators, utilities"
        canonicalUrl="/"
      />
      
      <Header onSearch={handleSearch} />
      <Hero onSearch={handleSearch} />
      
      {/* Ad Banner after Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AdBanner size="banner" className="mb-8" />
      </div>
      
      <div id="tools-section">
        <ToolGrid searchQuery={searchQuery} />
      </div>
      
      {/* Ad Banner before SEO Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AdBanner size="medium" className="mb-8" />
      </div>
      
      <SEOContent />
      <Footer />
    </div>
  )
}

export default HomePage

