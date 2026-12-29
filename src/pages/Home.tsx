import { Link } from 'react-router'

import { experiences } from '../data/experience'
import { projects } from '../data/projects'
import { education, certifications } from '../data/profile'

import './Home.css'

function Home() {

  const featuredProjects = projects.filter(
    (project) => project.featured
  )

  return (
    <>
      <section className="about-section">
        <h1>About Me</h1>

        <p className="about-intro">
          안녕하세요. AI 엔지니어 최원빈입니다.
        </p>

        <p className="about-description">
          컴퓨터 비전, 자연어 처리, 제조 공정 데이터 분석 분야에서
          머신러닝·딥러닝 모델을 개발해 왔습니다.
        </p>

        <p className="about-description">
          데이터 구축과 전처리부터 모델 학습 및 검증,
          실시간 추론 최적화까지 경험했습니다.
          실제 운영 환경에서 마주하는 데이터 품질과 연산 자원의
          제약을 고려하여 AI 모델을 구현해왔습니다.
        </p>
      </section>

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
    </>
  )
}

export default Home