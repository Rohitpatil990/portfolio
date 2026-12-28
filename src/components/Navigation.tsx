import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/portfolio'

const navItems = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'projects', label: 'WORKS', href: '#projects' },
  { id: 'heatmaps', label: 'HEATMAPS', href: '#heatmaps' },
  { id: 'experience', label: 'EXPERIENCE', href: '#experience' },
  { id: 'about', label: 'ABOUT', href: '#about' },
]

function formatMumbaiTime(date: Date): string {
  try {
    return `${new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date)} GMT+5:30`
  } catch {
    return 'IST GMT+5:30'
  }
}

type NavigationProps = {
  activeSection: string
}

export function Navigation({ activeSection }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [timeText, setTimeText] = useState('IST GMT+5:30')

  useEffect(() => {
    const updateTime = () => setTimeText(formatMumbaiTime(new Date()))
    const immediateId = window.setTimeout(updateTime, 0)
    const id = window.setInterval(updateTime, 15000)
    return () => {
      window.clearTimeout(immediateId)
      window.clearInterval(id)
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    if (menuOpen) window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className="topbar">
      <div className="topbar-left">
        <a href="#home" className="topbar-location">{profile.location}</a>
        <span className="topbar-time" aria-label="Local time in Mumbai">{timeText}</span>
        <span className="topbar-coords">{profile.coordinates}</span>
      </div>

      <nav
        id="primary-navigation"
        className={`topbar-nav${menuOpen ? ' is-open' : ''}`}
        aria-label="Primary navigation"
      >
        {navItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className={activeSection === item.id ? 'is-active' : undefined}
            aria-current={activeSection === item.id ? 'location' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => setMenuOpen(false)}
        >
          RESUME
        </a>
      </nav>

      <button
        type="button"
        className="topbar-menu-btn"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
      </button>
    </header>
  )
}
