"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import "./Hero.css"

export default function Hero() {
  const containerRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const descRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()

    tl.from(titleRef.current, {
      duration: 1,
      opacity: 0,
      y: 40,
      ease: "power3.out",
    })

    tl.from(
      subtitleRef.current,
      {
        duration: 0.8,
        opacity: 0,
        y: 30,
        ease: "power3.out",
      },
      "-=0.6",
    )

    tl.from(
      descRef.current,
      {
        duration: 0.8,
        opacity: 0,
        y: 20,
        ease: "power3.out",
      },
      "-=0.5",
    )

    tl.from(
      buttonRef.current,
      {
        duration: 0.6,
        opacity: 0,
        scale: 0.9,
        ease: "back.out",
      },
      "-=0.4",
    )

    // Particle animations
    const particles = containerRef.current?.querySelectorAll(".particle")
    particles?.forEach((particle, index) => {
      gsap.to(particle, {
        duration: gsap.utils.random(4, 6),
        y: gsap.utils.random(-80, 80),
        x: gsap.utils.random(-50, 50),
        opacity: gsap.utils.random(0.3, 0.8),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 0.08,
      })
    })
  }, [])

  return (
    <section id="home" className="hero" ref={containerRef}>
      {/* Soft particles */}
      {[...Array(15)].map((_, i) => (
        <div key={i} className="particle" />
      ))}

      <div className="hero-content">
        <div className="hero-pill">Hello, I'm</div>
        <h1 ref={titleRef} className="hero-title">
          Sabrine Fatma
        </h1>
        <h2 ref={subtitleRef} className="hero-subtitle">
          Full-Stack Developer & Visual Computing Student
        </h2>
        <p ref={descRef} className="hero-description">
          I build elegant, animated digital experiences using modern web technologies and strong computer science
          foundations.
        </p>
        <div ref={buttonRef} className="hero-buttons">
          <button className="btn btn-primary">Explore My Work →</button>
        </div>
      </div>

      {/* Decorative shapes */}
      <div className="hero-decoration"></div>
    </section>
  )
}
