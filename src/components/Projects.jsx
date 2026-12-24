import { useState } from 'react'

import {
  Code2,
  Network,
  Database,
  Terminal,
  ShieldCheck,
  Check,
  ExternalLink,
  Bot,
  Briefcase,
  BrainCircuit,
} from 'lucide-react'

const github = 'https://github.com/aadikesavabommi'

const projects = [
  {
    icon: Bot,
    title: 'AI-Powered Test Automation Platform',
    category: 'AI & Automation',
    organization: 'Cisco HackAIthon',

    description:
      'AI-powered automation platform integrating intelligent test case generation, REST API validation, automated test execution and failure analysis.',

    features: [
      '196 automated test cases with a 100% pass rate',
      'Improved code coverage from 72% to 98%',
      '46-test smoke suite with 76.5% fewer initial test cases compared to the full regression suite',
      'Interactive Streamlit dashboard with 5 functional modules',
      'FastAPI integration for automated test execution and result retrieval',
    ],

    technologies: [
      'Python',
      'Cisco pyATS',
      'FastAPI',
      'Streamlit',
      'LLMs',
      'Generative AI',
      'REST APIs',
    ],

    result: '196 Tests | 98% Code Coverage',
    repository: 'ai-powered-test-automation',
  },

  {
    icon: Terminal,
    title: 'REST API Test Automation Framework',
    category: 'API Testing',

    description:
      'Reusable REST API testing framework for validating API functionality, response data and error handling.',

    features: [
      'CRUD operations and positive and negative testing',
      'Data-driven testing and JSON schema validation',
      'Reusable API client and logging',
      'HTML test reports and GitHub Actions CI/CD',
    ],

    technologies: [
      'Python',
      'Pytest',
      'Requests',
      'JSON Schema',
      'GitHub Actions',
    ],

    result: '15 Tests Passed',
    repository: 'python-api-test-automation',
  },

  {
    icon: Code2,
    title: 'Python Test Automation Framework',
    category: 'Software Testing',

    description:
      'Modular Python-based automation framework designed for scalable and maintainable software testing.',

    features: [
      '83 automated test cases',
      'JSON-driven and parameterized testing',
      'Smoke and regression test suites',
      'HTML reporting and CI/CD integration',
    ],

    technologies: [
      'Python',
      'Pytest',
      'JSON',
      'Linux',
      'GitHub Actions',
    ],

    result: '100% Code Coverage',
    repository: 'python-test-automation-framework',
  },

  {
    icon: ShieldCheck,
    title: 'Playwright UI Test Automation',
    category: 'UI Testing',

    description:
      'End-to-end e-commerce UI automation framework using Playwright and the Page Object Model design pattern.',

    features: [
      '71 automated test cases',
      'Page Object Model architecture',
      'Data-driven and cross-browser testing',
      'GitHub Actions CI/CD integration',
    ],

    technologies: [
      'Python',
      'Playwright',
      'Pytest',
      'POM',
      'GitHub Actions',
    ],

    result: '71 Test Cases',
    repository: 'playwright-ui-test-automation',
  },

  {
    icon: Network,
    title: 'Network Test Automation Framework',
    category: 'Network Automation',

    description:
      'Automated Cisco network testing and configuration validation framework for routers and switches.',

    features: [
      '522 network test cases',
      'Routing and switching validation',
      'Pre-check and post-check snapshots',
      'YAML-based testbed management',
    ],

    technologies: [
      'Python',
      'pyATS',
      'Genie',
      'Pytest',
      'YAML',
      'Cisco IOS',
    ],

    result: '522 Test Cases',
    repository: 'network-test-automation-framework',
  },

  {
    icon: Database,
    title: 'Database & ETL Test Automation',
    category: 'Data Testing',

    description:
      'Database and ETL automation framework for validating e-commerce data, business rules and data integrity.',

    features: [
      'Database validation using SQL',
      'ETL pipeline testing',
      'Business rule and data integrity validation',
      'Source-to-target reconciliation',
    ],

    technologies: [
      'Python',
      'SQL',
      'PostgreSQL',
      'Pytest',
      'Pandas',
    ],

    result: 'Data Quality Validation',
    repository: 'database-etl-test-automation',
  },

  {
    icon: BrainCircuit,
    title: 'Customer Review Sentiment Analysis',
    category: 'AI & Machine Learning',

    description:
      'An NLP-based machine learning application designed to analyze customer reviews and classify sentiments as positive, negative or neutral.',

    features: [
      'Natural language processing and text preprocessing',
      'Feature extraction from customer reviews',
      'Machine learning model training and evaluation',
      'Sentiment prediction and classification validation',
      'Interactive Streamlit application for sentiment analysis',
    ],

    technologies: [
      'Python',
      'NLP',
      'PyTorch',
      'Scikit-learn',
      'Streamlit',
      'Machine Learning',
      'Git',
    ],

    result: 'Sentiment Classification',
    repository: 'customer-review-sentiment-analysis',
  },
]

