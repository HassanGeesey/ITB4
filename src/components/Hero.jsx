import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowDown, Users, FolderGit2, Heart } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { icon: Users, number: '25+', label: 'Students' },
    { icon: FolderGit2, number: '10+', label: 'Projects' },
    { icon: Heart, number: '1', label: 'Team' },
  ];

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 pb-12 px-4 bg-slate-950">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        {/* Grid */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
        {/* Gradient Orbs */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full blur-3xl opacity-20" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full blur-3xl opacity-15" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <Badge variant="outline" className="mb-6">
          Welcome to
        </Badge>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-6 tracking-tight text-white">
          IT
          <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
            batch4
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          A dedicated class of students focused on learning and applying Information Technology 
          in a practical and meaningful way, building strong digital foundations for the future.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button size="lg" onClick={() => scrollToSection('about')}>
            Learn More
            <ArrowDown className="h-4 w-4" />
          </Button>
          <Button variant="secondary" size="lg" onClick={() => scrollToSection('activities')}>
            Our Activities
          </Button>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-8 sm:gap-16">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center group">
                <div className="flex items-center justify-center mb-2">
                  <Icon className="h-5 w-5 text-blue-500 mr-2 group-hover:scale-110 transition-transform" />
                  <span className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                    {stat.number}
                  </span>
                </div>
                <span className="text-sm text-gray-500 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;
