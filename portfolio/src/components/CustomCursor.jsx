import { useEffect, useState, useRef } from 'react'
import { motion, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)
  const pos = useRef({ x: 0, y: 0 })
  const visRef = useRef(false)

  const springX = useSpring(0, { stiffness: 300, damping: 28 })
  const springY = useSpring(0, { stiffness: 300, damping: 28 })

  useEffect(() => {
    // Hide on touch devices
    if ('ontouchstart' in window) return

    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      springX.set(e.clientX)
      springY.set(e.clientY)
      if (!visRef.current) { visRef.current = true; setVisible(true) }
    }

    const over = (e) => {
      const t = e.target.closest('a, button, [role="button"], input, textarea, select, [data-cursor="pointer"]')
      setHovered(!!t)
    }

    const down = () => setClicked(true)
    const up = () => setClicked(false)
    const leave = () => { visRef.current = false; setVisible(false) }
    const enter = () => { visRef.current = true; setVisible(true) }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    document.addEventListener('mouseleave', leave)
    document.addEventListener('mouseenter', enter)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.removeEventListener('mouseleave', leave)
      document.removeEventListener('mouseenter', enter)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [springX, springY])

  if (!visible) return null

  return (
    <>
      {/* Trail particles */}
      <CursorTrail springX={springX} springY={springY} />

      {/* Outer ring */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 999999,
          pointerEvents: 'none',
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            width: hovered ? 56 : 36,
            height: hovered ? 56 : 36,
            borderColor: hovered
              ? 'var(--gold)'
              : 'var(--warm-border)',
            scale: clicked ? 0.8 : 1,
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          style={{
            borderRadius: '50%',
            border: '1.5px solid',
            backgroundColor: hovered
              ? 'rgba(191, 155, 81, 0.08)'
              : 'transparent',
            backdropFilter: hovered ? 'blur(4px)' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {hovered && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              style={{
                width: 5,
                height: 5,
                borderRadius: '50%',
                backgroundColor: 'var(--gold)',
              }}
            />
          )}
        </motion.div>
      </motion.div>

      {/* Inner dot */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 999999,
          pointerEvents: 'none',
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            width: clicked ? 3 : 5,
            height: clicked ? 3 : 5,
            opacity: hovered ? 0 : 1,
          }}
          style={{
            borderRadius: '50%',
            backgroundColor: 'var(--gold)',
          }}
        />
      </motion.div>

      <style>{`
        * { cursor: none !important; }
      `}</style>
    </>
  )
}

function CursorTrail({ springX, springY }) {
  const [particles, setParticles] = useState([])
  const lastPos = useRef({ x: 0, y: 0 })
  const idRef = useRef(0)

  useEffect(() => {
    let raf
    const tick = () => {
      const x = springX.get()
      const y = springY.get()
      const dx = x - lastPos.current.x
      const dy = y - lastPos.current.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist > 12) {
        lastPos.current = { x, y }
        const id = idRef.current++
        setParticles(prev => [...prev.slice(-8), { id, x, y }])
        setTimeout(() => {
          setParticles(prev => prev.filter(p => p.id !== id))
        }, 600)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [springX, springY])

  return (
    <>
      {particles.map(p => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0.6, scale: 1 }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{
            position: 'fixed',
            left: p.x,
            top: p.y,
            width: 6,
            height: 6,
            borderRadius: '50%',
            backgroundColor: 'var(--gold)',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: 999998,
          }}
        />
      ))}
    </>
  )
}
