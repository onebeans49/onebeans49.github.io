import { Link } from 'react-router'

import { projects } from '../data/projects'
import ProjectLinks from '../components/ProjectLinks'

import './Portfolio.css'

function Portfolio() {
  return (
    <>
      <h1>Projects</h1>

      <div className="portfolio-list">
        {projects.map((project) => (
          <article
            key={project.id}
            className="portfolio-item"
          >
            <div className="portfolio-item-header">
              <h2>
                <Link
                  to={`/portfolio/${project.id}`}
                  className="portfolio-title"
                >
                  {project.title}
                </Link>
              </h2>

              <ProjectLinks links={project.links} />
            </div>

            <p className="portfolio-summary">
              {project.summary}
            </p>

            {project.period && (
              <p className="portfolio-period">
                Period: {project.period}
              </p>
            )}
          </article>
        ))}
      </div>
    </>
  )
}

export default Portfolio