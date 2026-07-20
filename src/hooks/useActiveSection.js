import { useEffect, useState } from 'react'

// Tracks which section is currently in view using IntersectionObserver.
export function useActiveSection(sectionIds) {
  const [active, setActive] = useState(sectionIds[0] || '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      {
        // Trigger when a section's middle band crosses the viewport center.
        rootMargin: '-45% 0px -45% 0px',
        threshold: 0,
      }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sectionIds])

  return active
}
