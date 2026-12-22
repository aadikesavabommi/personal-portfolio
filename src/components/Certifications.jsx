import { Award, Network, Code2 } from 'lucide-react'

const certifications = [
  {
    icon: Network,
    title: 'Cisco Certified Network Associate',
    abbreviation: 'CCNA',
    issuer: 'Cisco',
    description:
      'Knowledge of networking fundamentals, IP connectivity, network access, security fundamentals and automation.',
    skills: [
      'TCP/IP',
      'Routing',
      'Switching',
      'Network Security',
      'Network Automation',
    ],
  },
  {
    icon: Code2,
    title: 'Cisco AI Tech Practitioner',
    issuer: 'Cisco',
    description:
      'Credential focused on artificial intelligence technologies and their practical applications.',
    skills: [
      'Artificial Intelligence',
      'Generative AI',
      'AI Technologies',
    ],
  },
]

function Certifications() {
  return (
    <section
      id="certifications"
      className="py-24 px-6 bg-[#080f1e] scroll-mt-20"
    >

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="mb-12">

          <p className="text-cyan-400 text-sm font-semibold tracking-widest mb-4">
            PROFESSIONAL CREDENTIALS
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            My{' '}
            <span className="text-cyan-400">
              Certifications.
            </span>
          </h2>

          <p className="text-slate-400 text-lg mt-5">
            Professional credentials in networking and
            artificial intelligence.
          </p>

        </div>

        {/* Certification Cards */}
        <div className="grid md:grid-cols-2 gap-6">

          {certifications.map((certification) => {

            const Icon = certification.icon

            return (
              <article
                key={certification.title}
                className="bg-[#101c2e] border border-slate-800 rounded-2xl p-8 hover:border-cyan-400/50 transition-colors"
              >

                {/* Certification Icon */}
                <div className="flex items-center justify-between mb-6">

                  <div className="w-16 h-16 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
                    <Icon size={32} />
                  </div>

                  <Award size={28} className="text-cyan-400" />

                </div>

                {/* Issuer */}
                <p className="text-cyan-400 font-semibold text-sm mb-3">
                  {certification.issuer}
                </p>

                {/* Certification Title */}
                <h3 className="text-2xl font-bold text-white mb-3">
                  {certification.title}
                </h3>

                {certification.abbreviation && (
                  <p className="text-slate-300 font-semibold mb-3">
                    {certification.abbreviation}
                  </p>
                )}

                {/* Description */}
                <p className="text-slate-400 leading-relaxed mb-6">
                  {certification.description}
                </p>

                {/* Related Skills */}
                <div className="flex flex-wrap gap-2">

                  {certification.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-md text-sm bg-slate-800 border border-slate-700 text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </article>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default Certifications