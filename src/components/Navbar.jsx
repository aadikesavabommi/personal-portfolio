import { useState } from 'react'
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

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#080f1e]/95 backdrop-blur-md border-b border-slate-800">

      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold text-white"
        >
          AK<span className="text-cyan-400">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-7">

          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-slate-300 hover:text-cyan-400 transition-colors"
            >
              {link}
            </a>
          ))}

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
        <div className="lg:hidden flex flex-col gap-5 px-6 py-5 border-t border-slate-800">

          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-slate-300 hover:text-cyan-400"
            >
              {link}
            </a>
          ))}

          <a
            href="https://github.com/aadikesavabommi"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-cyan-400"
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