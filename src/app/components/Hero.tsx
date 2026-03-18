import { Linkedin, Github } from 'lucide-react';
import { Button } from './ui/button';

function SubstackIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/>
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl mb-6 text-white drop-shadow-lg">
              Nicholas Kuo
            </h1>
            <p className="text-xl md:text-2xl text-blue-50 mb-8">
              Software Engineer @ Meta | UPenn Alum 
            </p>
          </div>

          <div className="flex gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-white/90 hover:bg-white text-blue-900 shadow-lg backdrop-blur-sm"
              onClick={() => window.open('https://www.linkedin.com/in/nicholaskuo/', '_blank')}
            >
              <Linkedin className="mr-2 h-5 w-5" />
              LinkedIn
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 hover:bg-white/20 border-white/30 text-white shadow-lg backdrop-blur-sm"
              onClick={() => window.open('https://github.com/nicholaskuo', '_blank')}
            >
              <Github className="mr-2 h-5 w-5" />
              GitHub
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 hover:bg-white/20 border-white/30 text-white shadow-lg backdrop-blur-sm"
              onClick={() => window.open('https://substack.com/@nickkuo', '_blank')}
            >
              <SubstackIcon className="mr-2 h-5 w-5" />
              Substack
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
}