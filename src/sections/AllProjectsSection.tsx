import FadeIn from '../components/FadeIn'
import TechPill from '../components/TechPill'

interface Project {
  name: string
  year: string
  category: string
  oneliner: string
  tech: string[]
  image: string
  link?: { label: string; href: string }
}

const projects: Project[] = [
  {
    name: 'HireSight AI',
    year: '2026',
    category: 'Multimodal AI',
    oneliner: '3 parallel ML pipelines fuse facial emotion, vocal prosody, and NLP into timestamped interview intelligence.',
    tech: ['Python', 'FastAPI', 'Whisper', 'DeepFace', 'librosa', 'React', 'Recharts'],
    image: '/projects/hiresight-1.png',
  },
  {
    name: 'Furly',
    year: '2026',
    category: 'Agentic AI / Production',
    oneliner: 'Production pet affiliate platform. 4 LangGraph workflows, RAG chatbot, 12+ SEO articles/month on autopilot.',
    tech: ['LangGraph', 'RAG', 'pgvector', 'Claude Sonnet', 'FastAPI', 'Vercel'],
    image: '/projects/furly-1.png',
    link: { label: 'Visit furly.blog →', href: 'https://furly.blog' },
  },
  {
    name: 'MindfulMunch',
    year: '2026',
    category: 'AI SaaS',
    oneliner: 'Lebanese-focused dietary SaaS with a JIT synthesis engine that prevents LLM hallucination by growing its own recipe catalog.',
    tech: ['OpenAI', 'Supabase', 'Edge Functions', 'PostgreSQL', 'React'],
    image: '/projects/mindful-1.png',
  },
  {
    name: 'AAXL',
    year: '2026',
    category: 'Generative AI',
    oneliner: 'Upload your CV, get a full ATS analysis via Gemini API, and download both the report and an AI-rewritten CV optimized for the Saudi market.',
    tech: ['Gemini API', 'Python', 'React', 'PDF generation'],
    image: '/projects/aaxl-1.png',
  },
  {
    name: 'Deep Learning Face Recognition System',
    year: '2025',
    category: 'Computer Vision',
    oneliner: 'Benchmarked 3 CNN architectures on 13,000+ LFW images. EfficientNetB0 hit 99.22% accuracy at 5× fewer parameters than ResNet50.',
    tech: ['TensorFlow', 'Keras', 'PyTorch', 'OpenCV', 'Streamlit'],
    image: '/projects/face-1.png',
  },
  {
    name: 'UFC Fight Predictor',
    year: '2025',
    category: 'ML Systems',
    oneliner: 'ML classifier hitting 67% accuracy on UFC outcomes — beating the 60% expert baseline. Trained on 5,000+ records with SMOTE rebalancing.',
    tech: ['Scikit-learn', 'Pandas', 'SMOTE', 'Streamlit'],
    image: '/projects/ufc-1.png',
  },
  {
    name: 'Deepfake Detection System',
    year: '2025',
    category: 'Computer Vision',
    oneliner: 'Two-Stream MobileNetV2 + SRM filter architecture achieving 97%+ accuracy in distinguishing real from AI-generated facial video.',
    tech: ['TensorFlow', 'MobileNetV2', 'SRM Filters', 'Python'],
    image: '/projects/deepfake-1.png',
  },
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <FadeIn delay={index * 0.07} y={30}>
      <div className="rounded-[24px] sm:rounded-[30px] border border-[#C8D8E2]/10 bg-[#111111] p-5 sm:p-6 overflow-hidden transition-all duration-300 hover:border-[#C8D8E2]/25 hover:bg-[#141414] flex flex-col gap-4">
        {/* Screenshot */}
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          decoding="async"
          className="w-full object-cover rounded-[16px]"
          style={{ height: '180px' }}
        />

        {/* Category + year */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-widest font-mono border border-[#00D4FF]/30 text-[#00D4FF] px-2 py-0.5 rounded-full">
            {project.category}
          </span>
          <span className="text-[#C8D8E2]/30 text-xs font-light">{project.year}</span>
        </div>

        {/* Name */}
        <h3
          className="text-[#C8D8E2] font-black uppercase"
          style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)' }}
        >
          {project.name}
        </h3>

        {/* One-liner */}
        <p className="text-[#C8D8E2]/55 font-light text-sm leading-relaxed">
          {project.oneliner}
        </p>

        {/* Tech pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map(t => <TechPill key={t} label={t} />)}
        </div>

        {/* Link */}
        {project.link && (
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C8D8E2]/50 hover:text-[#C8D8E2] text-sm font-medium transition-colors duration-200 mt-auto"
          >
            {project.link.label}
          </a>
        )}
      </div>
    </FadeIn>
  )
}

export default function AllProjectsSection() {
  return (
    <section
      id="all-projects"
      className="px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ background: '#0A0A0A' }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          All Projects
        </h2>
      </FadeIn>
      <FadeIn delay={0.1} y={20}>
        <p className="text-[#C8D8E2]/40 font-light uppercase tracking-widest text-xs sm:text-sm text-center mt-4 mb-16 sm:mb-24">
          every system i&apos;ve built, from production to research
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 max-w-7xl mx-auto">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
