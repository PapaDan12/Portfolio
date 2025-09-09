import React, { useState } from 'react'
import Header from './Components/Header'
import Hero from './Components/Hero'
import ProjectSection from './Components/ProjectSection'
import AboutSection from './Components/AboutSection'
import ContactSection from './Components/ContactSection'
import Footer from './Components/Footer'

export default function App() {
  const [theme, setTheme] = useState('light')

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        theme === 'dark'
          ? 'bg-gray-900 text-white'
          : 'bg-blue-600 text-white'
      }`}
    >
      <Header theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <ProjectSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
