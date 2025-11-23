"use client"

import { useEffect, useRef, useState } from "react"
import "./CircularProgress.css"

export default function CircularProgress({ percentage, size = 85 }) {
  const [animatedPercentage, setAnimatedPercentage] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const circleRef = useRef(null)

  const radius = 35
  const strokeWidth = 10
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (animatedPercentage / 100) * circumference

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true)
            let current = 0
            const duration = 1500 // 1.5 seconds for smooth animation
            const steps = 60
            const increment = percentage / steps
            const delay = duration / steps

            const timer = setInterval(() => {
              current += increment
              if (current >= percentage) {
                setAnimatedPercentage(percentage)
                clearInterval(timer)
              } else {
                setAnimatedPercentage(Math.floor(current))
              }
            }, delay)

            return () => clearInterval(timer)
          }
        })
      },
      { threshold: 0.5 },
    )

    if (circleRef.current) {
      observer.observe(circleRef.current)
    }

    return () => {
      if (circleRef.current) {
        observer.unobserve(circleRef.current)
      }
    }
  }, [percentage, hasAnimated])

  return (
    <div className="circular-progress" style={{ width: size, height: size }} ref={circleRef}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255, 192, 230, 0.15)" strokeWidth={strokeWidth} />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="url(#pinkGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-90 50 50)"
          style={{ transition: "stroke-dashoffset 0.5s ease-out" }}
        />
        <defs>
          <linearGradient id="pinkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffc0e3" />
            <stop offset="50%" stopColor="#ff8fcb" />
            <stop offset="100%" stopColor="#ff4d9e" />
          </linearGradient>
        </defs>
      </svg>
      <div className="progress-text">{animatedPercentage}%</div>
    </div>
  )
}