const categories = [
  'All',
  'AI & Automation',
  'API Testing',
  'Software Testing',
  'UI Testing',
  'Network Automation',
  'Data Testing',
  'AI & Machine Learning',
]

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        )

  return (
    <section
      id="projects"
      className="py-24 px-6 bg-[#0c1626] border-y border-slate-800 scroll-mt-20"
    >

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}

        <div className="mb-10">

          <p className="text-cyan-400 text-sm font-semibold tracking-widest mb-4">
            SELECTED PROJECTS
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Projects &{' '}
            <span className="text-cyan-400">
              Frameworks.
            </span>
          </h2>

          <p className="text-slate-400 text-lg mt-5 max-w-3xl">
            Hands-on projects demonstrating my skills in
            software testing, API validation, network
            automation, database testing, artificial
            intelligence and machine learning.
          </p>

        </div>

        {/* Project Filters */}

        <div className="flex flex-wrap gap-3 mb-10">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                activeCategory === category
                  ? 'bg-cyan-400 text-slate-950 border-cyan-400'
                  : 'bg-[#101c2e] text-slate-300 border-slate-700 hover:border-cyan-400 hover:text-cyan-400'
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Project Cards */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {filteredProjects.map((project) => {

            const Icon = project.icon

            return (
              <article
                key={project.title}
                className="group flex flex-col bg-[#101c2e] border border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-400/50 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(34,211,238,0.1)] transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >

                {/* Project Visual */}

                <div className="h-36 flex items-center justify-center bg-gradient-to-br from-[#153447] to-[#0b1728] border-b border-slate-800">

                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 group-hover:scale-110 transition-transform duration-300 motion-reduce:transition-none motion-reduce:group-hover:scale-100">

                    <Icon size={42} />

                  </div>

                </div>

                {/* Project Content */}

                <div className="p-6 flex flex-col flex-1">

                  <p className="text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
                    {project.category}
                  </p>

                  <h3 className="text-xl font-bold text-white mb-4">
                    {project.title}
                  </h3>

                  {/* Organization */}

                  {project.organization && (
                    <div className="flex items-center gap-2 text-cyan-400 text-sm font-medium mb-4">

                      <Briefcase size={16} />

                      {project.organization}

                    </div>
                  )}

                  {/* Description */}

                  <p className="text-slate-400 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Project Result */}

                  <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg px-3 py-2 mb-5 text-sm font-semibold">

                    <Check size={16} className="shrink-0" />

                    {project.result}

                  </div>

                  {/* Features */}

                  <ul className="space-y-3 mb-6">

                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-slate-300 text-sm"
                      >

                        <Check
                          size={15}
                          className="text-cyan-400 mt-1 shrink-0"
                        />

                        <span>{feature}</span>

                      </li>
                    ))}

                  </ul>

                  {/* Technology Stack */}

                  <div className="flex flex-wrap gap-2 mb-6 mt-auto">

                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="text-xs px-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-slate-300"
                      >
                        {technology}
                      </span>
                    ))}

                  </div>

                  {/* Repository Link */}

                  {project.repository ? (

                    <a
                      href={`${github}/${project.repository}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-3 rounded-lg border border-slate-700 text-cyan-400 font-medium hover:bg-cyan-400 hover:text-slate-950 transition-colors"
                    >

                      <Code2 size={18} />

                      View Repository

                      <ExternalLink size={15} />

                    </a>

                  ) : (

                    <div className="flex items-center justify-center gap-2 py-3 rounded-lg border border-slate-700 text-slate-400 text-sm">

                      <Briefcase size={18} />

                      Professional Project

                    </div>

                  )}

                </div>

              </article>
            )
          })}

        </div>

        {/* View All Repositories */}

        <div className="mt-12 text-center">

          <a
            href={`${github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-cyan-400 text-slate-950 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-300 transition-colors"
          >

            <Code2 size={20} />

            View All GitHub Repositories

          </a>

        </div>

      </div>

    </section>
  )
}

export default Projects