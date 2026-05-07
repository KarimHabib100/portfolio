import { useRef, useState, useCallback, type ReactNode } from 'react'

interface MagnetProps {
  children: ReactNode
  padding?: number
  strength?: number
  className?: string
}

export default function Magnet({
  children,
  padding = 150,
  strength = 3,
  className,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState({ transform: 'translate3d(0,0,0)' })
  const [active, setActive] = useState(false)

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = e.clientX - cx
    const dy = e.clientY - cy
    const dist = Math.sqrt(dx * dx + dy * dy)
    const threshold = Math.max(rect.width, rect.height) / 2 + padding

    if (dist < threshold) {
      setActive(true)
      setStyle({
        transform: `translate3d(${dx / strength}px, ${dy / strength}px, 0)`,
      })
    } else {
      setActive(false)
      setStyle({ transform: 'translate3d(0,0,0)' })
    }
  }, [padding, strength])

  const handleMouseLeave = useCallback(() => {
    setActive(false)
    setStyle({ transform: 'translate3d(0,0,0)' })
  }, [])

  const attachListeners = useCallback(() => {
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)
  }, [handleMouseMove, handleMouseLeave])

  const detachListeners = useCallback(() => {
    window.removeEventListener('mousemove', handleMouseMove)
    window.removeEventListener('mouseleave', handleMouseLeave)
  }, [handleMouseMove, handleMouseLeave])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        willChange: 'transform',
        transition: active
          ? 'transform 0.3s ease-out'
          : 'transform 0.6s ease-in-out',
      }}
      onMouseEnter={attachListeners}
      onMouseLeave={detachListeners}
    >
      {children}
    </div>
  )
}
