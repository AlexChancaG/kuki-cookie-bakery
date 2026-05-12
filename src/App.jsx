import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Obrador from './components/Obrador'
import Menu from './components/Menu'
import Localizacion from './components/Localizacion'
import FAQ from './components/FAQ'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <div className="floral-bg min-h-screen">
      <Navbar />
      <Hero />
      <Obrador />
      <Menu />
      <Localizacion />
      <FAQ />
      <Contacto />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App