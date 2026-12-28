import { achievements, type AchievementEntry } from '../data/portfolio'

function AchievementCard({ item }: { item: AchievementEntry }) {
  return (
    <article className={`drift-card drift-card--${item.theme}`}>
      <span className="drift-card-stat">{item.stat}</span>
      <div>
        <h3 className="drift-card-title">{item.title}</h3>
        <p className="drift-card-org">{item.org}</p>
        <p className="drift-card-desc">{item.description}</p>
      </div>
    </article>
  )
}

export function AchievementsSection() {
  const leftCol = achievements.filter((a) => a.column === 'left')
  const rightCol = achievements.filter((a) => a.column === 'right')

  return (
    <section
      id="achievements"
      className="ach-section"
      data-page-section
      aria-labelledby="achievements-heading"
    >
      <div className="section-shell ach-layout">
        <div className="ach-editorial">
          <h2 id="achievements-heading" className="ach-editorial-heading">
            Achievements &amp; Recognition
          </h2>
          <p className="ach-editorial-desc">
            All that I&rsquo;ve built and earned so far, miles to go.
          </p>
        </div>

        <div className="drift-wall" aria-label="Achievements">
          <div className="drift-col drift-col--up">
            <div className="drift-col-track">
              {[...leftCol, ...leftCol].map((item, idx) => (
                <AchievementCard key={`${item.id}-${idx}`} item={item} />
              ))}
            </div>
          </div>
          <div className="drift-col drift-col--down">
            <div className="drift-col-track">
              {[...rightCol, ...rightCol].map((item, idx) => (
                <AchievementCard key={`${item.id}-${idx}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
