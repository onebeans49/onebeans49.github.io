import { Link, useParams } from 'react-router'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import { projects } from '../data/projects'

import './Portfolio.css'
import './ProjectDetail.css'

const markdownFiles = import.meta.glob<string>(
  '../content/projects/*.md',
  {
    query: '?raw',
    import: 'default',
    eager: true,
  }
)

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

  const markdownPath = `../content/projects/${project.id}.md`

  const markdownContent = markdownFiles[markdownPath]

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

      <article className="markdown-content">
        {markdownContent?.trim() ? (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {markdownContent}
          </ReactMarkdown>
        ) : (
          <>
            <h2>Overview</h2>
            <p>{project.summary}</p>
          </>
        )}
      </article>
    </>
  )
}

export default ProjectDetail