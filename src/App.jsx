import { Analytics } from '@vercel/analytics/react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollReveal from './components/ScrollReveal'
import ScrollProgress from './components/ScrollProgress'
import PortfolioChatbot from './components/PortfolioChatbot'

function App() {
  return (
    <>
      <ScrollProgress />
      <ScrollReveal />

      <Navbar />

      <main id="main-content">
        <Hero />
        <Stats />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </main>

      <Footer />

      <PortfolioChatbot />

      <Analytics />
    </>
  )
}

export default App