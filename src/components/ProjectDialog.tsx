import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import type { Project } from '../data/portfolio'

type ProjectDialogProps = {
  project: Project | null
  onClose: () => void
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [viewState, setViewState] = useState<{ slug: string | null; view: 'overview' | 'architecture' }>({
    slug: null,
    view: 'overview',
  })

  const view = viewState.slug === project?.slug ? viewState.view : 'overview'
  const setView = (nextView: 'overview' | 'architecture') => {
    setViewState({ slug: project?.slug ?? null, view: nextView })
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project) {
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [project])

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialogRef.current?.close()
      }}
    >
      {project && (
        <article className="project-modal-shell">
          <button
            type="button"
            className="project-modal-close"
            aria-label="Close project details"
            onClick={() => dialogRef.current?.close()}
            autoFocus
          >
            <X size={18} aria-hidden="true" />
          </button>

          <div className="project-modal-layout">
            <div className="project-modal-media">
              <div className="project-modal-frame">
                <img
                  src={view === 'architecture' && project.architecture ? project.architecture : project.thumbnail}
                  alt={
                    view === 'architecture' && project.architecture
                      ? `${project.name} architecture overview`
                      : `${project.name} preview`
                  }
                />
              </div>

              {project.architecture && (
                <div className="project-modal-view-switch" role="tablist" aria-label="Visual view">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={view === 'overview'}
                    className={view === 'overview' ? 'is-active' : undefined}
                    onClick={() => setView('overview')}
                  >
                    Preview
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={view === 'architecture'}
                    className={view === 'architecture' ? 'is-active' : undefined}
                    onClick={() => setView('architecture')}
                  >
                    Diagram
                  </button>
                </div>
              )}

              <div className="project-modal-marquee-wrap">
                <span className="eyebrow">TECH STACK</span>
                <div className="project-tech-marquee" aria-label="Technology stack">
                  <div className="project-tech-track">
                    {[...project.stack, ...project.stack].map((tech, idx) => (
                      <span key={`${tech}-${idx}`} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="project-modal-body">
              <div className="project-modal-meta">
                <span className="project-modal-index">{project.index}</span>
                <span className="eyebrow">{project.category}</span>
              </div>

              <h2 id="project-dialog-title" className="project-modal-title">
                {project.name}
              </h2>

              <p className="project-modal-desc">{project.description}</p>

              <ul className="project-modal-list">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {project.note && <p className="project-modal-note">{project.note}</p>}

              <div className="project-modal-actions">
                <a
                  className="editorial-btn editorial-btn--solid"
                  href={project.repository}
                  target="_blank"
                  rel="noreferrer"
                >
                  Repository <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                {project.live && (
                  <a
                    className="editorial-btn editorial-btn--outline"
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.liveLabel ?? 'Live Demo'} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      )}
    </dialog>
  )
}
