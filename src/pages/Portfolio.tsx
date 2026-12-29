import { Link } from 'react-router'

import { projects } from '../data/projects'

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
            <h2>
              <Link
                to={`/portfolio/${project.id}`}
                className="portfolio-title"
              >
                {project.title}
              </Link>
            </h2>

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