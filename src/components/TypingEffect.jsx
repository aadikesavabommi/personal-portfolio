import { useEffect, useState } from 'react'

const roles = [
  'SDET',
  'Software Test & Automation Engineer',
  'Network Automation Engineer',
  'Python Automation Developer',
]

function TypingEffect() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  const [reducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    if (reducedMotion) return

    const currentRole = roles[roleIndex]

    let delay = isDeleting ? 35 : 70

    if (!isDeleting && text === currentRole) {
      delay = 1800
    }

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentRole) {
        setIsDeleting(true)

      } else if (isDeleting && text === '') {
        setIsDeleting(false)
        setRoleIndex((previous) => (previous + 1) % roles.length)

      } else {
        setText(
          currentRole.substring(
            0,
            text.length + (isDeleting ? -1 : 1)
          )
        )
      }
    }, delay)

    return () => clearTimeout(timer)

  }, [text, isDeleting, roleIndex, reducedMotion])

  return (
    <div className="min-h-[56px] mt-4 text-lg md:text-xl font-semibold text-cyan-400">

      <span className="sr-only">
        Career focus: SDET, Software Test and Automation,
        Network Automation and Python Development.
      </span>

      <span aria-hidden="true">
        {reducedMotion ? roles[0] : text}

        {!reducedMotion && (
          <span className="typing-cursor ml-1">|</span>
        )}
      </span>

    </div>
  )
}

export default TypingEffect