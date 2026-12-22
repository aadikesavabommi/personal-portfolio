import {
  Code2,
  ShieldCheck,
  Network,
  Database,
  Terminal,
  GitBranch
} from 'lucide-react'

const skillCategories = [
  {
    icon: Code2,
    title: 'Programming & Development',
    skills: [
      'Python',
      'Object-Oriented Programming',
      'SQL',
      'JSON',
      'YAML',
      'REST APIs',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Software Testing',
    skills: [
      'Pytest',
      'API Testing',
      'Functional Testing',
      'Regression Testing',
      'Data-Driven Testing',
      'JSON Schema Validation',
      'Test Automation',
      'Test Reporting',
    ],
  },
  {
    icon: Network,
    title: 'Networking & Automation',
    skills: [
      'CCNA',
      'TCP/IP',
      'Routing & Switching',
      'VLAN',
      'OSPF',
      'LAN / WAN',
      'Cisco IOS',
      'pyATS',
      'Genie',
      'Network Troubleshooting',
    ],
  },
  {
    icon: Database,
    title: 'Database & Data Testing',
    skills: [
      'SQL',
      'ETL Testing',
      'Database Testing',
      'Data Validation',
      'Data Reconciliation',
      'Pandas',
      'Power BI',
    ],
  },
  {
    icon: GitBranch,
    title: 'DevOps & Version Control',
    skills: [
      'Git',
      'GitHub',
      'GitHub Actions',
      'CI/CD',
      'Agile',
    ],
  },
  {
    icon: Terminal,
    title: 'Tools & Technologies',
    skills: [
      'Linux',
      'Windows',
      'VS Code',
      'Python Requests',
      'GitHub Copilot',
      'Generative AI',
      'Advanced Excel',
    ],
  },
]

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 bg-[#080f1e] scroll-mt-20"
    >

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="mb-12">

          <p className="text-cyan-400 text-sm font-semibold tracking-widest mb-4">
            TECHNICAL SKILLS
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            My Technical{' '}
            <span className="text-cyan-400">
              Toolkit.
            </span>
          </h2>

          <p className="text-slate-400 text-lg mt-5 max-w-3xl">
            Technologies and tools I use across software
            engineering, test automation, networking and
            data validation.
          </p>

        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {skillCategories.map((category) => {

            const Icon = category.icon

            return (
              <article
                key={category.title}
                className="p-7 bg-[#101c2e] border border-slate-800 rounded-xl hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300"
              >

                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 mb-5">
                  <Icon size={27} />
                </div>

                <h3 className="text-xl font-bold text-white mb-5">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-2">

                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-2 text-sm rounded-md bg-slate-800/70 border border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors"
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

export default Skills