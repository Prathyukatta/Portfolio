import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { WorldCanvas } from "./components/three/WorldCanvas";
import { LoadingCurtain } from "./components/ui/LoadingCurtain";
import { Navbar } from "./components/Navbar";
import { MobileMenu } from "./components/MobileMenu";
import { MouseSpotlight } from "./components/ui/MouseSpotlight";
import { Home } from "./components/sections/Home";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Experience } from "./components/sections/Experience";
import { Projects } from "./components/sections/Projects";
import { Education } from "./components/sections/Education";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/Footer";
import { ResumeModal } from "./components/ResumeModal";

const sectionIds = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "education",
  "contact",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#03050c] text-slate-100 relative">
        <LoadingCurtain />

        {/* Persistent Full-Viewport GSAP ScrollTrigger 3D World */}
        <WorldCanvas dragOffsetRef={dragOffsetRef} />

        <MouseSpotlight />

        <Navbar
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          onOpenResume={() => setResumeOpen(true)}
          activeSection={activeSection}
        />
        <MobileMenu
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main className="relative z-10">
          <Home
            onOpenResume={() => setResumeOpen(true)}
            dragOffsetRef={dragOffsetRef}
          />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>

        <Footer />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
