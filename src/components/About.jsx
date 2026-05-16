import './About.css'

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Git']

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className="about-grid">
          <div className="about-text">
            <p>
              I am a dedicated student focused on bridging the gap between design
              and technology. I enjoy solving complex problems through clean
              aesthetics and efficient code.
            </p>

            <div className="about-skills">
              <h3 className="skills-label">Skills</h3>
              <ul className="skills-list">
                {skills.map(skill => (
                  <li key={skill} className="skill-tag">{skill}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Avatar placeholder */}
          <div className="about-avatar">
            <div className="avatar-frame">
              <div className="avatar-initials">AH</div>
            </div>
            <div className="avatar-deco" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
