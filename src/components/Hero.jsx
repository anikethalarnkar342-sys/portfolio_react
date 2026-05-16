import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const cursorRef = useRef(null)

  // Blinking cursor effect for the typewriter
  useEffect(() => {
    const el = cursorRef.current
    if (!el) return
    const id = setInterval(() => {
      el.style.opacity = el.style.opacity === '0' ? '1' : '0'
    }, 530)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="home" className="hero">
      {/* Decorative grid */}
      <div className="hero-grid" aria-hidden="true" />

      {/* Floating accent blobs */}
      <div className="blob blob-1" aria-hidden="true" />
      <div className="blob blob-2" aria-hidden="true" />

      <div className="hero-content container">
        <p className="hero-eyebrow">
          <span className="mono-tag">&lt;</span>
          aniket halarnkar
          <span className="mono-tag">/&gt;</span>
        </p>

        <h1 className="hero-title">
          Creative<br />
          Thinker<span ref={cursorRef} className="cursor">_</span>
          <br />
          <span className="hero-title-muted">& Student</span>
        </h1>

        <p className="hero-sub">
          Welcome to my academic and creative journey.
        </p>

        <div className="hero-cta">
          <a href="#projects" className="btn">View My Work</a>
          <a href="#contact" className="btn-ghost">Get In Touch</a>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  )
}
