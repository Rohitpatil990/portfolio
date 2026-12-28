import { useState } from 'react'
import { ArrowRight, ArrowUpRight, MoveUpRight } from 'lucide-react'
import { clientProjects, profile, projects, type Project } from '../data/portfolio'

type WorksSectionProps = {
  onSelectProject: (project: Project) => void
}

// Balanced full-bleed architectural skyline mapping all 6 engineering projects
const SKYLINE_BUILDINGS = [
  { projectIdx: 0, x: 56, w: 185, h: 180 },
  { projectIdx: 1, x: 280, w: 190, h: 228 },
  { projectIdx: 2, x: 510, w: 200, h: 256 },
  { projectIdx: 3, x: 750, w: 190, h: 210 },
  { projectIdx: 4, x: 980, w: 185, h: 232 },
  { projectIdx: 5, x: 1204, w: 180, h: 188 },
]

// Decorative silhouette towers for edge-to-edge city density
const SILHOUETTE_TOWERS = [
  [0, 48, 128],
  [244, 34, 152],
  [474, 34, 168],
  [712, 36, 146],
  [942, 36, 134],
  [1168, 34, 162],
  [1386, 54, 142],
]

export function WorksSection({ onSelectProject }: WorksSectionProps) {
  const [viewMode, setViewMode] = useState<'skyline' | 'index'>('skyline')
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  const hoveredBuilding =
    hoveredIdx !== null ? SKYLINE_BUILDINGS.find((b) => b.projectIdx === hoveredIdx) : null
  const hoveredProject = hoveredIdx !== null ? projects[hoveredIdx] : null

  // Keep floating preview cleanly clamped inside viewport horizontally
  const previewLeftPct = hoveredBuilding
    ? Math.min(84, Math.max(16, ((hoveredBuilding.x + hoveredBuilding.w / 2) / 1440) * 100))
    : 50

  return (
    <section
      id="projects"
      className="works-panel"
      data-page-section
      aria-labelledby="works-heading"
    >
      <div className="section-shell works-head-wrap">
        <div className="section-head works-head">
          <div>
            <h2 id="works-heading" className="section-title">
              Works
            </h2>
            <p className="section-eyebrow">
              Select a project to explore engineering details.
            </p>
          </div>

          <div className="section-head-controls">
            <button
              type="button"
              className="pill-toggle"
              onClick={() => setViewMode((v) => (v === 'skyline' ? 'index' : 'skyline'))}
            >
              {viewMode === 'skyline' ? 'INDEX VIEW' : 'SKYLINE VIEW'}
            </button>
            <a
              className="section-cta-link"
              href={profile.social.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {viewMode === 'skyline' ? (
        <>
          <div className="skyline-stage" onMouseLeave={() => setHoveredIdx(null)}>
            {hoveredProject && (
              <div
                className="skyline-preview-card"
                style={{ left: `${previewLeftPct}%` }}
                aria-live="polite"
              >
                <div className="skyline-preview-img">
                  <img src={hoveredProject.thumbnail} alt="" />
                </div>
                <div className="skyline-preview-meta">
                  <span className="skyline-preview-idx">
                    {hoveredProject.index} · {hoveredProject.category}
                  </span>
                  <strong>{hoveredProject.name}</strong>
                  <p>{hoveredProject.summary}</p>
                </div>
              </div>
            )}

            <svg
              viewBox="0 0 1440 310"
              className="skyline-svg"
              preserveAspectRatio="xMidYMax slice"
              role="group"
              aria-label="Interactive project skyline"
            >
              <g fill="#192536">
                {SILHOUETTE_TOWERS.map(([x, w, h], i) => (
                  <rect key={i} x={x} y={310 - h} width={w} height={h} />
                ))}
                <rect x="0" y="294" width="1440" height="16" fill="#0d1624" />
              </g>

              {SKYLINE_BUILDINGS.map((b) => {
                const project = projects[b.projectIdx]
                if (!project) return null
                const isActive = hoveredIdx === b.projectIdx
                const y = 304 - b.h
                return (
                  <g
                    key={project.slug}
                    className={`skyline-tower${isActive ? ' is-active' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Open ${project.name} project details`}
                    onMouseEnter={() => setHoveredIdx(b.projectIdx)}
                    onFocus={() => setHoveredIdx(b.projectIdx)}
                    onClick={() => onSelectProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        onSelectProject(project)
                      }
                    }}
                  >
                    <rect
                      x={b.x}
                      y={y}
                      width={b.w}
                      height={b.h}
                      fill={isActive ? '#060606' : '#132033'}
                      stroke={isActive ? '#ff6e48' : '#24354f'}
                      strokeWidth={isActive ? 2 : 1}
                    />
                    <rect
                      x={b.x + b.w * 0.42}
                      y={y - 16}
                      width={b.w * 0.16}
                      height={16}
                      fill={isActive ? '#ff6e48' : '#132033'}
                    />
                    {[0, 1, 2, 3].map((row) =>
                      [0, 1, 2].map((col) => (
                        <rect
                          key={`${row}-${col}`}
                          x={b.x + 28 + col * ((b.w - 72) / 2)}
                          y={y + 24 + row * 28}
                          width={16}
                          height={10}
                          rx={1}
                          fill={
                            isActive
                              ? (row + col) % 2 === 0
                                ? '#ffd08a'
                                : '#ff8a65'
                              : 'rgba(180,205,235,0.16)'
                          }
                        />
                      )),
                    )}
                    <text
                      x={b.x + b.w / 2}
                      y={280}
                      textAnchor="middle"
                      className="skyline-tower-label"
                      fill={isActive ? '#ffffff' : 'rgba(255,255,255,0.78)'}
                    >
                      {project.shortLabel}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Mobile-only clean card list so all 6 projects are reachable without cropping */}
          <div className="section-shell mobile-works-list" aria-label="Selected projects">
            {projects.map((project) => (
              <button
                key={project.slug}
                type="button"
                className="mobile-work-card"
                onClick={() => onSelectProject(project)}
              >
                <div className="mobile-work-thumb">
                  <img src={project.thumbnail} alt="" loading="lazy" />
                </div>
                <div className="mobile-work-info">
                  <span className="eyebrow">{project.index} · {project.category}</span>
                  <strong>{project.name}</strong>
                  <small>{project.summary}</small>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" className="mobile-work-arrow" />
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="section-shell">
          <div className="works-index">
            {projects.map((project) => (
              <button
                key={project.slug}
                type="button"
                className="works-index-row"
                onClick={() => onSelectProject(project)}
              >
                <span className="works-index-num">{project.index}</span>
                <span className="works-index-main">
                  <strong>{project.name}</strong>
                  <small>{project.summary}</small>
                </span>
                <span className="works-index-stack">{project.stack.slice(0, 3).join(' · ')}</span>
                <span className="works-index-cat">{project.category}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Restored Client & Freelance Work Showcase (Real Photography) */}
      <div className="section-shell freelance-block">
        <div className="freelance-head">
          <div>
            <p className="section-eyebrow">CLIENT &amp; FREELANCE</p>
            <h3 className="freelance-title">Shipped for Real Businesses</h3>
          </div>
          <p className="freelance-note">
            Live production websites built for local cafes and restaurants in Thane &amp; Mumbai.
          </p>
        </div>

        <div className="freelance-grid">
          {clientProjects.map((client) => (
            <a
              key={client.slug}
              href={client.url}
              target="_blank"
              rel="noreferrer"
              className="freelance-card"
              aria-label={`Visit ${client.name} live website`}
            >
              <div className="freelance-img-wrap">
                <img src={client.image} alt={client.imageAlt} loading="lazy" />
                <span className="freelance-open" aria-hidden="true">
                  <MoveUpRight size={14} />
                </span>
              </div>
              <div className="freelance-body">
                <span className="eyebrow">{client.location}</span>
                <h4>{client.name}</h4>
                <p>{client.description}</p>
                <div className="freelance-tags">
                  {client.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
