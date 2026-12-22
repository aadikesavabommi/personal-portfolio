import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react'

function Education() {
  return (
    <section
      id="education"
      className="py-24 px-6 bg-[#0c1626] border-y border-slate-800 scroll-mt-20"
    >

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="mb-12">

          <p className="text-cyan-400 text-sm font-semibold tracking-widest mb-4">
            EDUCATION
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Academic{' '}
            <span className="text-cyan-400">
              Background.
            </span>
          </h2>

        </div>

        {/* Education Card */}
        <article className="bg-[#101c2e] border border-slate-800 rounded-2xl p-7 md:p-10 hover:border-cyan-400/40 transition-colors">

          <div className="flex flex-col md:flex-row gap-6 items-start">

            {/* Graduation Icon */}
            <div className="w-16 h-16 shrink-0 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
              <GraduationCap size={34} />
            </div>

            {/* Degree Details */}
            <div className="flex-1">

              <h3 className="text-2xl font-bold text-white">
                Bachelor of Engineering (B.E.)
              </h3>

              <p className="text-lg text-cyan-400 font-semibold mt-2">
                Electronics & Communication Engineering
              </p>

              <p className="text-slate-300 mt-3">
                SIMATS School of Engineering
              </p>

              <div className="flex flex-wrap gap-6 mt-5 text-slate-400 text-sm">

                <span className="flex items-center gap-2">
                  <Calendar size={17} />
                  Oct 2020 - Jun 2024
                </span>

                <span className="flex items-center gap-2">
                  <MapPin size={17} />
                  Chennai, India
                </span>

              </div>

            </div>

            {/* CGPA */}
            <div className="bg-cyan-400/10 border border-cyan-400/20 rounded-xl px-7 py-5 text-center">

              <Award
                size={24}
                className="text-cyan-400 mx-auto mb-3"
              />

              <p className="text-3xl font-bold text-cyan-400">
                8.17
              </p>

              <p className="text-sm text-slate-400 mt-1">
                CGPA / 10
              </p>

            </div>

          </div>

        </article>

      </div>

    </section>
  )
}

export default Education