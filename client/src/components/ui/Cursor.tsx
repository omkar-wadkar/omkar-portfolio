import { useState, useEffect, useRef } from 'react'

export default function Cursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const mousePos = useRef({ x: 0, y: 0 })
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
    }

    window.addEventListener('mousemove', handleMouseMove)

    let frame: number
    const animate = () => {
      setPos((prev) => ({
        x: prev.x + (mousePos.current.x - prev.x) * 0.15,
        y: prev.y + (mousePos.current.y - prev.y) * 0.15,
      }))
      frame = requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  if (!cursorRef.current) return null

  return (
    <div
      ref={cursorRef}
      className="fixed pointer-events-none rounded-full border-2 border-black/20 bg-black/10 mix-blend-difference z-[9999] transition-transform duration-75 ease-out"
      style={{
        width: 20,
        height: 20,
        left: pos.x - 10,
        top: pos.y - 10,
      }}
    />
  )
}
