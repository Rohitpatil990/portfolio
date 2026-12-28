import { ArrowUpRight } from 'lucide-react'
import { education, profile, skillCategories } from '../data/portfolio'

export function AboutSection() {
  return (
    <section
      id="about"
      className="about-section"
      data-page-section
      aria-labelledby="about-heading"
    >
      <div className="section-shell about-grid">
        <div className="about-left">
          <h2 id="about-heading" className="section-title">
            About
          </h2>
          <p className="about-statement">
            Third-year Electronics &amp; Computer Science student focused on backend reliability, data consistency, and clean Java APIs.
          </p>
          <div className="edu-compact">
            {education.map((edu) => (
              <div key={edu.qualification} className="edu-compact-row">
                <span className="edu-period">{edu.period}</span>
                <div>
                  <strong>{edu.qualification}</strong>
                  <p>{edu.institution} · {edu.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="about-links-row">
            <a className="section-cta-link" href={profile.social.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a className="section-cta-link" href={profile.social.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a className="section-cta-link" href={profile.social.leetcode} target="_blank" rel="noreferrer">
              LeetCode <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a className="section-cta-link" href={profile.resumeUrl} target="_blank" rel="noreferrer">
              Resume PDF <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="skills-soft-panel">
          <span className="eyebrow">TECHNICAL SKILLS</span>
          <div className="skills-rows">
            {skillCategories.map((cat) => (
              <div key={cat.title} className="skill-row">
                <h3>{cat.title}</h3>
                <p>{cat.items.join(' · ')}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
