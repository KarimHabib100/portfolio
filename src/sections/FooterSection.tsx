import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'

export default function FooterSection() {
  return (
    <footer
      id="contact"
      className="px-5 sm:px-8 md:px-10 py-12 sm:py-16"
      style={{
        background: '#0A0A0A',
        borderTop: '1px solid rgba(200, 216, 226, 0.08)',
      }}
    >
      {/* CTA */}
      <FadeIn delay={0} y={40} className="text-center mb-12 sm:mb-16">
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(2rem, 7vw, 7rem)' }}
        >
          Let&apos;s build something
        </h2>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight mb-8 sm:mb-10"
          style={{ fontSize: 'clamp(2rem, 7vw, 7rem)' }}
        >
          that actually ships.
        </h2>
        <ContactButton />
      </FadeIn>

      {/* Bottom bar */}
      <div
        className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-16 pt-8"
        style={{ borderTop: '1px solid rgba(200, 216, 226, 0.08)' }}
      >
        <span className="text-[#C8D8E2]/30 text-xs font-light">Karim Habib © 2026</span>
        <span className="text-[#C8D8E2]/20 text-xs font-light">Cairo, Egypt</span>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/KarimHabib100"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C8D8E2]/40 hover:text-[#C8D8E2] text-xs uppercase tracking-widest transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/karim-habib/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C8D8E2]/40 hover:text-[#C8D8E2] text-xs uppercase tracking-widest transition-colors duration-200"
          >
            LinkedIn
          </a>
          <a
            href="mailto:karim.hasan.habib@gmail.com"
            className="text-[#C8D8E2]/40 hover:text-[#C8D8E2] text-xs uppercase tracking-widest transition-colors duration-200"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
