import { Card } from './ui/card';
import { Badge } from './ui/badge';

export function Skills() {
  const skillCategories = [
    {
      category: 'Frontend Development',
      color: 'from-blue-500 to-cyan-500',
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'HTML/CSS', 'JavaScript'],
    },
    {
      category: 'Backend Development',
      color: 'from-orange-500 to-yellow-500',
      skills: ['Node.js', 'Python', 'REST APIs', 'GraphQL', 'PostgreSQL', 'MongoDB'],
    },
    {
      category: 'Tools & Technologies',
      color: 'from-pink-500 to-purple-500',
      skills: ['Git', 'Docker', 'AWS', 'CI/CD', 'Agile', 'Testing'],
    },
    {
      category: 'Soft Skills',
      color: 'from-indigo-500 to-blue-500',
      skills: ['Problem Solving', 'Communication', 'Team Leadership', 'Critical Thinking', 'Adaptability', 'Time Management'],
    },
  ];

  return (
    <section id="skills" className="relative py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-white drop-shadow-lg">Skills & Expertise</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-white/80 via-yellow-300 to-orange-400 mx-auto mb-6"></div>
          <p className="text-lg text-white/90 max-w-2xl mx-auto drop-shadow">
            A comprehensive toolkit built through continuous learning and hands-on experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-xl transition-all duration-300 bg-white/90 backdrop-blur-sm border-white/20"
            >
              <div className="flex items-center mb-4">
                <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${category.color} mr-3`}></div>
                <h3 className="text-[#1e3a5f]">{category.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge 
                    key={skillIndex}
                    variant="secondary"
                    className="bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}