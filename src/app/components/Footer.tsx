import { Linkedin, Github, Mail, Heart } from 'lucide-react';

function SubstackIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/>
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/nicholaskuo/',
      label: 'LinkedIn',
    },
    {
      icon: Github,
      href: 'https://github.com/nicholaskuo',
      label: 'GitHub',
    },
    {
      icon: SubstackIcon,
      href: 'https://substack.com/@nickkuo',
      label: 'Substack',
    },
    {
      icon: Mail,
      href: 'mailto:nicholaskuo78@gmail.com',
      label: 'Email',
    },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-transparent to-black/30 backdrop-blur-sm text-white py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col items-center">
          {/* Social Links */}
          <div className="flex gap-6 mb-8">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label={link.label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-white/80 flex items-center gap-2 justify-center">
              © {currentYear} Nicholas Kuo. Made with <Heart className="h-4 w-4 text-orange-400 fill-orange-400" /> and passion
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}