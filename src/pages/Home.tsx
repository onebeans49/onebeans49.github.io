import { Link } from 'react-router'

import { experiences } from '../data/experience'
import { projects } from '../data/projects'
import { skills, education, certifications } from '../data/profile'

import './Home.css'

function Home() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  )

  return (
    <>
      <h1>Wonbin Choi — AI Engineer</h1>

      <p>
        에이비에이치와 지아이랩에서 연구원으로 근무하며
        AI 모델을 개발한 최원빈입니다.
      </p>

      <section>
        <h2>Experience</h2>

        <div className="experience-list">
          {experiences.map((experience) => (
            <article
              key={experience.id}
              className="experience-item"
            >
              <div className="experience-header">
                <h3>{experience.company}</h3>

                <span className="experience-period">
                  {experience.period}
                </span>
              </div>

              <p className="experience-position">
                {experience.position}
              </p>

              <ul className="experience-responsibilities">
                {experience.responsibilities.map((responsibility) => (
                  <li key={responsibility}>
                    {responsibility}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Projects</h2>

        <div className="project-list">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="project-item"
            >
              <h3>
                <Link
                  to={`/portfolio/${project.id}`}
                  className="project-title"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="project-summary">
                {project.summary}
              </p>
            </article>
          ))}
        </div>

        <Link
          to="/portfolio"
          className="view-all-projects"
        >
          View all projects →
        </Link>
      </section>

      <section>
        <h2>Technical Skills</h2>

        <div className="skill-list">
          {skills.map((skill) => (
            <div
              key={skill.category}
              className="skill-item"
            >
              <strong className="skill-category">
                {skill.category}
              </strong>

              <span className="skill-values">
                {skill.items.join(', ')}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Education</h2>

        <div className="education-list">
          {education.map((item) => (
            <article
              key={item.name}
              className="education-item"
            >
              <div className="education-header">
                <h3>{item.name}</h3>

                <span className="education-period">
                  {item.period}
                </span>
              </div>

              <p className="education-description">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Certifications</h2>

        <div className="certification-list">
          {certifications.map((certification) => (
            <div
              key={certification.name}
              className="certification-item"
            >
              <span className="certification-name">
                {certification.name}
              </span>

              <span className="certification-date">
                {certification.date}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Home