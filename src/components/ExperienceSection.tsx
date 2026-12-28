import { ArrowUpRight } from 'lucide-react'
import { experience } from '../data/portfolio'

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="exp-section"
      data-page-section
      aria-labelledby="experience-heading"
    >
      <div className="section-shell">
        <h2 id="experience-heading" className="exp-centered-title">
          Experience
        </h2>

        <div className="spine-timeline">
          {experience.map((entry, idx) => {
            const alignRight = idx % 2 === 0
            return (
              <article
                key={entry.organisation}
                className={`spine-row${alignRight ? ' is-right' : ' is-left'}`}
              >
                <div className={`spine-col spine-col--left${alignRight ? ' spine-date-col' : ' spine-info-col'}`}>
                  {alignRight ? (
                    <div className="spine-date-block">
                      <span className="eyebrow">TIMELINE</span>
                      <p>{entry.period}</p>
                    </div>
                  ) : (
                    <div className="spine-info-block">
                      <h3>{entry.role}</h3>
                      <p className="spine-org">{entry.organisation}</p>
                      <p className="spine-summary">{entry.summary}</p>
                      {entry.links && (
                        <div className="spine-links">
                          {entry.links.map((link) => (
                            <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                              <span className={`pr-dot pr-dot--${link.status}`} />
                              {link.label} <ArrowUpRight size={11} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="spine-axis" aria-hidden="true">
                  <span className="spine-node" />
                </div>

                <div className={`spine-col spine-col--right${alignRight ? ' spine-info-col' : ' spine-date-col'}`}>
                  {alignRight ? (
                    <div className="spine-info-block">
                      <h3>{entry.role}</h3>
                      <p className="spine-org">{entry.organisation}</p>
                      <p className="spine-summary">{entry.summary}</p>
                      {entry.links && (
                        <div className="spine-links">
                          {entry.links.map((link) => (
                            <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                              <span className={`pr-dot pr-dot--${link.status}`} />
                              {link.label} <ArrowUpRight size={11} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="spine-date-block">
                      <span className="eyebrow">TIMELINE</span>
                      <p>{entry.period}</p>
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
