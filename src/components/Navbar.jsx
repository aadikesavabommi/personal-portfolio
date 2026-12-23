import { useState, useEffect } from 'react'
import { Code2, Menu, X } from 'lucide-react'

const links = [
  'Home',
  'About',
  'Experience',
  'Skills',
  'Projects',
  'Certifications',
  'Education',
  'Contact',
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  // Automatically detect the current section

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140

      let currentSection = 'home'

      links.forEach((link) => {
        const sectionId = link.toLowerCase()
        const section = document.getElementById(sectionId)

        if (section) {
          const sectionTop =
            section.getBoundingClientRect().top + window.scrollY

          if (scrollPosition >= sectionTop) {
            currentSection = sectionId
          }
        }
      })

      // Highlight Contact when reaching the bottom

      if (
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 5
      ) {
        currentSection = 'contact'
      }

      setActiveSection(currentSection)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#080f1e]/95 backdrop-blur-md border-b border-slate-800">

      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}

        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="text-2xl font-bold text-white"
        >
          AK<span className="text-cyan-400">.</span>
        </a>

        {/* Desktop Navigation */}

        <div className="hidden lg:flex items-center gap-7">

          {links.map((link) => {
            const sectionId = link.toLowerCase()
            const isActive = activeSection === sectionId

            return (
              <a
                key={link}
                href={`#${sectionId}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative text-sm py-2 transition-colors duration-300 ${
                  isActive
                    ? 'text-cyan-400 font-semibold'
                    : 'text-slate-300 hover:text-cyan-400'
                }`}
              >

                {link}

                {/* Animated Underline */}

                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[2px] w-full bg-cyan-400 rounded-full origin-left transition-transform duration-300 motion-reduce:transition-none ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />

              </a>
            )
          })}

        </div>

        {/* GitHub Button */}

        <a
          href="https://github.com/aadikesavabommi"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:flex items-center gap-2 border border-slate-700 px-4 py-2 rounded-lg hover:border-cyan-400 hover:text-cyan-400 transition"
        >
          <Code2 size={18} />
          GitHub
        </a>

        {/* Mobile Menu Button */}

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </nav>

      {/* Mobile Navigation */}

      {isOpen && (
        <div className="lg:hidden flex flex-col gap-3 px-6 py-5 border-t border-slate-800 bg-[#080f1e] max-h-[75vh] overflow-y-auto">

          {links.map((link) => {
            const sectionId = link.toLowerCase()
            const isActive = activeSection === sectionId

            return (
              <a
                key={link}
                href={`#${sectionId}`}
                onClick={() => setIsOpen(false)}
                aria-current={isActive ? 'location' : undefined}
                className={`px-4 py-3 rounded-lg border-l-2 transition-all duration-300 ${
                  isActive
                    ? 'bg-cyan-400/10 text-cyan-400 border-cyan-400 font-semibold'
                    : 'text-slate-300 border-transparent hover:text-cyan-400 hover:bg-slate-800/50'
                }`}
              >
                {link}
              </a>
            )
          })}

          <a
            href="https://github.com/aadikesavabommi"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-cyan-400 px-4 py-3"
          >
            <Code2 size={18} />
            GitHub
          </a>

        </div>
      )}

    </header>
  )
}

export default Navbar