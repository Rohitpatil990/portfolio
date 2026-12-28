import { useEffect, useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { AchievementsSection } from './components/AchievementsSection'
import { CursorGlow } from './components/CursorGlow'
import { ExperienceSection } from './components/ExperienceSection'
import { Footer } from './components/Footer'
import { HeatmapsSection } from './components/HeatmapsSection'
import { Hero } from './components/Hero'
import { Navigation } from './components/Navigation'
import { Preloader } from './components/Preloader'
import { ProjectDialog } from './components/ProjectDialog'
import { WorksSection } from './components/WorksSection'
import type { Project } from './data/portfolio'
import './App.css'

export function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return

    const sections = document.querySelectorAll<HTMLElement>('[data-page-section]')
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveSection(visible[0].target.id)
      },
      { rootMargin: '-24% 0px -60% 0px', threshold: 0 },
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Preloader />
      <div className="bg-texture" aria-hidden="true" />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Navigation activeSection={activeSection} />

      <main id="main-content" className="home">
        <Hero />
        <WorksSection onSelectProject={setSelectedProject} />
        <HeatmapsSection />
        <ExperienceSection />
        <AchievementsSection />
        <AboutSection />
      </main>

      <Footer />

      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CursorGlow />
    </>
  )
}

export default App
