import { Link, useParams } from 'react-router'

import { projects } from '../data/projects'

import './Portfolio.css'

function ProjectDetail() {
  const { projectId } = useParams()

  const project = projects.find(
    (project) => project.id === projectId
  )

  if (!project) {
    return (
      <>
        <h1>Project Not Found</h1>

        <p>해당 프로젝트를 찾을 수 없습니다.</p>

        <Link to="/portfolio" className="portfolio-title">
          ← Back to Portfolio
        </Link>
      </>
    )
  }

  return (
    <>
      <Link to="/portfolio" className="portfolio-title">
        ← Back to Portfolio
      </Link>

      <h1 className="project-detail-title">
        {project.title}
      </h1>

      <p className="portfolio-category">
        {project.category}
      </p>

      <section>
        <h2>Overview</h2>

        <p>{project.summary}</p>
      </section>

      <section>
        <h2>Tech Stack</h2>

        <div className="technology-list">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="technology-tag"
            >
              {technology}
            </span>
          ))}
        </div>
      </section>
    </>
  )
}

export default ProjectDetail