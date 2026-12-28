import { achievements, type AchievementEntry } from '../data/portfolio'

function AchievementCard({ item, isClone = false }: { item: AchievementEntry; isClone?: boolean }) {
  return (
    <article
      className={`drift-card drift-card--${item.theme}${isClone ? ' drift-clone' : ''}`}
      aria-hidden={isClone || undefined}
    >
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

        {/* Desktop: 2-column drifting marquee. Mobile: single unique list (clones hidden). */}
        <div className="drift-wall" aria-label="Achievements">
          <div className="drift-col drift-col--up">
            <div className="drift-col-track">
              {leftCol.map((item) => (
                <AchievementCard key={item.id} item={item} />
              ))}
              {leftCol.map((item) => (
                <AchievementCard key={`${item.id}-clone`} item={item} isClone />
              ))}
            </div>
          </div>
          <div className="drift-col drift-col--down">
            <div className="drift-col-track">
              {rightCol.map((item) => (
                <AchievementCard key={item.id} item={item} />
              ))}
              {rightCol.map((item) => (
                <AchievementCard key={`${item.id}-clone`} item={item} isClone />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
