import { Linkedin, Mail, Github } from 'lucide-react';
import { Button } from './ui/button';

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
              Software Engineer | Problem Solver | Technology Enthusiast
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
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 hover:bg-white/20 border-white/30 text-white shadow-lg backdrop-blur-sm"
            >
              <Github className="mr-2 h-5 w-5" />
              GitHub
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}