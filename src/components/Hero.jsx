import ProfilePicture from './ProfilePicture'
import TypingEffect from './TypingEffect'

import {
  Code2,
  Terminal,
  MapPin,
  Briefcase,
  Check
} from 'lucide-react'

function Hero() {
  const tests = [
    'REST API Testing',
    'Functional Testing',
    'Data-Driven Testing',
    'JSON Schema Validation',
  ]

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-28 pb-16 px-6 bg-[radial-gradient(ellipse_at_top_right,#123247,#080f1e_65%)]"
    >

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-14 items-center">

        {/* Professional Introduction */}

        <div>

          <ProfilePicture />

          <p className="text-cyan-400 font-semibold tracking-widest text-sm mb-6">
            SOFTWARE QUALITY & NETWORK ENGINEERING
          </p>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-white">
            Aadi Kesava
            <br />
            <span className="text-cyan-400">
              Reddy Bommi.
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl text-slate-200 mt-6 font-semibold">
            Software Engineer | Test & Automation
          </h2>

          <TypingEffect />

          <p className="text-slate-400 text-lg mt-5 leading-relaxed max-w-xl">
            Building reliable software through Python
            automation, reusable test frameworks and
            network validation.
          </p>

          {/* Professional Details */}

          <div className="flex flex-wrap gap-6 mt-6 text-slate-300 text-sm">

            <span className="flex items-center gap-2">
              <Briefcase size={18} className="text-cyan-400" />
              Cisco Systems
            </span>

            <span className="flex items-center gap-2">
              <MapPin size={18} className="text-cyan-400" />
              Bengaluru, India
            </span>

          </div>

          {/* Action Buttons */}

          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="#projects"
              className="bg-cyan-400 text-slate-950 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-300 transition"
            >
              Explore My Work
            </a>

            <a
              href="https://github.com/aadikesavabommi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-slate-600 px-6 py-3 rounded-lg hover:border-cyan-400 hover:text-cyan-400 transition"
            >
              <Code2 size={20} />
              GitHub Profile
            </a>

          </div>

        </div>

        {/* Automation Terminal */}

        <div className="bg-[#0b1424] border border-slate-700 rounded-2xl overflow-hidden shadow-2xl">

          {/* Terminal Header */}

          <div className="flex items-center justify-between bg-slate-800/70 px-5 py-4 border-b border-slate-700">

            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
            </div>

            <span className="text-slate-400 text-xs font-mono">
              API Test Automation
            </span>

            <Terminal size={18} className="text-cyan-400" />

          </div>

          {/* Terminal Content */}

          <div className="p-6 font-mono text-sm">

            <p className="text-cyan-400 mb-3">
              $ python -m pytest -v
            </p>

            <p className="text-slate-500 mb-6">
              collected 15 items
            </p>

            {tests.map((test) => (

              <div
                key={test}
                className="flex items-center justify-between gap-3 py-3 border-b border-slate-800"
              >

                <span className="text-slate-300">
                  {test}
                </span>

                <span className="text-green-400 flex items-center gap-2">
                  <Check size={15} />
                  PASS
                </span>

              </div>

            ))}

            {/* Test Results */}

            <div className="mt-6 p-4 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center justify-between">

              <div>

                <p className="text-green-400 font-bold">
                  15 Tests Passed
                </p>

                <p className="text-slate-400 text-xs mt-2">
                  GitHub Actions - CI Successful
                </p>

              </div>

              <span className="text-2xl font-bold text-green-400">
                100%
              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero