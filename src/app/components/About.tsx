import { Card } from './ui/card';
import { Code2, Lightbulb, Users, Rocket } from 'lucide-react';

export function About() {
  const values = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable and efficient code that stands the test of time.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Constantly exploring new technologies and creative solutions.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working effectively in teams to achieve common goals.',
    },
    {
      icon: Rocket,
      title: 'Impact',
      description: 'Building products that make a real difference.',
    },
  ];

  return (
    <section id="about" className="relative py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-white drop-shadow-lg">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-white/80 via-yellow-300 to-orange-400 mx-auto mb-6"></div>
          <p className="text-lg text-white/90 max-w-3xl mx-auto drop-shadow">
            I'm a passionate software engineer dedicated to crafting elegant solutions to complex problems. 
            With a strong foundation in modern web technologies and a commitment to continuous learning, 
            I strive to create impactful software that enhances user experiences.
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
              <p className="text-muted-foreground mb-4">
                With experience spanning various technologies and domains, I've developed a versatile skill set 
                that allows me to tackle challenges from multiple angles. My approach combines technical expertise 
                with a user-centric mindset.
              </p>
              <p className="text-muted-foreground">
                I'm always excited to take on new challenges and collaborate on innovative projects that push 
                the boundaries of what's possible with technology.
              </p>
            </div>
            <div className="relative h-64 md:h-80 rounded-xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1730130054404-c2bd8e7038c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzb2Z0d2FyZSUyMGVuZ2luZWVyJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3Mzc4MjQ1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Workspace"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}