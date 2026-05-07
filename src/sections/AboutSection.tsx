import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'
import { useRef, CSSProperties } from 'react'
import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'

const ABOUT_TEXT =
  "I've shipped five production AI systems. Multimodal signal fusion. Agentic pipelines with self-correcting hallucination logic. RAG architectures hardened against prompt injection. I specialize in the problems that don't have a tutorial — and I don't stop until the system is live."

interface AnimatedCharProps {
  char: string
  progress: MotionValue<number>
  start: number
  end: number
}

function AnimatedChar({ char, progress, start, end }: AnimatedCharProps) {
  const opacity = useTransform(progress, [start, end], [0.2, 1])
  return <motion.span style={{ opacity }}>{char}</motion.span>
}

function AnimatedAboutText({ text, className, style }: { text: string; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })
  const chars = text.split('')

  return (
    <p ref={ref} className={className} style={{ position: 'relative', ...style }}>
      <span style={{ visibility: 'hidden', userSelect: 'none' }}>{text}</span>
      <span style={{ position: 'absolute', inset: 0 }}>
        {chars.map((char, i) => (
          <AnimatedChar
            key={i}
            char={char}
            progress={scrollYProgress}
            start={i / chars.length}
            end={(i + 1) / chars.length}
          />
        ))}
      </span>
    </p>
  )
}

const stats = [
  { value: '5', label: 'Production\nSystems' },
  { value: '99.22%', label: 'Accuracy\n(CNN Bench)' },
  { value: '3x', label: 'Platforms\nDeployed' },
]

function NeuralNetSVG() {
  const nodes: [number, number][] = [[20,30],[20,60],[20,90],[60,20],[60,50],[60,80],[60,100],[100,40],[100,70]]
  const edges: [number,number,number,number][] = [
    [20,30,60,20],[20,30,60,50],[20,60,60,50],[20,60,60,80],
    [20,90,60,80],[20,90,60,100],[60,20,100,40],[60,50,100,40],
    [60,50,100,70],[60,80,100,70],
  ]
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {edges.map(([x1,y1,x2,y2],i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#00D4FF" strokeOpacity="0.2" strokeWidth="1"/>
      ))}
      {nodes.map(([cx,cy],i) => (
        <circle key={i} cx={cx} cy={cy} r="5" fill="#00D4FF" fillOpacity="0.4"/>
      ))}
    </svg>
  )
}

function CircuitSVG() {
  const joints: [number,number][] = [[20,10],[50,30],[80,50],[20,70],[110,30],[80,90]]
  return (
    <svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {[10,30,50,70,90].map(y => (
        <line key={y} x1="10" y1={y} x2="110" y2={y} stroke="#00D4FF" strokeOpacity="0.15" strokeWidth="1"/>
      ))}
      {[20,50,80,110].map(x => (
        <line key={x} x1={x} y1="10" x2={x} y2="90" stroke="#00D4FF" strokeOpacity="0.15" strokeWidth="1"/>
      ))}
      {joints.map(([cx,cy],i) => (
        <rect key={i} x={cx-4} y={cy-4} width="8" height="8" rx="1" fill="#00D4FF" fillOpacity="0.35"/>
      ))}
    </svg>
  )
}

function BrainGraphSVG() {
  const nodes: [number,number][] = [[65,15],[30,45],[100,45],[20,80],[65,90],[110,75]]
  const edges: [number,number,number,number][] = [
    [65,15,30,45],[65,15,100,45],[30,45,20,80],[30,45,65,90],
    [100,45,65,90],[100,45,110,75],[20,80,65,90],[65,90,110,75],
  ]
  return (
    <svg viewBox="0 0 130 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {edges.map(([x1,y1,x2,y2],i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#00D4FF" strokeOpacity="0.25" strokeWidth="1.5"/>
      ))}
      {nodes.map(([cx,cy],i) => (
        <circle key={i} cx={cx} cy={cy} r="8" fill="#00D4FF" fillOpacity="0.25" stroke="#00D4FF" strokeOpacity="0.4" strokeWidth="1"/>
      ))}
    </svg>
  )
}

function WaveformSVG() {
  const bars = [10,25,45,60,35,70,50,30,55,40,65,20,45,75,35,55]
  const h = 80, barW = 5, gap = 6
  return (
    <svg viewBox="0 0 140 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {bars.map((barH, i) => (
        <rect key={i} x={i*(barW+gap)+4} y={(h-barH)/2} width={barW} height={barH} rx="2"
          fill="#00D4FF" fillOpacity="0.3"/>
      ))}
    </svg>
  )
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-screen relative flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20"
      style={{ background: '#0A0A0A' }}
    >
      {/* Decorative corners — hidden on mobile */}
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[100px] sm:w-[140px] md:w-[190px] hidden sm:block pointer-events-none">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
          <NeuralNetSVG />
        </motion.div>
      </FadeIn>

      <FadeIn delay={0.25} x={-80} y={0} duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[90px] sm:w-[120px] md:w-[160px] hidden sm:block pointer-events-none">
        <CircuitSVG />
      </FadeIn>

      <FadeIn delay={0.15} x={80} y={0} duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[100px] sm:w-[140px] md:w-[190px] hidden sm:block pointer-events-none">
        <BrainGraphSVG />
      </FadeIn>

      <FadeIn delay={0.3} x={80} y={0} duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[120px] sm:w-[160px] md:w-[200px] hidden sm:block pointer-events-none">
        <WaveformSVG />
      </FadeIn>

      {/* Main content */}
      <div className="flex flex-col items-center gap-10 sm:gap-14 max-w-2xl w-full relative z-10">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        <AnimatedAboutText
          text={ABOUT_TEXT}
          className="text-[#C8D8E2] font-medium text-center leading-relaxed max-w-[580px]"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        />

        {/* Stats row */}
        <FadeIn delay={0.2} y={20} className="w-full max-w-[400px]">
          <div className="flex justify-between items-center">
            {stats.map((stat, i) => (
              <div key={stat.value} className="flex items-center">
                {i > 0 && <div className="w-px h-12 bg-[#C8D8E2]/20 mx-4 sm:mx-6 flex-shrink-0" />}
                <div className="flex flex-col items-center gap-1">
                  <span
                    className="hero-heading font-black"
                    style={{ fontSize: 'clamp(1.5rem, 4vw, 3.5rem)' }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-[#C8D8E2]/60 font-light uppercase tracking-widest text-[10px] text-center whitespace-pre-line leading-tight">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.4} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  )
}
