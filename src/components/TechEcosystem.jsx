import {
  Code2,
  FlaskConical,
  Network,
  MonitorCheck,
  Globe,
  Server,
  Router,
  Terminal,
  GitBranch,
  RefreshCw,
  Database,
  FileCode,
  Bot,
  Workflow,
  ShieldCheck,
} from 'lucide-react'

const technologies = [
  {
    name: 'Python',
    icon: Code2,
    color: '#60a5fa',
  },
  {
    name: 'Pytest',
    icon: FlaskConical,
    color: '#facc15',
  },
  {
    name: 'pyATS & Genie',
    icon: Workflow,
    color: '#22d3ee',
  },
  {
    name: 'Selenium',
    icon: MonitorCheck,
    color: '#4ade80',
  },
  {
    name: 'Playwright',
    icon: Globe,
    color: '#4ade80',
  },
  {
    name: 'REST APIs',
    icon: Server,
    color: '#c084fc',
  },
  {
    name: 'TCP/IP',
    icon: Network,
    color: '#38bdf8',
  },
  {
    name: 'Routing & Switching',
    icon: Router,
    color: '#22d3ee',
  },
  {
    name: 'Cisco IOS',
    icon: ShieldCheck,
    color: '#60a5fa',
  },
  {
    name: 'Linux',
    icon: Terminal,
    color: '#facc15',
  },
  {
    name: 'Git & GitHub',
    icon: GitBranch,
    color: '#fb923c',
  },
  {
    name: 'Jenkins & CI/CD',
    icon: RefreshCw,
    color: '#f87171',
  },
  {
    name: 'SQL',
    icon: Database,
    color: '#60a5fa',
  },
  {
    name: 'JSON & YAML',
    icon: FileCode,
    color: '#fbbf24',
  },
  {
    name: 'GitHub Copilot',
    icon: Bot,
    color: '#c084fc',
  },
]

function TechEcosystem() {
  return (
    <div className="tech-ecosystem relative w-full">

      <div className="text-center mb-8">

        <h2 className="text-2xl md:text-3xl font-bold text-white">
          My Technical{' '}
          <span className="text-cyan-400">
            Ecosystem.
          </span>
        </h2>

      </div>

      <div className="grid grid-cols-2 min-[360px]:grid-cols-3 gap-4 md:gap-5">

        {technologies.map((technology, index) => {
          const Icon = technology.icon

          return (
            <div
              key={technology.name}
              className="tech-card rounded-xl border border-slate-700 bg-[#101c2e] p-4 md:p-5 flex flex-col items-center justify-center text-center"
              style={{
                '--tech-color': technology.color,
                '--tech-delay': `${index * 0.15}s`,
              }}
            >

              <div
                className="tech-icon w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center mb-3"
                style={{
                  color: technology.color,
                  backgroundColor: `${technology.color}15`,
                }}
              >
                <Icon size={28} aria-hidden="true" />
              </div>

              <h3 className="text-xs md:text-sm font-semibold text-slate-200">
                {technology.name}
              </h3>

            </div>
          )
        })}

      </div>

    </div>
  )
}

export default TechEcosystem