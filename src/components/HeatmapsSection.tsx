import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Shield } from 'lucide-react'
import { leetcodeConfig } from '../data/leetcode'
import { profile } from '../data/portfolio'

type ContributionDay = {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

export function HeatmapsSection() {
  const [activeTab, setActiveTab] = useState<'leetcode' | 'github'>('leetcode')
  const [days, setDays] = useState<ContributionDay[] | null>(null)
  const [totalContributions, setTotalContributions] = useState<number | null>(null)
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading')

  useEffect(() => {
    const controller = new AbortController()
    fetch(`https://github-contributions-api.jogruber.de/v4/${profile.githubUsername}?y=last`, {
      signal: controller.signal,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (controller.signal.aborted) return
        if (json && Array.isArray(json.contributions) && json.contributions.length > 0) {
          setDays(json.contributions)
          setTotalContributions(
            typeof json.total?.lastYear === 'number'
              ? json.total.lastYear
              : json.contributions.reduce((s: number, d: ContributionDay) => s + d.count, 0),
          )
          setStatus('ready')
        } else {
          setStatus('unavailable')
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus('unavailable')
      })

    return () => controller.abort()
  }, [])

  const weeks = useMemo(() => {
    if (!days || days.length === 0) return []
    const lastDays = days.slice(-364)
    const cols: ContributionDay[][] = []
    for (let i = 0; i < lastDays.length; i += 7) {
      cols.push(lastDays.slice(i, i + 7))
    }
    return cols
  }, [days])

  const {
    username,
    profileUrl,
    totalSolved,
    contestRating,
    contestStatus,
    globalContestRanking,
    globalContestTotal,
    contestsAttended,
    topPercentage,
    activeDays,
    maxStreak,
    submissionsPastYear,
    primaryLanguage,
    lastUpdated,
    difficulty,
    topicGroups,
    badges,
  } = leetcodeConfig

  const allTopics = topicGroups.flatMap((g) => g.topics)

  return (
    <section
      id="heatmaps"
      className="heatmaps-section"
      data-page-section
      aria-labelledby="heatmaps-heading"
    >
      <div className="section-shell">
        <div className="heatmaps-header">
          <div>
            <h2 id="heatmaps-heading" className="section-title">
              Heatmaps
            </h2>
            <p className="section-eyebrow">
              Consistent algorithmic practice &amp; public engineering activity.
            </p>
          </div>

          <div className="pill-group" role="tablist" aria-label="Activity platform">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'leetcode'}
              className={`pill-toggle${activeTab === 'leetcode' ? ' is-active' : ''}`}
              onClick={() => setActiveTab('leetcode')}
            >
              LEETCODE
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'github'}
              className={`pill-toggle${activeTab === 'github' ? ' is-active' : ''}`}
              onClick={() => setActiveTab('github')}
            >
              GITHUB
            </button>
          </div>
        </div>

        <div className="heatmap-soft-card">
          {activeTab === 'leetcode' ? (
            <div className="lc-clean-view">
              <div className="lc-clean-top">
                <div className="lc-clean-title">
                  <span className="lc-knight-pill">
                    <Shield size={13} aria-hidden="true" />
                    {contestStatus.toUpperCase()} · {contestRating.toLocaleString('en-US')}
                  </span>
                  <span className="heatmap-meta-muted">
                    @{username} · {primaryLanguage} · Verified {lastUpdated}
                  </span>
                </div>
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="section-cta-link"
                >
                  View my LeetCode profile <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>

              <div className="lc-clean-kpis">
                <div className="lc-kpi">
                  <strong>{totalSolved}</strong>
                  <span>PROBLEMS SOLVED</span>
                </div>
                <div className="lc-kpi">
                  <strong>{maxStreak}<small>d</small></strong>
                  <span>MAX STREAK</span>
                </div>
                <div className="lc-kpi">
                  <strong>{activeDays}</strong>
                  <span>ACTIVE DAYS</span>
                </div>
                <div className="lc-kpi">
                  <strong>{topPercentage}%</strong>
                  <span>TOP GLOBAL ({contestsAttended} CONTESTS)</span>
                </div>
              </div>

              {/* Clean warm segmented difficulty bar */}
              <div className="lc-clean-diff">
                <div className="lc-clean-bar" aria-label="Difficulty distribution">
                  {difficulty.map((d) => (
                    <span
                      key={d.label}
                      style={{
                        width: `${(d.solved / Math.max(totalSolved, 1)) * 100}%`,
                        backgroundColor: d.color,
                      }}
                    />
                  ))}
                </div>
                <div className="lc-clean-legend">
                  {difficulty.map((d) => (
                    <span key={d.label}>
                      <i style={{ backgroundColor: d.color }} aria-hidden="true" />
                      {d.label} <strong>{d.solved}</strong>
                    </span>
                  ))}
                  <span className="lc-clean-rank">
                    Contest rank {globalContestRanking.toLocaleString('en-US')} / {globalContestTotal.toLocaleString('en-US')}
                  </span>
                </div>
              </div>

              {/* Compact topic pills & 2026 badges */}
              <div className="lc-clean-footer-row">
                <div className="lc-clean-topics">
                  {allTopics.map((t) => (
                    <span key={t.name} className="soft-chip">
                      {t.name} <strong>{t.solved}</strong>
                    </span>
                  ))}
                </div>
                <div className="lc-clean-subnote">
                  {submissionsPastYear.toLocaleString('en-US')} SUBMISSIONS THIS YEAR · {badges.map((b) => b.title.replace(' Badge 2026', '')).join(' · ')}
                </div>
              </div>
            </div>
          ) : (
            <div className="gh-warm-view">
              <div className="gh-warm-top">
                <span className="eyebrow">GITHUB · @{profile.githubUsername}</span>
                <span className="heatmap-meta-muted" aria-live="polite">
                  {hoveredDay
                    ? `${hoveredDay.date} · ${hoveredDay.count} contribution${hoveredDay.count === 1 ? '' : 's'}`
                    : status === 'ready' && totalContributions !== null
                      ? `${totalContributions} CONTRIBUTIONS THIS YEAR`
                      : 'PUBLIC CONTRIBUTION GRAPH'}
                </span>
              </div>

              {status === 'ready' && weeks.length > 0 ? (
                <div className="gh-warm-scroll">
                  <div className="gh-months-row" aria-hidden="true">
                    {MONTHS.map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </div>
                  <div
                    className="gh-warm-grid"
                    role="img"
                    aria-label="GitHub contribution heatmap for Rohitpatil990"
                  >
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="gh-week-col">
                        {week.map((day) => (
                          <button
                            key={day.date}
                            type="button"
                            className={`gh-warm-cell gh-w-level-${day.level}`}
                            aria-label={`${day.date}: ${day.count} contributions`}
                            onMouseEnter={() => setHoveredDay(day)}
                            onFocus={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="gh-fallback">
                  {status === 'loading'
                    ? 'Loading live contribution graph...'
                    : 'Live contribution graph temporarily unavailable — view history directly on GitHub.'}
                </div>
              )}

              <div className="gh-warm-bottom">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="section-cta-link"
                >
                  Explore my GitHub <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <span className="gh-legend-wrap" aria-hidden="true">
                  <small>LESS</small>
                  <i className="gh-warm-cell gh-w-level-0" />
                  <i className="gh-warm-cell gh-w-level-1" />
                  <i className="gh-warm-cell gh-w-level-2" />
                  <i className="gh-warm-cell gh-w-level-3" />
                  <i className="gh-warm-cell gh-w-level-4" />
                  <small>MORE</small>
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
