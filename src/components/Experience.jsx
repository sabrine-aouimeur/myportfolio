"use client"

import { useContext } from "react"
import ThemeContext from "../context/ThemeContext.jsx"
import "./Experience.css"

export default function Experience() {
  const { themes } = useContext(ThemeContext)

  const experiences = [
    {
      year: "2023 - Present",
      title: "Senior AI Engineer",
      company: "TechCorp AI",
      description: "Leading AI/ML initiatives, building production ML systems, and mentoring junior engineers.",
    },
    {
      year: "2021 - 2023",
      title: "Full Stack Developer",
      company: "Digital Solutions Inc",
      description: "Developed scalable web applications using React and Node.js, increased performance by 40%.",
    },
    {
      year: "2019 - 2021",
      title: "Junior Developer",
      company: "StartupXYZ",
      description: "Built frontend interfaces and contributed to backend APIs, shipped 15+ features.",
    },
    {
      year: "2018",
      title: "Computer Science Degree",
      company: "University of Tech",
      description: "Specialized in AI/ML and web development, GPA 3.8/4.0",
    },
  ]

  return (
    <section id="experience" className="experience" style={{ "--surface": themes.surface }}>
      <div className="experience-container">
        <h2 className="section-title" style={{ color: themes.primary }}>
          Experience & Education
        </h2>
        <div className="timeline">
          {experiences.map((exp, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-marker" style={{ backgroundColor: themes.primary }} />
              <div className="timeline-content" style={{ borderLeftColor: themes.primary }}>
                <div className="timeline-year" style={{ color: themes.primary }}>
                  {exp.year}
                </div>
                <h3>{exp.title}</h3>
                <p className="timeline-company">{exp.company}</p>
                <p className="timeline-description">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
