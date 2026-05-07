import HeroSection from '../sections/HeroSection'
import MarqueeSection from '../sections/MarqueeSection'
import AboutSection from '../sections/AboutSection'
import ServicesSection from '../sections/ServicesSection'
import ProjectsSection from '../sections/ProjectsSection'
import AllProjectsSection from '../sections/AllProjectsSection'
import FooterSection from '../sections/FooterSection'

export default function Home() {
  return (
    <div style={{ background: '#0A0A0A', overflowX: 'clip' }}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <AllProjectsSection />
      <FooterSection />
    </div>
  )
}
