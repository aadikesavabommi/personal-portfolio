import { useEffect, useState } from 'react'

function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {

    const updateProgress = () => {
      const scrollTop = window.scrollY

      const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight

      const percentage =
        scrollHeight > 0
          ? (scrollTop / scrollHeight) * 100
          : 0

      setProgress(
        Math.min(100, Math.max(0, percentage))
      )
    }

    window.addEventListener(
      'scroll',
      updateProgress,
      { passive: true }
    )

    window.addEventListener('resize', updateProgress)

    updateProgress()

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }

  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[100] h-[3px] bg-cyan-400 shadow-[0_0_12px_#22d3ee] pointer-events-none"
      style={{ width: `${progress}%` }}
    />
  )
}

export default ScrollProgress