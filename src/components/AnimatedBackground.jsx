import { useEffect, useRef } from 'react'

// Signature element: a lightweight "retrieval graph" — nodes (embeddings) linked
// by edges that light up near the cursor, evoking vector search / RAG.
// Canvas-based (no heavy 3D deps), respects prefers-reduced-motion.
export default function AnimatedBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let nodes = []
    let raf = 0
    const mouse = { x: -9999, y: -9999 }

    const NODE_COUNT_BASE = 46
    const LINK_DIST = 150
    const MOUSE_DIST = 200

    function resize() {
      width = canvas.clientWidth
      height = canvas.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    function seed() {
      const density = Math.round((width * height) / 26000)
      const count = Math.max(24, Math.min(NODE_COUNT_BASE, density))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 1,
      }))
    }

    function step() {
      ctx.clearRect(0, 0, width, height)

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > width) n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1
      }

      // edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d = Math.hypot(dx, dy)
          if (d < LINK_DIST) {
            const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
            const md = Math.hypot(mid.x - mouse.x, mid.y - mouse.y)
            const near = Math.max(0, 1 - md / MOUSE_DIST)
            const baseAlpha = (1 - d / LINK_DIST) * 0.16
            const alpha = baseAlpha + near * 0.32
            ctx.strokeStyle = `rgba(91, 147, 255, ${alpha})`
            ctx.lineWidth = 0.6 + near * 0.9
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      // nodes
      for (const n of nodes) {
        const md = Math.hypot(n.x - mouse.x, n.y - mouse.y)
        const near = Math.max(0, 1 - md / MOUSE_DIST)
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r + near * 1.6, 0, Math.PI * 2)
        ctx.fillStyle = near > 0.35 ? 'rgba(34, 211, 238, 0.9)' : 'rgba(125, 168, 255, 0.55)'
        ctx.fill()
        if (near > 0.35) {
          ctx.beginPath()
          ctx.arc(n.x, n.y, (n.r + 2) * 2.4, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(59, 130, 246, ${0.12 * near})`
          ctx.fill()
        }
      }

      raf = requestAnimationFrame(step)
    }

    function onMove(e) {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    function onLeave() {
      mouse.x = -9999
      mouse.y = -9999
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', onLeave)

    if (reduceMotion) {
      // Draw a single static frame, no animation loop.
      for (const n of nodes) {
        n.vx = 0
        n.vy = 0
      }
      step()
      cancelAnimationFrame(raf)
      ctx.clearRect(0, 0, width, height)
      // one static pass
      ;(function staticPass() {
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const a = nodes[i]
            const b = nodes[j]
            const d = Math.hypot(a.x - b.x, a.y - b.y)
            if (d < LINK_DIST) {
              ctx.strokeStyle = `rgba(91,147,255,${(1 - d / LINK_DIST) * 0.14})`
              ctx.lineWidth = 0.6
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(b.x, b.y)
              ctx.stroke()
            }
          }
        }
        for (const n of nodes) {
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(125,168,255,0.5)'
          ctx.fill()
        }
      })()
    } else {
      raf = requestAnimationFrame(step)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      style={{ maskImage: 'radial-gradient(120% 100% at 50% 0%, #000 55%, transparent 100%)' }}
    />
  )
}
