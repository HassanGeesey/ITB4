import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Globe, 
  Code2, 
  Database, 
  Network, 
  Monitor, 
  Lightbulb,
  Target,
  Users,
  Briefcase
} from 'lucide-react';

const About = () => {
  const learningTopics = [
    { name: 'Computer Fundamentals', icon: Monitor, desc: 'Digital literacy & basics' },
    { name: 'Internet & Networking', icon: Network, desc: 'Connectivity basics' },
    { name: 'Software & OS', icon: Database, desc: 'Operating systems intro' },
    { name: 'Productivity Tools', icon: Briefcase, desc: 'Office suite mastery' },
    { name: 'Web Concepts', icon: Globe, desc: 'Basic programming' },
    { name: 'Problem Solving', icon: Lightbulb, desc: 'Logical thinking' },
  ];

  const values = [
    'Teamwork & Communication',
    'Discipline & Consistency',
    'Independent Thinking',
    'Responsible Tech Use',
    'Career Preparation'
  ];

  return (
    <section id="about" className="py-24 px-4 bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            About The Class
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">ITbatch4</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            ITB4 brings together students who are eager to understand how technology works and how it can 
            be used to solve real-world problems. The class balances theory and hands-on practice, ensuring 
            students do not only learn concepts but also apply them through exercises and activities.
          </p>
        </div>

        {/* Vision & Approach Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <Card className="bg-slate-900/50 border-blue-500/20">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                  <Target className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl text-white">Our Vision</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 leading-relaxed">
                The goal of IT Batch Four is to prepare students for the modern digital world by equipping 
                them with useful, real-life IT skills. The class aims to build confident learners who can 
                continue growing in technology, education, and professional environments.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-cyan-500/20">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <Users className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl text-white">Learning Approach</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 leading-relaxed">
                ITB4 follows a practical learning approach. Lessons are supported with examples, activities, 
                and small projects to help students fully understand each topic. Collaboration is encouraged, 
                allowing students to learn from one another and grow together as a team.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* What We Learn */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-white mb-8 text-center flex items-center justify-center gap-2">
            <Code2 className="h-6 w-6 text-blue-500" />
            What We Learn
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {learningTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <Card key={topic.name} className="group hover:border-blue-500/40 transition-colors">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors">
                        {topic.name}
                      </h4>
                      <p className="text-sm text-gray-400">{topic.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Skills & Values */}
        <div className="bg-slate-900/30 rounded-2xl p-8 border border-white/5">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Skills & Values</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {values.map((value, index) => (
              <div 
                key={index}
                className="px-6 py-3 rounded-full bg-slate-800 border border-white/10 text-gray-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors cursor-default"
              >
                {value}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
