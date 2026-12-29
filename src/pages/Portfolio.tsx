import { Link } from 'react-router'

import { projects } from '../data/projects'

import './Portfolio.css'

function Portfolio() {
  return (
    <>
      <h1>Portfolio</h1>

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

            <p className="portfolio-category">
              {project.category}
            </p>

            <p className="portfolio-summary">
              {project.summary}
            </p>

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
          </article>
        ))}
      </div>
    </>
  )
}

export default Portfolio