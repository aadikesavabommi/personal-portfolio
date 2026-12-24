import { Code2, Network, ShieldCheck, Database } from 'lucide-react'

const expertise = [
  {
    icon: Code2,
    title: 'Software Engineering',
    description: 'Python development, OOP and reusable automation solutions.',
  },
  {
    icon: ShieldCheck,
    title: 'Test Automation',
    description: 'Functional, regression, API, UI and data-driven testing.',
  },
  {
    icon: Network,
    title: 'Network Engineering',
    description: 'CCNA, TCP/IP, routing, switching and network automation.',
  },
  {
    icon: Database,
    title: 'Data Engineering & Analytics',
    description: 'SQL, database validation, ETL testing and data quality.',
  },
]

function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-[#080f1e] border-t border-slate-800 scroll-mt-20"
    >

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}

        <div className="mb-12">

          <p className="text-cyan-400 text-sm font-semibold tracking-widest mb-4">
            ABOUT ME
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">

            Engineering for{' '}

            <span className="text-cyan-400">
              Reliability.
            </span>

          </h2>

        </div>

        {/* About Content */}

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          <div className="space-y-6 text-slate-400 text-lg leading-relaxed">

            <p>
              I'm Aadi Kesava Reddy Bommi, a Software Test
              & Automation Engineer with professional
              experience at Cisco Systems, specializing in
              Python-based test automation, software
              validation, network engineering and data
              analytics.
            </p>

            <p>
              During my time at Cisco, I developed reusable
              Python automation solutions using pyATS and
              Genie, validated software features, investigated
              test failures and contributed to improving
              software quality and reliability.
            </p>

            <p>
              As a CCNA-certified professional and Cisco AI
              Tech Practitioner, I combine networking
              expertise with software engineering, test
              automation and AI-powered technologies to
              solve technical challenges.
            </p>

            <p>
              My personal projects demonstrate practical
              skills in Pytest, Selenium, Playwright, REST API
              testing, network automation, database validation,
              machine learning and CI/CD workflows.
            </p>

            <p>
              I am currently exploring opportunities in{' '}

              <span className="text-cyan-400 font-medium">
                SDET, Software Test & Automation Engineering,
                Network Engineering and Network Automation
                Engineering.
              </span>

            </p>

          </div>

          {/* Technical Expertise */}

          <div className="grid sm:grid-cols-2 gap-5">

            {expertise.map((item) => {

              const Icon = item.icon

              return (

                <div
                  key={item.title}
                  className="p-6 rounded-xl bg-[#101c2e] border border-slate-800 hover:border-cyan-400/60 transition-colors"
                >

                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-400 mb-5">

                    <Icon size={24} />

                  </div>

                  <h3 className="text-lg font-semibold text-white mb-3">

                    {item.title}

                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed">

                    {item.description}

                  </p>

                </div>

              )

            })}

          </div>

        </div>

      </div>

    </section>
  )
}

export default About