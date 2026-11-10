import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CtaCard() {
  return (
    <article className="project-card project-cta-card">
      <Link
        to="/contact"
        className="project-cta-inner"
        aria-label="Start your project with Zenmind Technologies"
      >
        <div className="project-cta-content">
          <span className="eyebrow">YOUR NEXT MOVE</span>
          <h3>Have a project in mind?</h3>
          <p>Let’s build something clear, fast, and dependable together.</p>
          <span className="project-cta-button">
            Start your project <ArrowUpRight size={16} />
          </span>
        </div>
        <span className="project-open project-cta-open" aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      </Link>
      <div className="project-meta">
        <div>
          <h3>
            <Link to="/contact">Have a project in mind?</Link>
          </h3>
          <p>Tell us about your next move</p>
        </div>
        <span className="project-tag">Get a quote</span>
      </div>
    </article>
  )
}

