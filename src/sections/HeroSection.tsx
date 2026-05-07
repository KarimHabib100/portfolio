import FadeIn from '../components/FadeIn'
import Magnet from '../components/Magnet'
import ContactButton from '../components/ContactButton'

const techBadges = [
  { label: 'LangGraph', pos: { top: '6%',    left: '-10%'  }, xDir: -20, delay: 0.85 },
  { label: 'RAG',       pos: { top: '6%',    right: '-8%'  }, xDir:  20, delay: 0.9  },
  { label: 'LangChain', pos: { top: '48%',   left: '-16%'  }, xDir: -20, delay: 1.05 },
  { label: 'PyTorch',   pos: { bottom: '28%',right: '-12%' }, xDir:  20, delay: 0.95 },
  { label: 'FastAPI',   pos: { bottom: '6%', right: '-12%' }, xDir:  20, delay: 1.0  },
]

const navLinks = ['About', 'Services', 'Projects', 'Contact']

export default function HeroSection() {
  return (
    <section
      className="h-screen flex flex-col relative"
      style={{ overflowX: 'clip', background: '#0A0A0A' }}
    >
      {/* Navbar */}
      <FadeIn delay={0} y={-20} className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
        <nav className="flex gap-3 sm:gap-6 md:gap-8 lg:gap-10">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-xs sm:text-sm md:text-lg lg:text-[1.4rem] text-[#C8D8E2] font-medium uppercase tracking-wider hover:opacity-70 transition-opacity duration-200"
            >
              {link}
            </a>
          ))}
        </nav>
        <a
          href="mailto:karim.hasan.habib@gmail.com"
          className="text-xs sm:text-sm md:text-base text-[#C8D8E2] font-medium uppercase tracking-wider hover:opacity-70 transition-opacity duration-200"
        >
          Hire Me
        </a>
      </FadeIn>

      {/* Hero Heading */}
      <div className="overflow-hidden px-6 md:px-10">
        <FadeIn delay={0.15} y={40}>
          <h1
            className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full mt-6 sm:mt-4 md:-mt-4 text-[13vw] sm:text-[14vw] md:text-[11vw] lg:text-[12.5vw]"
          >
            Hi, I&apos;m Karim
          </h1>
        </FadeIn>
      </div>

      {/* Portrait + Floating Badges — relative on mobile, absolute on md+ */}
      <div className="relative md:absolute mx-auto md:mx-0 md:left-1/2 md:-translate-x-1/2 md:z-10 md:bottom-0 w-[260px] sm:w-[340px] md:w-[420px] lg:w-[500px]">
        <FadeIn delay={0.6} y={30} className="relative">
          <Magnet padding={150} strength={3}>
            <img
              src="/portrait.png"
              alt="Karim Habib"
              className="w-full object-cover h-[80vw] sm:h-[75vw] md:h-auto"
              style={{ filter: 'grayscale(20%) contrast(1.05)', objectPosition: 'center center' }}
              loading="eager"
              decoding="async"
            />
          </Magnet>

          {/* Tech Badges — always visible, absolute relative to portrait wrapper */}
          {techBadges.map((badge) => (
            <div
              key={badge.label}
              className="absolute"
              style={badge.pos}
            >
              <FadeIn delay={badge.delay} x={badge.xDir} y={0}>
                <span
                  className="border border-[#00D4FF]/30 bg-[#00D4FF]/5 text-[#00D4FF] text-xs font-mono px-3 py-1 rounded-full animate-pulse"
                  style={{ animationDelay: `${(badge.delay - 0.85) * 1000}ms` }}
                >
                  {badge.label}
                </span>
              </FadeIn>
            </div>
          ))}
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="flex justify-between items-end md:flex-1 mt-6 md:mt-0 px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#C8D8E2] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[240px] md:max-w-[280px]"
            style={{ fontSize: 'clamp(0.7rem, 1.3vw, 1.4rem)' }}
          >
            an ai engineer who builds production systems — agentic pipelines, multimodal ai, and rag architectures that actually ship
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  )
}
