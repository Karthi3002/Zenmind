import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import CtaBand from '../components/CtaBand'
import PageMeta from '../components/PageMeta'
import { projects } from '../data/projects'
import NotFoundPage from './NotFoundPage'

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return <NotFoundPage />
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    headline: project.h1,
    description: project.metaDescription,
    image: `https://zenmindtechnologies.com${project.image}`,
    author: {
      '@type': 'Organization',
      name: 'Zenmind Technologies',
      url: 'https://zenmindtechnologies.com',
    },
    genre: project.tag,
    url: `https://zenmindtechnologies.com/portfolio/${project.slug}`,
    mainEntityOfPage: `https://zenmindtechnologies.com/portfolio/${project.slug}`,
  }

  return (
    <>
      <PageMeta
        title={project.seoTitle}
        description={project.metaDescription}
        jsonLd={jsonLd}
      />

      <article className="case-study-page">
        {/* Header / Intro */}
        <header className="case-study-header page-wrap">
          <div className="case-study-breadcrumbs">
            <Link to="/work" className="text-link">
              <ArrowLeft size={14} /> Back to selected work
            </Link>
          </div>

          <div className="case-study-title-block">
            <div className="case-study-meta-tags">
              <span className="eyebrow">{project.tag}</span>
              <span className="case-study-year">{project.year}</span>
            </div>
            <h1>{project.h1}</h1>
          </div>
        </header>

        {/* Hero Image */}
        <section className="case-study-hero-image-wrap page-wrap">
          <div className="case-study-hero-image">
            <img
              src={project.image}
              alt={project.alt}
              loading="lazy"
              width={2400}
              height={1350}
            />
          </div>
        </section>

        {/* Narrative / Content Body */}
        <section className="case-study-body page-wrap section-pad">
          <div className="case-study-grid">
            <div className="case-study-main">
              {/* Overview */}
              <section className="case-study-section">
                <h2>Overview</h2>
                <p>{project.overview}</p>
              </section>

              {/* Challenge */}
              <section className="case-study-section">
                <h2>Challenge</h2>
                <p>{project.challenge}</p>
              </section>

              {/* Solution */}
              <section className="case-study-section">
                <h2>Solution</h2>
                <p>{project.solution}</p>
              </section>

              {/* Key Features */}
              <section className="case-study-section">
                <h2>Key features</h2>
                <ul className="case-study-features">
                  {project.keyFeatures.map((feature) => (
                    <li key={feature}>
                      <span className="feature-bullet" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Sidebar with Actions & Related Service */}
            <aside className="case-study-sidebar">
              <div className="case-study-card">
                <span className="eyebrow">LIVE PROJECT</span>
                <h3>Experience the work</h3>
                <p>Explore the live application or site in action.</p>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-dark case-study-live-btn"
                >
                  Visit live project <ExternalLink size={15} />
                </a>
              </div>

              <div className="case-study-card">
                <span className="eyebrow">RELATED CAPABILITY</span>
                <h3>{project.relatedService.title}</h3>
                <p>Learn how our {project.relatedService.title.toLowerCase()} service can help your business.</p>
                <Link
                  to={`/services/${project.relatedService.slug}`}
                  className="text-link"
                >
                  Explore {project.relatedService.title} <ArrowRight size={14} />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* Final CTA */}
        <CtaBand />
      </article>
    </>
  )
}

