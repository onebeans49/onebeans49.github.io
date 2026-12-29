import { FiGithub, FiArrowUpRight } from 'react-icons/fi'
import { SiHuggingface } from 'react-icons/si'

import type { ProjectLink } from '../data/projects'

import './ProjectLinks.css'

type ProjectLinksProps = {
  links?: ProjectLink[]
}

const linkConfig = {
  github: {
    label: 'GitHub',
    icon: FiGithub,
  },

  huggingface: {
    label: 'Hugging Face',
    icon: SiHuggingface,
  },

  spaces: {
    label: 'Spaces',
    icon: SiHuggingface,
  },
}

function ProjectLinks({ links }: ProjectLinksProps) {
  if (!links?.length) {
    return null
  }

  return (
    <div className="project-links">
      {links.map((link) => {
        const config = linkConfig[link.type]
        const Icon = config.icon

        return (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-external-link"
          >
            <Icon />

            <span>{config.label}</span>

            <FiArrowUpRight />
          </a>
        )
      })}
    </div>
  )
}

export default ProjectLinks