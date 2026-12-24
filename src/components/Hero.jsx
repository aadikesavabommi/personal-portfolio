import ProfilePicture from './ProfilePicture'
import TypingEffect from './TypingEffect'
import TechEcosystem from './TechEcosystem'
import ParticleBackground from './ParticleBackground'

import {
  Code2,
  MapPin,
  Briefcase,
  Download,
} from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden min-h-screen flex items-center pt-28 pb-16 px-6 bg-[radial-gradient(ellipse_at_top_right,#123247,#080f1e_65%)]"
    >

      {/* Animated Network Particle Background */}

      <ParticleBackground />

      {/* Main Hero Content */}

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-14 items-center">

        {/* Professional Introduction */}

        <div>

          <ProfilePicture />

          <p className="text-cyan-400 font-semibold tracking-widest text-sm mb-6">
            SOFTWARE QUALITY & NETWORK ENGINEERING
          </p>

          {/* Full Name */}

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-white">

            Aadi Kesava Reddy

            <br />

            <span className="text-cyan-400">
              Bommi.
            </span>

          </h1>

          {/* Professional Title */}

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

              <Briefcase
                size={18}
                className="text-cyan-400"
              />

              Previously at Cisco Systems

            </span>

            <span className="flex items-center gap-2">

              <MapPin
                size={18}
                className="text-cyan-400"
              />

              Bengaluru, India

            </span>

          </div>

          {/* Availability Status */}

          <div className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium">

            <span className="relative flex h-2.5 w-2.5">

              <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />

              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />

            </span>

            Open to Opportunities

          </div>

          {/* Action Buttons */}

          <div className="flex flex-wrap gap-4 mt-8">

            {/* Explore My Work */}

            <a
              href="#projects"
              className="bg-cyan-400 text-slate-950 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-300 transition"
            >

              Explore My Work

            </a>

            {/* GitHub Profile */}

            <a
              href="https://github.com/aadikesavabommi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-slate-600 px-6 py-3 rounded-lg hover:border-cyan-400 hover:text-cyan-400 transition"
            >

              <Code2 size={20} />

              GitHub Profile

            </a>

            {/* Download Resume */}

            <a
              href="/Aadi_Kesava_Reddy_Bommi_Resume.pdf"
              download="Aadi_Kesava_Reddy_Bommi_Resume.pdf"
              className="flex items-center gap-2 border border-cyan-400 text-cyan-400 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-400 hover:text-slate-950 hover:-translate-y-1 transition-all duration-300"
            >

              <Download size={20} />

              Download Resume

            </a>

          </div>

        </div>

        {/* Animated Technical Ecosystem */}

        <div className="w-full min-w-0">

          <TechEcosystem />

        </div>

      </div>

    </section>
  )
}

export default Hero