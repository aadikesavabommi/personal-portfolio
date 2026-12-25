import { useState } from 'react'
import ProjectModal from './ProjectModal'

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
  Eye,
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

    overview:
      'An AI-powered test automation platform developed as part of Cisco HackAIthon to streamline software testing through intelligent test generation, automated execution, API validation and failure analysis.',

    objective:
      'Improve test coverage, reduce manual testing effort and accelerate software validation using AI-powered automation workflows.',

    metrics: [
      { value: '196', label: 'Automated Test Cases' },
      { value: '98%', label: 'Code Coverage' },
      { value: '100%', label: 'Test Pass Rate' },
    ],

    architecture: [
      'User Input & Streamlit Dashboard',
      'FastAPI Backend Services',
      'AI-Powered Test Generation',
      'Python & Cisco pyATS Test Execution',
      'Test Results, Logs & Failure Analysis',
    ],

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

    overview:
      'A Python-based REST API automation framework built using Pytest and Requests to validate API endpoints, response structures, HTTP status codes and error-handling scenarios.',

    objective:
      'Develop a reusable and maintainable framework for automated API validation and continuous testing.',

    architecture: [
      'JSON Test Data & Configuration',
      'Pytest Test Cases',
      'Reusable Requests API Client',
      'REST API Endpoints',
      'Response & JSON Schema Validation',
      'HTML Reports & GitHub Actions',
    ],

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

    overview:
      'A reusable software test automation framework using Python and Pytest, incorporating modular test utilities, fixtures, assertions, parameterization and automated reporting.',

    objective:
      'Improve software testing reliability, maintainability and regression test coverage through reusable automation components.',

    metrics: [
      { value: '83', label: 'Automated Test Cases' },
      { value: '100%', label: 'Code Coverage' },
    ],

    architecture: [
      'JSON Test Data',
      'Pytest Fixtures & Configuration',
      'Reusable Test Utilities',
      'Smoke & Regression Test Suites',
      'Execution Results & Coverage Reports',
      'GitHub Actions CI/CD',
    ],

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

    overview:
      'An end-to-end browser automation framework developed to validate e-commerce application functionality using Playwright, Python and reusable Page Object Model components.',

    objective:
      'Automate critical user workflows and improve UI regression testing through maintainable, data-driven browser tests.',

    architecture: [
      'Test Data & Browser Configuration',
      'Pytest Test Cases',
      'Page Object Model',
      'Playwright Browser Automation',
      'UI Assertions & Validation',
      'Test Results & CI/CD',
    ],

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

    overview:
      'A network automation framework designed to validate Cisco network devices, interface status, routing protocols, switching functionality and network configuration changes using Python, pyATS and Genie.',

    objective:
      'Reduce manual network validation effort and improve the reliability of network infrastructure through automated testing and configuration checks.',

    architecture: [
      'YAML-Based Network Testbed',
      'Cisco pyATS Device Connectivity',
      'Cisco IOS Routers & Switches',
      'Genie Parsing & Network State Validation',
      'Pre-Check & Post-Check Comparison',
      'Test Execution Reports',
    ],

    features: [
      '522 network test cases',
      'Routing and switching validation',
      'Pre-check and post-check snapshots',
      'YAML-based testbed management',
      'Network configuration and connectivity validation',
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

    overview:
      'A database and ETL testing framework developed to validate data transformations, database records, business rules and source-to-target consistency using Python and SQL.',

    objective:
      'Improve data quality and reliability by automating database validation, reconciliation and ETL testing workflows.',

    architecture: [
      'Source Data',
      'ETL Processing & Transformations',
      'PostgreSQL Database',
      'Python & SQL Validation',
      'Business Rules & Data Reconciliation',
      'Data Quality Test Results',
    ],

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

    overview:
      'A natural language processing application that analyzes customer feedback using machine learning techniques and provides sentiment predictions through an interactive Streamlit interface.',

    objective:
      'Automate customer feedback classification and demonstrate practical NLP, machine learning and prediction validation workflows.',

    architecture: [
      'Customer Review Text',
      'Text Preprocessing',
      'Feature Extraction',
      'Trained Machine Learning Model',
      'Sentiment Classification',
      'Streamlit Dashboard',
    ],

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

  // Portfolio End-to-End Test Automation Framework

  {
    icon: ShieldCheck,
    title: 'Portfolio End-to-End Test Automation Framework',
    category: 'End-to-End Testing',

    description:
      'End-to-end regression testing framework for my React portfolio using Playwright, JavaScript, Page Object Model and GitHub Actions.',

    overview:
      'A browser automation framework that validates the portfolio’s navigation, interactive chatbot, contact form, project filters and modals, responsive layouts and accessibility. The initial full regression suite passed locally on Windows and in GitHub Actions on Linux.',

    objective:
      'Build a maintainable regression suite that catches functional and accessibility defects and provides automated feedback whenever the portfolio code changes.',

    metrics: [
      { value: '67', label: 'Unique Test Cases' },
      { value: '332', label: 'Passed Executions' },
      { value: '100%', label: 'Executed Test Pass Rate' },
    ],

    architecture: [
      'GitHub Actions & Local Test Runner',
      'Vite Production Build & Preview',
      'Playwright Test Runner & Configuration',
      'Page Object Model & Reusable Fixtures',
      'Browser Automation & Mocked API Responses',
      'Assertions, Axe Scans & HTML Reports',
    ],

    features: [
      'Initial regression baseline: 332 passed, 0 failed and 3 intentionally skipped out of 335 scheduled executions',
      'Seven suites covering smoke, navigation, chatbot, contact, project functionality, responsive layout and accessibility',
      'Chromium, Firefox and WebKit plus Chrome and Safari mobile emulation',
      'Page Object Model, reusable fixtures and data-driven test cases',
      'Mocked Formspree responses for success, errors and network failures without sending real emails',
      'GitHub Actions CI with HTML reports and failure diagnostics; initial Linux run verified on 25 December 2026',
    ],

    technologies: [
      'JavaScript',
      'Playwright',
      'Node.js',
      'Axe-core',
      'POM',
      'API Mocking',
      'GitHub Actions',
    ],

    result: '332 Passed | 0 Failed (Initial CI Run)',
    repository: 'personal-portfolio',
    ciUrl:
      'https://github.com/aadikesavabommi/personal-portfolio/actions',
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
  'End-to-End Testing',
]

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const [selectedProject, setSelectedProject] = useState(null)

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

                  {/* Project Action Buttons */}

                  <div className="flex flex-col gap-3">

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-haspopup="dialog"
                      className="flex items-center justify-center gap-2 py-3 rounded-lg bg-cyan-400 text-slate-950 font-semibold hover:bg-cyan-300 transition-colors cursor-pointer"
                    >

                      <Eye size={19} />

                      View Details

                    </button>

                    {/* GitHub Repository */}

                    {project.repository && (

                      <a
                        href={`${github}/${project.repository}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 py-3 rounded-lg border border-slate-700 text-cyan-400 font-medium hover:border-cyan-400 hover:bg-cyan-400/10 transition-colors"
                      >

                        <Code2 size={18} />

                        View Repository

                        <ExternalLink size={15} />

                      </a>

                    )}

                    {/* GitHub Actions CI Results */}

                    {project.ciUrl && (

                      <a
                        href={project.ciUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 py-3 rounded-lg border border-slate-700 text-cyan-400 font-medium hover:border-cyan-400 hover:bg-cyan-400/10 transition-colors"
                      >

                        <ShieldCheck
                          size={18}
                          aria-hidden="true"
                        />

                        View CI Results

                        <ExternalLink
                          size={15}
                          aria-hidden="true"
                        />

                      </a>

                    )}

                  </div>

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

      {/* Project Details Modal */}

      {selectedProject && (

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      )}

    </section>
  )
}

export default Projects