import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'Smart Task Board',
    description: 'A Kanban-style task management app for organizing work efficiently with drag-and-drop boards.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://smart-task-board-nine.vercel.app/',
    number: '01',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>

        <div className="projects-grid">
          {projects.map(project => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ title, description, tags, url, number }) {
  return (
    <article className="project-card">
      <span className="project-num">{number}</span>

      <div className="project-body">
        <h3 className="project-title">{title}</h3>
        <p className="project-desc">{description}</p>

        <ul className="project-tags">
          {tags.map(t => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="project-link"
        aria-label={`View ${title}`}
      >
        <span>View Project</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </article>
  )
}
