import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import LiveProjectButton from '../components/LiveProjectButton'
import TechPill from '../components/TechPill'

interface ProjectCardData {
  index: number
  total: number
  num: string
  category: string
  name: string
  tagline: string
  tech: string[]
  images: [string, string, string]
  liveLabel?: string
  liveHref?: string
  comingSoon?: boolean
}

const cards: Omit<ProjectCardData, 'index' | 'total'>[] = [
  {
    num: '01',
    category: 'Multimodal AI',
    name: 'HireSight AI',
    tagline: '3-pipeline interview analysis: facial emotion × vocal prosody × NLP — fused into scored dimensions',
    tech: ['Python', 'FastAPI', 'Whisper', 'Recharts', 'React'],
    images: ['/projects/hiresight-1.png', '/projects/hiresight-2.png', '/projects/hiresight-3.png'],
    comingSoon: true,
  },
  {
    num: '02',
    category: 'Agentic AI / Production',
    name: 'Furly',
    tagline: '4 LangGraph workflows + RAG chatbot secured against prompt injection — live at furly.blog',
    tech: ['LangGraph', 'RAG', 'pgvector', 'Claude Sonnet', 'FastAPI'],
    images: ['/projects/furly-1.png', '/projects/furly-2.png', '/projects/furly-3.png'],
    liveLabel: 'Live at furly.blog',
    liveHref: 'https://furly.blog',
  },
  {
    num: '03',
    category: 'AI SaaS / Full Stack',
    name: 'MindfulMunch',
    tagline: 'JIT synthesis pipeline that auto-generates structured recipes when LLMs hallucinate unknown dishes — catalog expands through usage',
    tech: ['OpenAI', 'Supabase', 'Edge Functions', 'React', 'PostgreSQL'],
    images: ['/projects/mindful-1.png', '/projects/mindful-2.png', '/projects/mindful-3.png'],
    comingSoon: true,
  },
]

function StackingCard({ num, category, name, tagline, tech, images, liveLabel, liveHref, comingSoon, index, total }: ProjectCardData) {
  const ref = useRef<HTMLDivElement>(null)
  const targetScale = 1 - (total - 1 - index) * 0.03

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, targetScale])

  return (
    <div ref={ref} className="h-[85vh] sticky top-24 md:top-32 flex items-start justify-center">
      <motion.div
        style={{ scale, background: '#0A0A0A', position: 'relative', top: `${index * 28}px` }}
        className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#C8D8E2]/20 p-4 sm:p-6 md:p-8"
      >
        {/* Top row */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <span className="hero-heading font-black text-3xl sm:text-4xl md:text-5xl leading-none">{num}</span>
              <span className="text-[10px] font-mono uppercase tracking-widest border border-[#00D4FF]/30 text-[#00D4FF] px-2 py-0.5 rounded-full">
                {category}
              </span>
            </div>
            <h3
              className="text-[#C8D8E2] font-black uppercase tracking-tight"
              style={{ fontSize: 'clamp(1.3rem, 3vw, 2.5rem)' }}
            >
              {name}
            </h3>
            <p className="text-[#C8D8E2]/55 font-light text-sm leading-relaxed max-w-lg">
              {tagline}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {tech.map(t => <TechPill key={t} label={t} />)}
            </div>
          </div>

          <div className="flex-shrink-0">
            {comingSoon ? (
              <span className="text-[#C8D8E2]/30 text-xs font-mono uppercase tracking-widest">Coming Soon</span>
            ) : liveLabel && liveHref ? (
              <LiveProjectButton label={liveLabel} href={liveHref} target="_blank" />
            ) : null}
          </div>
        </div>

        {/* Image grid */}
        <div className="flex gap-3 sm:gap-4">
          {/* Left col — 2 stacked images */}
          <div className="flex flex-col gap-3 sm:gap-4 w-[40%]">
            <img
              src={images[0]}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full object-cover rounded-[30px] sm:rounded-[40px]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <img
              src={images[1]}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full object-cover rounded-[30px] sm:rounded-[40px]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>
          {/* Right col — 1 tall image */}
          <div className="flex-1">
            <img
              src={images[2]}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full object-cover rounded-[30px] sm:rounded-[40px] h-full"
              style={{ minHeight: 'clamp(290px, 38vw, 570px)' }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 -mt-10 sm:-mt-12 md:-mt-14 z-10 relative"
      style={{
        background: '#0A0A0A',
        borderRadius: '40px 40px 0 0',
      }}
    >
      {/* Section header */}
      <FadeIn delay={0} y={30} className="text-center mb-16 sm:mb-20">
        <p className="font-light uppercase tracking-[0.3em] text-[#C8D8E2]/50 text-sm sm:text-base mb-4 sm:mb-6">
          Selected
        </p>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      {/* Stacking cards */}
      <div>
        {cards.map((card, i) => (
          <StackingCard
            key={card.num}
            {...card}
            index={i}
            total={cards.length}
          />
        ))}
      </div>

      {/* View all CTA */}
      <FadeIn delay={0} y={30} className="text-center py-16 sm:py-20">
        <a
          href="#all-projects"
          className="hero-heading font-black uppercase block hover:opacity-80 transition-opacity duration-200"
          style={{ fontSize: 'clamp(1.5rem, 4vw, 3.5rem)' }}
        >
          See Everything I&apos;ve Built →
        </a>
        <p className="text-[#C8D8E2]/40 font-light uppercase tracking-widest text-xs mt-3">
          7 projects · 5 shipped to production
        </p>
      </FadeIn>
    </section>
  )
}
