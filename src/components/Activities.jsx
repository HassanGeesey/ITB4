import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Rocket, 
  Code, 
  Mic, 
  Trophy, 
  BookOpen, 
  Building2 
} from 'lucide-react';

const Activities = () => {
  const activities = [
    {
      id: 1,
      title: 'Practical Projects',
      description: 'Hands-on exercises and small projects to apply concepts learned in class to real-world scenarios.',
      icon: Rocket,
      tags: ['Hands-on', 'Application', 'Real-world'],
    },
    {
      id: 2,
      title: 'Collaborative Learning',
      description: 'Group activities and peer-to-peer learning where students grow together as a team.',
      icon: Code,
      tags: ['Teamwork', 'Peer Support', 'Growth'],
    },
    {
      id: 3,
      title: 'Skill Workshops',
      description: 'Focused sessions on essential IT tools, software, and emerging technologies.',
      icon: Mic,
      tags: ['Tools', 'Software', 'Tech Skills'],
    },
    {
      id: 4,
      title: 'Problem Solving',
      description: 'Activities designed to challenge logical thinking and develop creative solutions.',
      icon: Trophy,
      tags: ['Logic', 'Innovation', 'Critical Thinking'],
    },
    {
      id: 5,
      title: 'Study Groups',
      description: 'Collaborative sessions to reinforce theory and master complex topics together.',
      icon: BookOpen,
      tags: ['Theory', 'Mastery', 'Support'],
    },
    {
      id: 6,
      title: 'Career Preparation',
      description: 'Building foundations for future education and professional careers in the IT industry.',
      icon: Building2,
      tags: ['Career', 'Future', 'Professionalism'],
    },
  ];

  return (
    <section id="activities" className="py-24 px-4 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            How We Learn
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Our <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Activities</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            ITB4 balances theory with hands-on practice through engaging activities and projects.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity) => {
            const Icon = activity.icon;
            return (
              <Card key={activity.id} className="group relative overflow-hidden">
                {/* Top Gradient Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <CardHeader>
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 w-fit mb-4 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <Icon className="h-7 w-7" />
                  </div>
                  <CardTitle className="text-white">{activity.title}</CardTitle>
                  <CardDescription className="text-base text-gray-400">
                    {activity.description}
                  </CardDescription>
                </CardHeader>
                
                <CardFooter className="flex flex-wrap gap-2">
                  {activity.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Activities;
