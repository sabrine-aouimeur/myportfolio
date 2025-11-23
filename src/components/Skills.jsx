import CircularProgress from "./CircularProgress"
import "./Skills.css"

export default function Skills() {
  const frontendSkills = [
    {
      name: "HTML",
      percentage: 95,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
    { name: "CSS", percentage: 90, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    {
      name: "JavaScript",
      percentage: 90,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
      name: "React",
      percentage: 85,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "Tailwind CSS",
      percentage: 70,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
  ]

  const backendSkills = [
    { name: "PHP", percentage: 75, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
    {
      name: "Django",
      percentage: 70,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
    },
    {
      name: "Node.js",
      percentage: 90,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "Express.js",
      percentage: 78,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    },
  ]

  const databaseSkills = [
    {
      name: "SQL",
      percentage: 90,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    },
    {
      name: "Neo4j",
      percentage: 65,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/neo4j/neo4j-original.svg",
    },
    {
      name: "MongoDB",
      percentage: 95,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    },
  ]

  const aiCvSkills = [
    {
      name: "Python",
      percentage: 98,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
      name: "OpenCV",
      percentage: 75,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
    },
    {
      name: "TensorFlow",
      percentage: 72,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
    },
  ]

  const toolsSkills = [
    {
      name: "Figma",
      percentage: 85,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    },
    {
      name: "Photoshop",
      percentage: 80,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg",
    },
    {
      name: "GitHub",
      percentage: 90,
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    },
  ]

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <h2 className="section-title">Skills & Expertise</h2>
        <div className="skills-categories-grid">
          {/* Frontend Category */}
          <div className="skill-category-card">
            <h3 className="category-header">Frontend</h3>
            <div className="skills-circle-grid">
              {frontendSkills.map((skill, idx) => (
                <div key={idx} className="skill-item">
                  <CircularProgress percentage={skill.percentage} size={85} />
                  <img src={skill.icon || "/placeholder.svg"} alt={skill.name} className="skill-icon" />
                  <p className="skill-name">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Backend Category */}
          <div className="skill-category-card">
            <h3 className="category-header">Backend</h3>
            <div className="skills-circle-grid">
              {backendSkills.map((skill, idx) => (
                <div key={idx} className="skill-item">
                  <CircularProgress percentage={skill.percentage} size={85} />
                  <img src={skill.icon || "/placeholder.svg"} alt={skill.name} className="skill-icon" />
                  <p className="skill-name">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Database Category */}
          <div className="skill-category-card">
            <h3 className="category-header">Database</h3>
            <div className="skills-circle-grid">
              {databaseSkills.map((skill, idx) => (
                <div key={idx} className="skill-item">
                  <CircularProgress percentage={skill.percentage} size={85} />
                  <img src={skill.icon || "/placeholder.svg"} alt={skill.name} className="skill-icon" />
                  <p className="skill-name">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI & CV Category */}
          <div className="skill-category-card">
            <h3 className="category-header">AI & CV</h3>
            <div className="skills-circle-grid">
              {aiCvSkills.map((skill, idx) => (
                <div key={idx} className="skill-item">
                  <CircularProgress percentage={skill.percentage} size={85} />
                  <img src={skill.icon || "/placeholder.svg"} alt={skill.name} className="skill-icon" />
                  <p className="skill-name">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tools Category */}
          <div className="skill-category-card">
            <h3 className="category-header">Tools</h3>
            <div className="skills-circle-grid">
              {toolsSkills.map((skill, idx) => (
                <div key={idx} className="skill-item">
                  <CircularProgress percentage={skill.percentage} size={85} />
                  <img src={skill.icon || "/placeholder.svg"} alt={skill.name} className="skill-icon" />
                  <p className="skill-name">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
