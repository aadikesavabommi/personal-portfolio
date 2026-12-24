import { ArrowUp } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-[#080f1e] border-t border-slate-800 px-6 py-8">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">

        <div className="text-center md:text-left">

          <h3 className="text-xl font-bold text-white">
            AK<span className="text-cyan-400">.</span>
          </h3>

          <p className="text-slate-400 text-sm mt-2">
            &copy; {new Date().getFullYear()} Aadi Kesava Reddy Bommi.
            All rights reserved.
          </p>

        </div>

        <p className="text-slate-400 text-sm">
          Built with React & Tailwind CSS
        </p>

        <a
          href="#home"
          className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
        >
          Back to Top
          <ArrowUp size={17} />
        </a>

      </div>

    </footer>
  )
}

export default Footer