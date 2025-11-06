import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBrands from './components/TrustedBrands'
import ComprehensiveSolutions from './components/ComprehensiveSolutions'
import MarketingCards from './components/MarketingCards.JSX'
import ContactActions from './components/ContactActions'
import FeaturesSection from './components/FeaturesSection'
import FaqSection from './components/FaqSection'
import Footer from './components/Footer'
 

const App = () => {
  return (
    <>
      <Navbar/>
      <Hero/>
      <TrustedBrands/>
      <ComprehensiveSolutions/>
      <MarketingCards/>
      <ContactActions/>
      <FeaturesSection/>
      <FaqSection/>
      <Footer/>
    </>
  )
}

export default App
