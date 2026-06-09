import { useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MembershipSection from './components/MembershipSection';
import ProgramsSection from './components/ProgramsSection';
import FacilitySection from './components/FacilitySection';
import ScheduleSection from './components/ScheduleSection';
import TransformationSection from './components/TransformationSection';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Intersection Observer for scroll reveal animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      section.classList.add('reveal');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <MembershipSection />
        <ProgramsSection />
        <FacilitySection />
        <ScheduleSection />
        <TransformationSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
