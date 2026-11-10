import { useState } from 'react'
import CtaBand from '../components/CtaBand'
import CtaCard from '../components/CtaCard'
import PageIntro from '../components/PageIntro'
import PageMeta from '../components/PageMeta'
import ProjectCard from '../components/ProjectCard'
import { workCategories } from '../data/homeContent'
import { projects } from '../data/projects'

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<(typeof workCategories)[number]>('All')

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <>
      <PageMeta
        title="Selected Work"
        description="Explore case studies of websites, mobile apps, and web applications built by Zenmind Technologies."
      />

      <PageIntro
        kicker="SELECTED WORK"
        title={
          <>
            Thoughtfully built.<br />
            <em>Proven in production.</em>
          </>
        }
        copy="A collection of recent digital products, web applications, and websites crafted with focus, speed, and dependable engineering."
      />

      <section className="portfolio-section page-wrap section-pad">
        <div className="portfolio-toolbar">
          <span className="eyebrow">
            PROJECTS <span className="project-count">{String(filteredProjects.length).padStart(2, '0')}</span>
          </span>
          <div className="filter-list" role="group" aria-label="Filter projects by category">
            {workCategories.map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? 'filter-button active' : 'filter-button'}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map((project) => (
            <ProjectCard project={project} key={project.slug} />
          ))}
          {/* Sixth CTA Card: keeps the two-column grid balanced */}
          <CtaCard key="work-cta" />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
