"use client"

import { useState } from "react"
import "./Projects.css"

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: "ICT Knowledge Graph System",
      description:
        "Frontend + Backend + Neo4j Graph Database. Used graph algorithms (DFS, BFS, others), visual graph exploration, and user interaction.",
      tech: ["Neo4j", "React", "Node.js", "Graph Algorithms"],
      image: "/images/projects/neo4j-1.png",
    },
    {
      id: 2,
      title: "Rush Hour Puzzle Solver",
      description:
        "AI agent solves the Rush Hour puzzle automatically. State exploration, heuristic decision making, visual representation.",
      tech: ["Python", "AI", "Heuristics", "Algorithms"],
      image: "/images/projects/rush-hour.png",
    },
    {
      id: 3,
      title: "Pink October Website",
      description: "Awareness platform for women with community-style design. UI/UX Design + Frontend implementation.",
      tech: ["React", "UI/UX Design", "Community Platform"],
      image: "/images/projects/pik-october.png",
    },
    {
      id: 4,
      title: "Jidni - Kid Safety Tracker",
      description: "Mobile UI designed in Figma. Bracelet tracking concept with safety-focused interactions.",
      tech: ["Figma", "UI/UX Design", "Mobile Design"],
      image: "/images/projects/jidni-tracker.png",
    },
    {
      id: 5,
      title: "To-Do App",
      description: "Simple and clean task management application built with React.js and CSS.",
      tech: ["React", "CSS"],
      image: "/images/projects/todo-list.png",
    },
  ]

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.image || "/placeholder.svg"} alt={project.title} />
              </div>
              <div className="project-content">
                <h3 className="bold-dark-pink">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)}>
              ✕
            </button>
            <div className="modal-image">
              <img src={selectedProject.image || "/placeholder.svg"} alt={selectedProject.title} />
            </div>
            <h2>{selectedProject.title}</h2>
            <p>{selectedProject.description}</p>
            <div className="modal-tech">
              {selectedProject.tech.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
