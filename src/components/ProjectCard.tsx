import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'

type ProjectCardProps = {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <Link
        to={project.href}
        className="project-image-link"
        aria-label={`View ${project.title} case study`}
      >
        <div className="project-image">
          <img
            src={project.image}
            alt={project.alt}
            loading="lazy"
            width={2400}
            height={1500}
          />
          <span className="project-year">{project.year}</span>
          <span className="project-open" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </Link>
      <div className="project-meta">
        <div>
          <h3>
            <Link to={project.href}>{project.title}</Link>
          </h3>
          <p>{project.subtitle}</p>
        </div>
        <span className="project-tag">{project.tag}</span>
      </div>
    </article>
  )
}
