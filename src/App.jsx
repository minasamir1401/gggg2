import React, { Suspense } from 'react';
import InteractiveBackground from './components/background/InteractiveBackground';
import LaserScrollProgress from './components/effects/LaserScrollProgress';

const Home = React.lazy(() => import('./components/home/Home'));
const Nav = React.lazy(() => import('./components/nav/Nav'));
const About = React.lazy(() => import('./components/about/About'));
const Skills = React.lazy(() => import('./components/skills/Skills'));
const Services = React.lazy(() => import('./components/services/Services'));
const Projects = React.lazy(() => import('./components/projects/Projects'));
const Process = React.lazy(() => import('./components/process/Process'));
const Testimonials = React.lazy(() => import('./components/testimonials/Testimonials'));
const Milestones = React.lazy(() => import('./components/milestones/Milestones'));
const FAQ = React.lazy(() => import('./components/faq/FAQ'));
const Context = React.lazy(() => import('./components/context/Context'));
const Footer = React.lazy(() => import('./components/footer/Footer'));

function App() {
  return (
    <>
      <LaserScrollProgress />
      <InteractiveBackground />
      <Suspense fallback={<div className="loading-screen">Loading Experience...</div>}>
        <Home />
        <Nav />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Process />
        <Testimonials />
        <Milestones />
        <FAQ />
        <Context />
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
