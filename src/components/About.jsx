import "./About.css"

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content-simple">
          <div className="about-text-direct">
            <p>
              I'm <span className="highlight">Sabrine Fatma</span>, a Master's student in Visual Computing at USTHB.
            </p>
            <p>
              I am a passionate front-end and intermediate full-stack developer. I love building elegant interfaces,
              learning new technologies, and creating meaningful digital experiences.
            </p>
            <p>I'm also interested in UI/UX design.</p>
            <p>
              I enjoy problem-solving and creating solutions for real-world issues. I'm deeply interested in{" "}
              <span className="highlight">Artificial Intelligence</span>, especially{" "}
              <span className="highlight">Computer Vision</span>.
            </p>
            <p>My goal is to keep learning, improving, and having fun while building creative and useful projects.</p>
          </div>
          <div className="about-image">
            <img src="/images/avatar.jpg" alt="Sabrine Fatma" />
          </div>
        </div>
      </div>
    </section>
  )
}
