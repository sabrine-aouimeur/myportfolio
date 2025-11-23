import "./Education.css"

export default function Education() {
  const education = [
    {
      title: "Licence Informatique Académique",
      school: "USTHB",
      ribbon: "Completed",
    },
    {
      title: "Master Visual Computing",
      school: "USTHB",
      ribbon: "Current",
    },
  ]

  return (
    <section id="education" className="education">
      <div className="education-container">
        <h2 className="section-title">Education</h2>
        <div className="education-cards-horizontal">
          {education.map((edu, idx) => (
            <div key={idx} className="education-card-vertical">
              <div className={`ribbon ${edu.ribbon.toLowerCase()}`}>{edu.ribbon}</div>
              <div className="card-content">
                <h3>{edu.title}</h3>
                <p className="school-name">{edu.school}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
