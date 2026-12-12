import { MotionConfig } from 'framer-motion';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import MobileActionBar from './components/layout/MobileActionBar.jsx';
import Hero from './components/sections/Hero.jsx';
import AtAGlance from './components/sections/AtAGlance.jsx';
import About from './components/sections/About.jsx';
import Experience from './components/sections/Experience.jsx';
import Projects from './components/sections/Projects.jsx';
import MLSpotlight from './components/sections/MLSpotlight.jsx';
import Skills from './components/sections/Skills.jsx';
import Education from './components/sections/Education.jsx';
import Contact from './components/sections/Contact.jsx';
import { ResumeProvider } from './hooks/useResume.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ResumeProvider>
        <div className="noise relative min-h-screen overflow-x-clip">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink-800 focus:px-4 focus:py-2 focus:text-sm"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">
            <Hero />
            <AtAGlance />
            <About />
            <Experience />
            <Projects />
            <MLSpotlight />
            <Skills />
            <Education />
            <Contact />
          </main>
          <Footer />
          <MobileActionBar />
        </div>
      </ResumeProvider>
    </MotionConfig>
  );
}
