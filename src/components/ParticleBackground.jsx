import { useEffect, useRef } from 'react'

function ParticleBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let particles = []
    let animationFrame
    let width = 0
    let height = 0

    const mouse = {
      x: null,
      y: null,
    }

    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    // Create individual particles

    class Particle {
      constructor() {
        this.x = Math.random() * width
        this.y = Math.random() * height

        this.size = Math.random() * 1.8 + 0.8

        this.speedX = (Math.random() - 0.5) * 0.6
        this.speedY = (Math.random() - 0.5) * 0.6
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY

        if (this.x < 0 || this.x > width) {
          this.speedX *= -1
        }

        if (this.y < 0 || this.y > height) {
          this.speedY *= -1
        }

        this.x = Math.max(0, Math.min(width, this.x))
        this.y = Math.max(0, Math.min(height, this.y))
      }

      draw() {
        ctx.beginPath()

        ctx.arc(
          this.x,
          this.y,
          this.size,
          0,
          Math.PI * 2
        )

        ctx.fillStyle = 'rgba(34, 211, 238, 0.7)'
        ctx.fill()
      }
    }

    // Responsive canvas sizing

    const resizeCanvas = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight

      const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
      )

      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)

      ctx.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
      )

      const particleCount = width < 768 ? 30 : 70

      particles = Array.from(
        { length: particleCount },
        () => new Particle()
      )

      if (motionPreference.matches) {
        render()
      }
    }

    // Connect nearby particles

    const connectParticles = () => {
      const maxDistance = 130

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y

          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < maxDistance) {
            const opacity =
              (1 - distance / maxDistance) * 0.25

            ctx.beginPath()

            ctx.strokeStyle =
              `rgba(34, 211, 238, ${opacity})`

            ctx.lineWidth = 0.8

            ctx.moveTo(
              particles[i].x,
              particles[i].y
            )

            ctx.lineTo(
              particles[j].x,
              particles[j].y
            )

            ctx.stroke()
          }
        }
      }
    }

    // Connect nearby particles to the mouse

    const connectMouse = () => {
      if (
        mouse.x === null ||
        mouse.y === null ||
        motionPreference.matches
      ) {
        return
      }

      particles.forEach((particle) => {
        const dx = mouse.x - particle.x
        const dy = mouse.y - particle.y

        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 160) {
          ctx.beginPath()

          ctx.strokeStyle =
            `rgba(34, 211, 238, ${(1 - distance / 160) * 0.4})`

          ctx.lineWidth = 1

          ctx.moveTo(mouse.x, mouse.y)

          ctx.lineTo(
            particle.x,
            particle.y
          )

          ctx.stroke()
        }
      })
    }

    // Render the background

    function render() {
      ctx.clearRect(0, 0, width, height)

      particles.forEach((particle) => {
        if (!motionPreference.matches) {
          particle.update()
        }

        particle.draw()
      })

      connectParticles()
      connectMouse()
    }

    // Animation loop

    const animate = () => {
      render()

      if (!motionPreference.matches) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    // Mouse movement tracking

    const handleMouseMove = (event) => {
      if (event.pointerType === 'touch') return

      const rect = canvas.getBoundingClientRect()

      const x = event.clientX - rect.left
      const y = event.clientY - rect.top

      if (x >= 0 && x <= width && y >= 0 && y <= height) {
        mouse.x = x
        mouse.y = y
      } else {
        clearMouse()
      }
    }

    const clearMouse = () => {
      mouse.x = null
      mouse.y = null
    }

    // Respect reduced motion settings

    const handleMotionChange = () => {
      cancelAnimationFrame(animationFrame)
      animate()
    }

    resizeCanvas()
    animate()

    const observer = new ResizeObserver(resizeCanvas)

    observer.observe(canvas)

    window.addEventListener(
      'pointermove',
      handleMouseMove
    )

    document.addEventListener(
      'pointerleave',
      clearMouse
    )

    window.addEventListener(
      'blur',
      clearMouse
    )

    window.addEventListener(
      'scroll',
      clearMouse,
      { passive: true }
    )

    motionPreference.addEventListener(
      'change',
      handleMotionChange
    )

    // Cleanup

    return () => {
      cancelAnimationFrame(animationFrame)

      observer.disconnect()

      window.removeEventListener(
        'pointermove',
        handleMouseMove
      )

      document.removeEventListener(
        'pointerleave',
        clearMouse
      )

      window.removeEventListener(
        'blur',
        clearMouse
      )

      window.removeEventListener(
        'scroll',
        clearMouse
      )

      motionPreference.removeEventListener(
        'change',
        handleMotionChange
      )
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  )
}

export default ParticleBackground