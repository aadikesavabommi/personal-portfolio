import { useEffect, useRef, useState } from 'react'
import { Code2, ShieldCheck, Award } from 'lucide-react'

const statistics = [
  {
    icon: Code2,
    value: 6,
    label: 'Featured Projects',
    description: 'Personal and professional automation projects',
  },
  {
    icon: ShieldCheck,
    value: 887,
    label: 'Documented Test Cases',
    description: 'Across five automation projects',
  },
  {
    icon: Award,
    value: 2,
    label: 'Cisco Certifications',
    description: 'Professional credentials showcased',
  },
]

function Stats() {
  const sectionRef = useRef(null)

  const [counts, setCounts] = useState([0, 0, 0])

  useEffect(() => {

    let animationFrame
    let observer

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const finalValues = statistics.map(
      (statistic) => statistic.value
    )

    if (reducedMotion) {
      setCounts(finalValues)
      return
    }

    const startAnimation = () => {
      const duration = 1800
      const startTime = performance.now()

      const animate = (currentTime) => {
        const elapsed = currentTime - startTime

        const progress = Math.min(
          elapsed / duration,
          1
        )

        const easedProgress =
          1 - Math.pow(1 - progress, 3)

        setCounts(
          finalValues.map((value) =>
            Math.floor(value * easedProgress)
          )
        )

        if (progress < 1) {
          animationFrame =
            requestAnimationFrame(animate)
        }
      }

      animationFrame = requestAnimationFrame(animate)
    }

    if ('IntersectionObserver' in window) {

      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect()
            startAnimation()
          }
        },
        { threshold: 0.3 }
      )

      if (sectionRef.current) {
        observer.observe(sectionRef.current)
      }

    } else {
      startAnimation()
    }

    return () => {
      observer?.disconnect()

      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }

  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Professional achievements"
      className="py-10 px-6 bg-[#0c1626] border-y border-slate-800"
    >

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

        {statistics.map((statistic, index) => {

          const Icon = statistic.icon

          return (
            <div
              key={statistic.label}
              className="text-center p-5"
            >

              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400">
                  <Icon size={25} />
                </div>
              </div>

              <p
                aria-hidden="true"
                className="text-4xl md:text-5xl font-bold text-cyan-400 tabular-nums"
              >
                {counts[index]}
              </p>

              <span className="sr-only">
                {statistic.value}
              </span>

              <h3 className="text-lg font-semibold text-white mt-3">
                {statistic.label}
              </h3>

              <p className="text-slate-400 text-sm mt-2">
                {statistic.description}
              </p>

            </div>
          )
        })}

      </div>

    </section>
  )
}

export default Stats