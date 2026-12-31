import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { DeveloperSection } from './components/DeveloperSection'
import { DownloadSection } from './components/DownloadSection'
import { FAQSection } from './components/FAQSection'
import { FeaturesSection } from './components/FeaturesSection'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { OpenSourceSection } from './components/OpenSourceSection'
import { PrivacySection } from './components/PrivacySection'
import { ProblemSection } from './components/ProblemSection'
import { WorkflowSection } from './components/WorkflowSection'

export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-md bg-accent px-4 py-2 font-semibold text-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <ProblemSection />
          <FeaturesSection />
          <WorkflowSection />
          <PrivacySection />
          <DeveloperSection />
          <DownloadSection />
          <OpenSourceSection />
          <FAQSection />
          <FinalCTA />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
