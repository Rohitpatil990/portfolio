import { useCallback, useState } from 'react'
import { profile } from '../data/portfolio'

function FlipChar({ char, id }: { char: string; id: string }) {
  const [flipping, setFlipping] = useState(false)

  const triggerFlip = useCallback(() => {
    setFlipping(true)
  }, [])

  const handleAnimationEnd = useCallback(() => {
    setFlipping(false)
  }, [])

  if (char === ' ') {
    return (
      <span key={id} className="flip-char is-space" aria-hidden="true">
        {'\u00A0'}
      </span>
    )
  }

  return (
    <span
      key={id}
      className={`flip-char${flipping ? ' is-flipping' : ''}`}
      aria-hidden="true"
      onMouseEnter={triggerFlip}
      onAnimationEnd={handleAnimationEnd}
    >
      {char}
    </span>
  )
}

function FlipWord({ word, prefix }: { word: string; prefix: string }) {
  return (
    <span className="name-row">
      {word.split('').map((char, i) => (
        <FlipChar key={`${prefix}-${i}`} id={`${prefix}-${i}`} char={char} />
      ))}
    </span>
  )
}

export function Hero() {
  return (
    <section id="home" className="hero" data-page-section aria-labelledby="hero-name">
      <h1 id="hero-name" className="hero-name" aria-label={profile.name}>
        <FlipWord word={profile.firstName} prefix="first" />
        <FlipWord word={profile.lastName} prefix="last" />
      </h1>

      <div className="hero-lower">
        <p className="role role-left">{profile.roleLeft}</p>
        <p className="role role-right">{profile.roleRight}</p>
      </div>

      <p className="hero-summary">{profile.summary}</p>
    </section>
  )
}
