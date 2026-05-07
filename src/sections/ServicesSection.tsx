import FadeIn from '../components/FadeIn'

const services = [
  {
    num: '01',
    name: 'Agentic AI Systems',
    desc: 'Multi-agent LangGraph pipelines with self-correcting logic, RAG architectures, LLM streaming, and production deployment with full observability via LangSmith tracing.',
  },
  {
    num: '02',
    name: 'LLM Engineering',
    desc: 'Prompt architecture, hallucination prevention, JIT synthesis pipelines, anti-injection security layers, and structured output validation for real-world AI products.',
  },
  {
    num: '03',
    name: 'Computer Vision',
    desc: 'CNN architecture benchmarking, transfer learning pipelines, deepfake detection, face recognition, and multimodal signal fusion from video and image sources.',
  },
  {
    num: '04',
    name: 'AI SaaS Development',
    desc: 'End-to-end AI product delivery — from system architecture and FastAPI backend to React frontend — with cloud deployment, JWT auth, and row-level security.',
  },
  {
    num: '05',
    name: 'ML Systems & Analysis',
    desc: 'Supervised and unsupervised learning pipelines, signal fusion scoring, multimodal behavioral analysis, and interpretable ML dashboards for real users.',
  },
]

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{
        background: '#FFFFFF',
        borderRadius: '40px 40px 0 0',
      }}
    >
      <style>{`
        @media (min-width: 640px) {
          .services-section-inner { border-radius: 50px 50px 0 0; }
        }
        @media (min-width: 768px) {
          .services-section-inner { border-radius: 60px 60px 0 0; }
        }
      `}</style>

      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {services.map((svc, i) => (
          <FadeIn key={svc.num} delay={i * 0.1} y={30}>
            <div
              className="flex flex-col sm:flex-row gap-4 sm:gap-8 md:gap-12 py-8 sm:py-10 md:py-12"
              style={{ borderTop: '1px solid rgba(12,12,12,0.15)' }}
            >
              {/* Number */}
              <div
                className="text-[#0C0C0C] font-black leading-none flex-shrink-0"
                style={{ fontSize: 'clamp(2.5rem, 8vw, 120px)' }}
              >
                {svc.num}
              </div>

              {/* Text */}
              <div className="flex flex-col justify-center gap-2">
                <h3
                  className="text-[#0C0C0C] font-medium uppercase"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {svc.name}
                </h3>
                <p
                  className="text-[#0C0C0C] font-light leading-relaxed max-w-2xl"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)', opacity: 0.6 }}
                >
                  {svc.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
        <div style={{ borderTop: '1px solid rgba(12,12,12,0.15)' }} />
      </div>
    </section>
  )
}
