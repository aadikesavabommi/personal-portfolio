import { Briefcase, Calendar, MapPin, Check } from 'lucide-react'

const experiences = [
  {
    role: 'Software Engineer - Test & Automation',
    company: 'Cisco Systems',
    period: 'Aug 2025 - Aug 2026',
    location: 'Bengaluru, India',

    responsibilities: [
      'Developed and maintained Python-based automation solutions using pyATS for software testing and feature validation.',
      'Designed reusable test scripts and automation components to improve software quality and reliability.',
      'Analyzed test failures, application logs and software behavior to troubleshoot technical issues.',
      'Applied object-oriented programming principles to build maintainable automation code.',
      'Collaborated with cross-functional development teams to validate features and resolve defects.',
      'Leveraged GitHub Copilot and Generative AI to support software development and automation.',
    ],

    skills: [
      'Python',
      'pyATS',
      'Test Automation',
      'OOP',
      'Linux',
      'Debugging',
      'GitHub Copilot',
    ],
  },

  {
    role: 'Data Scientist Intern',
    company: 'AiVariant',
    period: 'Mar 2025 - Jun 2025',
    location: 'Remote',

    responsibilities: [
      'Processed, cleaned, and transformed 2M+ records using Python, Pandas, and SQL to ensure data accuracy and consistency.',
      'Automated ETL workflows and implemented data validation, quality checks, and error handling to improve efficiency and reliability.',
      'Collaborated with cross-functional teams to understand requirements, troubleshoot data issues, and deliver data-driven solutions.',
    ],

    skills: [
      'Python',
      'SQL',
      'Pandas',
      'NumPy',
      'Machine Learning',
      'NLP',
      'Scikit-learn',
      'Feature Engineering',
      'Model Evaluation',
      'EDA',
      'ETL',
      'Data Preprocessing',
      'Data Validation',
      'Data Quality',
      'Data Visualization',
    ],
  },
]

function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-6 bg-[#0c1626] border-y border-slate-800 scroll-mt-20"
    >

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}

        <div className="mb-14">

          <p className="text-cyan-400 text-sm font-semibold tracking-widest mb-4">
            PROFESSIONAL EXPERIENCE
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">

            My Career{' '}

            <span className="text-cyan-400">
              Journey.
            </span>

          </h2>

        </div>

        {/* Experience Timeline */}

        <div className="relative border-l-2 border-slate-700 ml-3 md:ml-6 space-y-10">

          {experiences.map((experience) => (

            <div
              key={experience.role}
              className="relative pl-7 md:pl-12"
            >

              {/* Timeline Marker */}

              <div className="absolute -left-[10px] top-8 w-[18px] h-[18px] bg-cyan-400 border-4 border-[#0c1626] rounded-full" />

              {/* Experience Card */}

              <article className="bg-[#101c2e] border border-slate-800 rounded-2xl p-6 md:p-8 hover:border-cyan-400/40 transition-colors">

                {/* Role & Company */}

                <div className="flex items-start gap-4">

                  <div className="w-12 h-12 shrink-0 flex items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">

                    <Briefcase size={24} />

                  </div>

                  <div>

                    <h3 className="text-xl md:text-2xl font-bold text-white">

                      {experience.role}

                    </h3>

                    <p className="text-cyan-400 mt-2 font-semibold">

                      {experience.company}

                    </p>

                  </div>

                </div>

                {/* Date and Location */}

                <div className="flex flex-wrap gap-5 mt-5 text-sm text-slate-400">

                  {experience.period && (

                    <span className="flex items-center gap-2">

                      <Calendar size={16} />

                      {experience.period}

                    </span>

                  )}

                  <span className="flex items-center gap-2">

                    <MapPin size={16} />

                    {experience.location}

                  </span>

                </div>

                {/* Responsibilities */}

                <ul className="space-y-4 mt-7">

                  {experience.responsibilities.map((point) => (

                    <li
                      key={point}
                      className="flex items-start gap-3 text-slate-300 leading-relaxed"
                    >

                      <Check
                        size={18}
                        className="text-cyan-400 mt-1 shrink-0"
                      />

                      <span>{point}</span>

                    </li>

                  ))}

                </ul>

                {/* Technical Skills */}

                <div className="flex flex-wrap gap-2 mt-7">

                  {experience.skills.map((skill) => (

                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm rounded-md bg-cyan-400/10 border border-cyan-400/20 text-cyan-300"
                    >

                      {skill}

                    </span>

                  ))}

                </div>

              </article>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Experience