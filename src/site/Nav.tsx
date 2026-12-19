'use client'
import { useEffect, useState } from 'react'

export const sections = ['Work', 'Experience', 'Skills', 'Contact']

// Real anchors (work without JS); IntersectionObserver only marks the current one.
export function Nav() {
  const [current, setCurrent] = useState('work')
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.toLowerCase())!).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <nav aria-label="Sections">
      <ul className="toc">
        {sections.map((s) => (
          <li key={s}>
            <a href={`#${s.toLowerCase()}`} aria-current={current === s.toLowerCase() ? 'true' : undefined}>
              {s}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
