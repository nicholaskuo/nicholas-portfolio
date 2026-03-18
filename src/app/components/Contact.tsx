import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, Linkedin, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission - in a real app, this would send to a backend
    alert('Thank you for your message! This is a demo form.');
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/nicholaskuo',
      link: 'https://www.linkedin.com/in/nicholaskuo/',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'nicholaskuo78@gmail.com',
      link: 'mailto:nicholaskuo78@gmail.com',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'New York City, NY',
      link: null,
    },
  ];

  return (
    <section id="contact" className="relative py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-white drop-shadow-lg">Get In Touch</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-white/80 via-yellow-300 to-orange-400 mx-auto mb-6"></div>
          <p className="text-lg text-white/90 max-w-2xl mx-auto drop-shadow">
            Let's connect and discuss how we can work together on exciting projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-2xl mb-6 text-white drop-shadow">Contact Information</h3>
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card 
                  key={index}
                  className="p-6 hover:shadow-lg transition-all duration-300 bg-white/90 backdrop-blur-sm border-white/20"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-orange-400 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="mb-1 text-[#1e3a5f]">{info.label}</h4>
                      {info.link ? (
                        <a 
                          href={info.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-700 hover:underline"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-muted-foreground">{info.value}</p>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Contact Form */}
          <Card className="p-8 bg-white/90 backdrop-blur-sm border-white/20">
            <h3 className="text-2xl mb-6 text-[#1e3a5f]">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-2 text-sm text-[#1e3a5f]">
                  Name
                </label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  required
                  className="bg-blue-50 border-blue-200 focus:border-blue-400"
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-2 text-sm text-[#1e3a5f]">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  required
                  className="bg-blue-50 border-blue-200 focus:border-blue-400"
                />
              </div>
              <div>
                <label htmlFor="message" className="block mb-2 text-sm text-[#1e3a5f]">
                  Message
                </label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project or just say hi!"
                  rows={5}
                  required
                  className="bg-blue-50 border-blue-200 focus:border-blue-400 resize-none"
                />
              </div>
              <Button 
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-700 hover:to-orange-600 text-white"
              >
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}