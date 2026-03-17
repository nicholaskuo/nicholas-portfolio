import { AnimatedSky } from './components/AnimatedSky';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="size-full relative">
      <AnimatedSky />
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}