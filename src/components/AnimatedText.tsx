import { useRef } from 'react'
import { useScroll, useTransform, motion } from 'framer-motion'

interface AnimatedTextProps {
  text: string
  className?: string
}

export default function AnimatedText({ text, className }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  const chars = text.split('')

  return (
    <p ref={ref} className={className} style={{ position: 'relative' }}>
      {/* invisible placeholder to hold layout */}
      <span style={{ visibility: 'hidden', userSelect: 'none' }}>{text}</span>
      <span style={{ position: 'absolute', inset: 0 }}>
        {chars.map((char, i) => {
          const start = i / chars.length
          const end = (i + 1) / chars.length
          const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1])
          return (
            <motion.span key={i} style={{ opacity }}>
              {char}
            </motion.span>
          )
        })}
      </span>
    </p>
  )
}
