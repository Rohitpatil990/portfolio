import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import App from './App'
import { leetcodeConfig } from './data/leetcode'
import { clientProjects, profile, projects } from './data/portfolio'

describe('portfolio page', () => {
  it('renders reference layout, verified resume projects, LeetCode Knight, and excludes Codeforces', () => {
    const markup = renderToStaticMarkup(<App />)

    for (const label of ['HOME', 'WORKS', 'HEATMAPS', 'EXPERIENCE', 'ABOUT', 'RESUME']) {
      expect(markup).toContain(`>${label}</a>`)
    }

    expect(markup).toContain(profile.location)
    expect(markup).toContain(profile.coordinates)
    expect(markup).toContain(profile.social.linkedin)
    expect(markup.toLowerCase()).not.toContain('codeforces')

    for (const project of projects) {
      expect(markup).toContain(project.name)
    }

    for (const client of clientProjects) {
      expect(markup).toContain(client.name)
      expect(markup).toContain(client.url)
    }

    // Verified LeetCode stats
    expect(markup).toContain(leetcodeConfig.username)
    expect(markup).toContain(String(leetcodeConfig.totalSolved))
    expect(markup).toContain(leetcodeConfig.contestRating.toLocaleString('en-US'))
    expect(markup).toContain(String(leetcodeConfig.maxStreak))
    expect(markup).toContain('View my LeetCode profile')

    // Verified experience & achievements
    expect(markup).toContain('PR #19844')
    expect(markup).toContain('Smart India Hackathon 2025')
    expect(markup).toContain('VJTI HackXcelerate')
    expect(markup).toContain('WidgetAI Hackathon')
    expect(markup).toContain(profile.resumeUrl)
    expect(markup).not.toContain('Rohit_Patil_Resume_2026.pdf')
  })
})
