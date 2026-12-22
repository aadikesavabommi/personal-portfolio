import { useEffect } from 'react'

function ScrollReveal() {
  useEffect(() => {

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion || !('IntersectionObserver' in window)) {
      return
    }

    const sections = document.querySelectorAll(
      'section[id]:not(#home)'
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible')
            observer.unobserve(entry.target)
          }

        })
      },
      {
        threshold: 0.05,
      }
    )

    sections.forEach((section) => {
      section.classList.add('reveal-section')
      observer.observe(section)
    })

    return () => {
      observer.disconnect()

      sections.forEach((section) => {
        section.classList.remove(
          'reveal-section',
          'reveal-visible'
        )
      })
    }

  }, [])

  return null
}

export default ScrollReveal