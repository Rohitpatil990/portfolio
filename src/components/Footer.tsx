import { Code2, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/portfolio'

export function Footer() {
  return (
    <footer id="site-footer" className="site-footer" aria-label="Footer navigation and links">
      <nav className="footer-nav" aria-label="Footer navigation">
        <a href="#home">HOME</a>
        <a href="#projects">WORKS</a>
        <a href="#heatmaps">HEATMAPS</a>
        <a href="#experience">EXPERIENCE</a>
        <a href={profile.resumeUrl} target="_blank" rel="noreferrer">RESUME</a>
        <a href="#about">ABOUT</a>
      </nav>

      <div className="footer-icons">
        <a href={profile.social.email} aria-label="Email Rohit Patil">
          <Mail size={15} aria-hidden="true" />
        </a>
        <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="Rohit Patil on GitHub">
          <Github size={15} aria-hidden="true" />
        </a>
        <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="Rohit Patil on LinkedIn">
          <Linkedin size={15} aria-hidden="true" />
        </a>
        <a href={profile.social.leetcode} target="_blank" rel="noreferrer" aria-label="Rohit Patil on LeetCode">
          <Code2 size={15} aria-hidden="true" />
        </a>
      </div>

      <p className="footer-signoff">{profile.name}</p>
    </footer>
  )
}
