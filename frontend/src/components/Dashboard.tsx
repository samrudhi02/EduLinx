import { Screen } from '../App';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  Target, Users, Briefcase, MessageSquare, 
  Sparkles, Flame, Trophy, ChevronRight,
  TrendingUp, BookOpen, Award, Zap
} from 'lucide-react';

interface DashboardProps {
  navigateTo: (screen: Screen) => void;
}

export function Dashboard({ navigateTo }: DashboardProps) {
  const careerReadiness = 68;
  const xp = 2450;
  const level = 7;
  const streak = 12;

  const aiMentors = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Senior ML Engineer',
      company: 'Google',
      match: 95,
      expertise: 'AI/ML',
      avatar: 'SC'
    },
    {
      name: 'Raj Kumar',
      role: 'Tech Lead',
      company: 'Microsoft',
      match: 88,
      expertise: 'Cloud',
      avatar: 'RK'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Product Manager',
      company: 'Meta',
      match: 82,
      expertise: 'Product',
      avatar: 'ER'
    }
  ];

  const quickActions = [
    {
      icon: Users,
      label: 'Mentorship',
      color: 'from-purple-500 to-purple-600',
      screen: 'alumni' as Screen
    },
    {
      icon: Target,
      label: 'Career Prep',
      color: 'from-blue-500 to-blue-600',
      screen: 'career' as Screen
    },
    {
      icon: Briefcase,
      label: 'Jobs',
      color: 'from-indigo-500 to-indigo-600',
      screen: 'jobs' as Screen
    },
    {
      icon: MessageSquare,
      label: 'Soft Skills',
      color: 'from-pink-500 to-pink-600',
      screen: 'ai-features' as Screen
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 pt-8 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-white text-2xl mb-1">Hey, Alex! 👋</h1>
            <p className="text-purple-100 text-sm">Ready to level up today?</p>
          </div>
          <button 
            onClick={() => navigateTo('profile')}
            className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white">
              A
            </div>
          </button>
        </div>

        {/* Stats Bar */}
        <div className="flex gap-3">
          <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-yellow-300" />
              <span className="text-xs text-purple-100">XP</span>
            </div>
            <p className="text-white">{xp.toLocaleString()}</p>
          </div>
          
          <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <Trophy className="w-4 h-4 text-yellow-300" />
              <span className="text-xs text-purple-100">Level</span>
            </div>
            <p className="text-white">{level}</p>
          </div>
          
          <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <Flame className="w-4 h-4 text-orange-300" />
              <span className="text-xs text-purple-100">Streak</span>
            </div>
            <p className="text-white">{streak} days</p>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        {/* Career Readiness Score */}
        <Card className="mt-6 border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="mb-1">Career Readiness Score</h3>
                <p className="text-xs text-gray-500">Based on AI analysis</p>
              </div>
              <Sparkles className="w-5 h-5 text-purple-600" />
            </div>

            <div className="flex items-center gap-6">
              {/* Circular Progress */}
              <div className="relative w-24 h-24 shrink-0">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    strokeDashoffset={`${2 * Math.PI * 40 * (1 - careerReadiness / 100)}`}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#9333ea" />
                      <stop offset="100%" stopColor="#2563eb" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl text-gray-800">{careerReadiness}%</span>
                </div>
              </div>

              <div className="flex-1">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Technical Skills</span>
                    <span className="text-gray-800">72%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Soft Skills</span>
                    <span className="text-gray-800">65%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Resume Quality</span>
                    <span className="text-gray-800">67%</span>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  className="text-xs text-purple-600 mt-2 p-0 h-auto"
                  onClick={() => navigateTo('ai-features')}
                >
                  View AI Analysis <ChevronRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Recommended Mentors */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3>AI Recommended Mentors</h3>
              <p className="text-xs text-gray-500">Based on your interests</p>
            </div>
            <Button 
              variant="ghost" 
              className="text-xs text-purple-600 p-0 h-auto"
              onClick={() => navigateTo('alumni')}
            >
              View All
            </Button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2 -mx-6 px-6 snap-x snap-mandatory">
            {aiMentors.map((mentor, idx) => (
              <Card 
                key={idx}
                className="min-w-[280px] border-0 shadow-md snap-start cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => navigateTo('alumni')}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white shrink-0">
                      {mentor.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm truncate">{mentor.name}</h4>
                      <p className="text-xs text-gray-600 truncate">{mentor.role}</p>
                      <p className="text-xs text-gray-500 truncate">{mentor.company}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-lg shrink-0">
                      <Sparkles className="w-3 h-3 text-green-600" />
                      <span className="text-xs text-green-700">{mentor.match}%</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-600">{mentor.expertise}</span>
                    </div>
                    <Button size="sm" className="h-7 text-xs bg-gradient-to-r from-purple-600 to-blue-600">
                      Connect
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6">
          <h3 className="mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, idx) => (
              <Card
                key={idx}
                className="border-0 shadow-md cursor-pointer hover:shadow-lg transition-all active:scale-95"
                onClick={() => navigateTo(action.screen)}
              >
                <CardContent className="p-0">
                  <div className={`bg-gradient-to-br ${action.color} p-4 rounded-t-xl`}>
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
                      <action.icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-white text-sm">{action.label}</p>
                  </div>
                  <div className="p-3 bg-white rounded-b-xl">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Explore</span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Today's Focus */}
        <Card className="mt-6 border-0 shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <Target className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h4 className="text-sm">Today's Learning Goal</h4>
                <p className="text-xs text-gray-500">Complete 3 tasks</p>
              </div>
            </div>
            <Progress value={66} className="h-2 mb-2" />
            <p className="text-xs text-gray-600">2 of 3 tasks completed</p>
          </CardContent>
        </Card>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
          <div className="max-w-md mx-auto flex justify-around py-3 px-6">
            <button className="flex flex-col items-center gap-1">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs text-purple-600">Home</span>
            </button>
            
            <button 
              onClick={() => navigateTo('career')}
              className="flex flex-col items-center gap-1"
            >
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-gray-600" />
              </div>
              <span className="text-xs text-gray-600">Learn</span>
            </button>
            
            <button 
              onClick={() => navigateTo('gamification')}
              className="flex flex-col items-center gap-1"
            >
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Award className="w-5 h-5 text-gray-600" />
              </div>
              <span className="text-xs text-gray-600">Progress</span>
            </button>
            
            <button 
              onClick={() => navigateTo('profile')}
              className="flex flex-col items-center gap-1"
            >
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600">
                A
              </div>
              <span className="text-xs text-gray-600">Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
