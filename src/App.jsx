import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import Corridor from './components/Corridor'
import HowItWorks from './components/HowItWorks'
import Producers from './components/Producers'
import Footer from './components/Footer'

function App() {
  return (
    <div className="font-sans text-gray-800 bg-mg-cream min-h-screen pt-20">
      <Navbar />
      <Hero />
      <Products />
      <Corridor />
      <HowItWorks />
      <Producers />
      <Footer />
    </div>
  )
}

export default App
