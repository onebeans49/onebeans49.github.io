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
          ← Back to Projects
        </Link>
      </>
    )
  }

  return (
    <>
      <Link to="/portfolio" className="portfolio-title">
        ← Back to Projects
      </Link>

      <h1 className="project-detail-title">
        {project.title}
      </h1>

      {project.period && (
        <p className="portfolio-period">
          Period: {project.period}
        </p>
      )}

      <section>
        <h2>Overview</h2>

        <p>{project.summary}</p>
      </section>
    </>
  )
}

export default ProjectDetail