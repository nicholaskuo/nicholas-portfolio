import { Card } from './ui/card';
import { Zap, Globe, Sparkles, Layers } from 'lucide-react';
import NickPhoto from '../../NickPhoto.jpeg';

export function About() {
  const values = [
    {
      icon: Zap,
      title: 'Systems at Scale',
      description: 'Engineered a Rust-powered graph traversal that detects 15M+ sensitive data flows across Meta\'s infrastructure — in under 90 minutes.',
    },
    {
      icon: Globe,
      title: 'Tech for Good',
      description: 'From scaling electric mobility in Nairobi, Kenya for United Nations to using Computer Vision to tag endangered sea lions in the Galápagos — I build technology as a force for global change.',
    },
    {
      icon: Sparkles,
      title: 'GenAI Infrastructure',
      description: 'Building the data governance backbone behind Meta\'s LLMs — ensuring the world\'s most powerful AI trains on the right data, at scale.',
    },
    {
      icon: Layers,
      title: 'Full-Stack Depth',
      description: 'SwiftUI iOS apps to distributed Rust backends to Apache Spark ML pipelines — comfortable at every layer of the stack.',
    },
  ];

  return (
    <section id="about" className="relative py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-white drop-shadow-lg">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-white/80 via-yellow-300 to-orange-400 mx-auto mb-6"></div>
          <p className="text-lg text-white/90 max-w-3xl mx-auto drop-shadow">
            Software Engineer at Meta working on AI Data Infrastructure. 
          </p>
          <p className="text-lg text-white/90 max-w-3xl mx-auto drop-shadow mt-2">
            Master's and Bachelor's graduate from the University of Pennsylvania.
          </p>
          <p className="text-lg text-white/90 max-w-3xl mx-auto drop-shadow mt-2">
            Love building distributed systems, agentic AI, and tech that drives real-world impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card 
                key={index}
                className="p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white/90 backdrop-blur-sm border-white/20"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-orange-400 mb-4">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="mb-2 text-[#1e3a5f]">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </Card>
            );
          })}
        </div>

        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 md:p-12 shadow-xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl mb-4 text-[#1e3a5f]">Professional Background</h3>
              <p className="text-muted-foreground mb-2">
                <span className="font-semibold text-[#1e3a5f]">University of Pennsylvania</span> — M.S. & B.S. in Computer and Information Science (GPA: 3.98, Summa Cum Laude)
              </p>
              <p className="text-muted-foreground mb-4">
                Currently at Meta on the AI Data Infrastructure team, building distributed-system data governance tools
                that track data entering Meta's GenAI and ML models.
              </p>
            </div>
            <div className="relative h-64 md:h-80 rounded-xl overflow-hidden shadow-xl">
              <img
                src={NickPhoto}
                alt="Nicholas Kuo"
                className="w-full h-full object-cover" style={{ objectPosition: '50% 80%' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}