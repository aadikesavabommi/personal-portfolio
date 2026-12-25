import {
  Award,
  Network,
  Code2,
  FileText,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react'

const certifications = [
  {
    icon: Network,
    title: 'Cisco Certified Network Associate',
    abbreviation: 'CCNA',
    issuer: 'Cisco',

    description:
      'Knowledge of networking fundamentals, IP connectivity, network access, security fundamentals and automation.',

    certificate: '/CCNA.pdf',

    credential:
      'https://cp.certmetrics.com/cisco/en/public/verify/credential/e451d8916f214715be471936077f8d5d',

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

    certificate: '/Cisco_AI_Tech_Practitioner.pdf',

    credential:
      'https://cp.certmetrics.com/cisco/en/public/verify/credential/ca56c08902754f2c8ac7595f01a844a0',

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
                className="group flex flex-col bg-[#101c2e] border border-slate-800 rounded-2xl p-6 md:p-8 hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.12)] hover:-translate-y-2 transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >

                {/* Certification Icon */}

                <div className="flex items-center justify-between mb-6">

                  <div className="w-16 h-16 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform duration-300 motion-reduce:transition-none motion-reduce:group-hover:scale-100">

                    <Icon size={32} />

                  </div>

                  <Award
                    size={28}
                    className="text-cyan-400"
                  />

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

                <div className="flex flex-wrap gap-2 mb-8">

                  {certification.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-md text-sm bg-slate-800 border border-slate-700 text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

                {/* Certificate Action Buttons */}

                <div className="mt-auto pt-6 border-t border-slate-700 grid sm:grid-cols-2 gap-3">

                  {/* View Certificate */}

                  <a
                    href={certification.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View Certificate - ${certification.title}`}
                    className="flex items-center justify-center gap-2 border border-slate-600 text-slate-200 px-4 py-3 rounded-lg text-sm font-semibold hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
                  >

                    <FileText size={18} />

                    View Certificate

                    <ExternalLink size={14} />

                  </a>

                  {/* Verify Credential */}

                  <a
                    href={certification.credential}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify Credential - ${certification.title}`}
                    className="flex items-center justify-center gap-2 bg-cyan-400 text-slate-950 px-4 py-3 rounded-lg text-sm font-semibold hover:bg-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-300"
                  >

                    <ShieldCheck size={18} />

                    Verify Credential

                    <ExternalLink size={14} />

                  </a>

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