import { useEffect, useRef } from 'react'

import {
  X,
  Code2,
  ExternalLink,
  Check,
  Briefcase,
  Layers,
  ArrowDown,
  Target,
} from 'lucide-react'

const github = 'https://github.com/aadikesavabommi'

function ProjectModal({ project, onClose }) {

  const dialogRef = useRef(null)

  useEffect(() => {

    const dialog = dialogRef.current

    if (!project || !dialog) return

    const previousOverflow = document.body.style.overflow

    if (!dialog.open) {
      dialog.showModal()
    }

    document.body.style.overflow = 'hidden'

    return () => {

      if (dialog.open) {
        dialog.close()
      }

      document.body.style.overflow = previousOverflow

    }

  }, [project])

  if (!project) return null

  const Icon = project.icon

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-3xl max-h-[90dvh] p-0 overflow-y-auto rounded-2xl bg-[#101c2e] text-white border border-slate-700 shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >

      {/* Modal Header */}

      <div className="sticky top-0 z-10 bg-[#101c2e] border-b border-slate-700 px-5 md:px-8 py-5">

        <div className="flex items-start gap-4">

          <div className="w-14 h-14 shrink-0 rounded-xl flex items-center justify-center bg-cyan-400/10 border border-cyan-400/20 text-cyan-400">

            <Icon size={28} />

          </div>

          <div className="flex-1 min-w-0">

            <p className="text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">

              {project.category}

            </p>

            <h2
              id="project-modal-title"
              className="text-xl md:text-2xl font-bold text-white"
            >

              {project.title}

            </h2>

            {project.organization && (

              <div className="flex items-center gap-2 text-cyan-400 text-sm mt-3">

                <Briefcase size={15} />

                {project.organization}

              </div>

            )}

          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="shrink-0 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >

            <X size={24} />

          </button>

        </div>

      </div>

      {/* Modal Body */}

      <div className="p-5 md:p-8 space-y-8">

        {/* Project Overview */}

        <div>

          <h3 className="text-lg font-bold text-white mb-3">

            Project Overview

          </h3>

          <p className="text-slate-400 leading-relaxed">

            {project.overview || project.description}

          </p>

        </div>

        {/* Project Objectives */}

        {project.objective && (

          <div>

            <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-3">

              <Target size={20} className="text-cyan-400" />

              Project Objective

            </h3>

            <p className="text-slate-400 leading-relaxed">

              {project.objective}

            </p>

          </div>

        )}

        {/* Project Metrics */}

        {project.metrics?.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

            {project.metrics.map((metric) => (

              <div
                key={metric.label}
                className="bg-[#0b1424] border border-slate-700 rounded-xl p-5 text-center"
              >

                <p className="text-3xl font-bold text-cyan-400">

                  {metric.value}

                </p>

                <p className="text-slate-400 text-sm mt-2">

                  {metric.label}

                </p>

              </div>

            ))}

          </div>

        ) : project.result && (

          <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl p-4 font-semibold">

            <Check size={20} />

            {project.result}

          </div>

        )}

        {/* Technical Architecture */}

        {project.architecture?.length > 0 && (

          <div>

            <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-4">

              <Layers size={20} className="text-cyan-400" />

              Technical Architecture

            </h3>

            <div className="bg-[#0b1424] border border-slate-700 rounded-xl p-5 md:p-6">

              {project.architecture.map((step, index) => (

                <div key={`${step}-${index}`}>

                  <div className="bg-cyan-400/5 border border-cyan-400/20 rounded-lg px-4 py-3 text-center text-slate-200 font-medium">

                    {step}

                  </div>

                  {index < project.architecture.length - 1 && (

                    <div className="flex justify-center py-2">

                      <ArrowDown
                        size={22}
                        className="text-cyan-400"
                      />

                    </div>

                  )}

                </div>

              ))}

            </div>

          </div>

        )}

        {/* Features and Achievements */}

        <div>

          <h3 className="text-lg font-bold text-white mb-4">

            Key Features & Achievements

          </h3>

          <ul className="space-y-3">

            {project.features.map((feature) => (

              <li
                key={feature}
                className="flex items-start gap-3 text-slate-300 leading-relaxed"
              >

                <Check
                  size={17}
                  className="text-cyan-400 shrink-0 mt-1"
                />

                <span>{feature}</span>

              </li>

            ))}

          </ul>

        </div>

        {/* Technology Stack */}

        <div>

          <h3 className="text-lg font-bold text-white mb-4">

            Technology Stack

          </h3>

          <div className="flex flex-wrap gap-2">

            {project.technologies.map((technology) => (

              <span
                key={technology}
                className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-sm"
              >

                {technology}

              </span>

            ))}

          </div>

        </div>

      </div>

      {/* Modal Footer */}

      <div className="sticky bottom-0 bg-[#101c2e] border-t border-slate-700 px-5 md:px-8 py-5">

        <div className="flex flex-col sm:flex-row gap-3">

          {project.repository && (

            <a
              href={`${github}/${project.repository}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 bg-cyan-400 text-slate-950 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-300 transition-colors"
            >

              <Code2 size={20} />

              View GitHub Repository

              <ExternalLink size={16} />

            </a>

          )}

          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 rounded-lg border border-slate-600 text-slate-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors font-medium"
          >

            Close

          </button>

        </div>

      </div>

    </dialog>
  )
}

export default ProjectModal