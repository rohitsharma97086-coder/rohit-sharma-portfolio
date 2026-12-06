import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import IndustrialTraining from './components/IndustrialTraining'
import Certificates from './components/Certificates'
import Contact from './components/Contact'

const PortfolioApp = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen"
    >
      <Header
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <IndustrialTraining />
        <Certificates />
        <Contact />
      </main>
    </motion.div>
  )
}

export default PortfolioApp