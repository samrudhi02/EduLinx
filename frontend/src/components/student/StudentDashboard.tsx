import { StudentScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  TrendingUp, Users, Briefcase, Award, 
  Target, Sparkles, Bell, BookOpen, Zap
} from 'lucide-react';
import { StudentBottomNav } from './StudentBottomNav';

interface StudentDashboardProps {
  navigateTo: (screen: StudentScreen) => void;
  theme: Theme;
}

export function StudentDashboard({ navigateTo, theme }: StudentDashboardProps) {
  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          card: 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
          text: 'text-gray-100',
          textMuted: 'text-gray-400',
          accent: '#2196f3',
          gradient: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)'
        };
      default: // light
        return {
          card: 'bg-white/80 backdrop-blur-md border-gray-200',
          text: 'text-gray-900',
          textMuted: 'text-gray-600',
          accent: '#2196f3',
          gradient: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)'
        };
    }
  };

  const tc = getThemeClasses();

  const careerReadinessScore = 78;

  const quickStats = [
    { label: 'Skills Completed', value: '12/20', icon: Award },
    { label: 'Active Mentors', value: '2', icon: Users },
    { label: 'Job Matches', value: '8', icon: Briefcase }
  ];

  const aiMentorRecommendations = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Senior ML Engineer @ TechCorp',
      specialty: 'Machine Learning',
      match: 95,
      experience: '8+ years'
    },
    {
      name: 'Rahul Sharma',
      role: 'Full Stack Developer @ StartupXYZ',
      specialty: 'Web Development',
      match: 89,
      experience: '5+ years'
    }
  ];

  const learningTracks = [
    { title: 'Data Structures & Algorithms', progress: 65, level: 'Intermediate' },
    { title: 'Machine Learning Fundamentals', progress: 45, level: 'Beginner' },
    { title: 'Full Stack Development', progress: 80, level: 'Advanced' }
  ];

  const recentOpportunities = [
    { 
      title: 'Software Engineer Intern',
      company: 'TechCorp Solutions',
      type: 'Internship',
      match: 92
    },
    { 
      title: 'Junior Data Analyst',
      company: 'DataFlow Inc',
      type: 'Full-time',
      match: 88
    }
  ];

  const gamificationStats = {
    points: 1250,
    streak: 7,
    level: 'Rising Star',
    rank: '12th in batch'
  };

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className={`text-2xl mb-1 ${tc.text}`}>Welcome, Priya! 👋</h1>
            <p className={`text-sm ${tc.textMuted}`}>Let's achieve your career goals</p>
          </div>
          <button className={`w-12 h-12 ${tc.card} border rounded-full flex items-center justify-center shadow-lg relative`}>
            <Bell className="w-5 h-5" style={{ color: tc.accent }} />
            <Badge className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center p-0 text-xs text-white border-2 border-white shadow-md" style={{
              background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)'
            }}>
              5
            </Badge>
          </button>
        </div>

        {/* Career Readiness Score */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>Career Readiness Score</h3>
              </div>
              <Badge className="text-white border-0 shadow-sm" style={{
                background: careerReadinessScore >= 75 
                  ? 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)'
                  : 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)'
              }}>
                {careerReadinessScore}%
              </Badge>
            </div>
            <Progress value={careerReadinessScore} className="h-3 mb-3" />
            <p className={`text-xs ${tc.textMuted}`}>
              Great progress! Complete 3 more skills to reach 85%
            </p>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          {quickStats.map((stat, idx) => (
            <div key={idx} className={`${tc.card} border rounded-2xl p-3 shadow-lg`}>
              <stat.icon className="w-4 h-4 mb-1" style={{ color: tc.accent }} />
              <p className="text-lg mb-0.5" style={{ color: tc.accent }}>{stat.value}</p>
              <p className={`text-xs ${tc.textMuted}`}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* AI Mentor Recommendations */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>AI Mentor Recommendations</h3>
              </div>
              <Button 
                variant="ghost" 
                className="text-xs h-auto p-0 hover:bg-transparent"
                style={{ color: tc.accent }}
                onClick={() => navigateTo('mentorship')}
              >
                View All →
              </Button>
            </div>

            <div className="space-y-3">
              {aiMentorRecommendations.map((mentor, idx) => (
                <Card 
                  key={idx}
                  className={`${tc.card} border shadow-sm rounded-xl overflow-hidden cursor-pointer hover:shadow-md transition-all`}
                  onClick={() => navigateTo('mentorship')}
                  style={{
                    borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : theme === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(166,124,82,0.2)'
                  }}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm shrink-0 shadow-md" style={{
                        background: tc.gradient
                      }}>
                        {mentor.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={`text-sm ${tc.text}`}>{mentor.name}</h4>
                          <Badge className="text-xs px-2 py-0.5 text-white border-0 shadow-sm" style={{
                            background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.9), rgba(25, 118, 210, 0.9))'
                          }}>
                            <Sparkles className="w-3 h-3 mr-1" />
                            {mentor.match}%
                          </Badge>
                        </div>
                        <p className={`text-xs ${tc.textMuted} mb-1`}>{mentor.role}</p>
                        <div className="flex gap-2 text-xs">
                          <Badge variant="outline" className={`px-2 py-0 border ${
                            theme === 'dark' 
                              ? 'bg-[rgba(33,150,243,0.1)] text-blue-300 border-[rgba(33,150,243,0.3)]'
                              : theme === 'light'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : 'bg-[rgba(33,150,243,0.1)] text-[#2196f3] border-[rgba(33,150,243,0.3)]'
                          }`}>
                            {mentor.specialty}
                          </Badge>
                          <span className={tc.textMuted}>{mentor.experience}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Learning Tracks */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>Learning & Career Tracks</h3>
              </div>
              <Button 
                variant="ghost" 
                className="text-xs h-auto p-0 hover:bg-transparent"
                style={{ color: tc.accent }}
                onClick={() => navigateTo('career')}
              >
                View All →
              </Button>
            </div>

            <div className="space-y-4">
              {learningTracks.map((track, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex-1">
                      <h4 className={`text-sm ${tc.text} mb-1`}>{track.title}</h4>
                      <Badge variant="outline" className={`text-xs px-2 py-0.5 border ${
                        theme === 'dark' 
                          ? 'bg-[rgba(255,152,0,0.1)] text-orange-300 border-[rgba(255,152,0,0.3)]'
                          : theme === 'light'
                          ? 'bg-orange-50 text-orange-700 border-orange-200'
                          : 'bg-[rgba(255,152,0,0.1)] text-[#ff9800] border-[rgba(255,152,0,0.3)]'
                      }`}>
                        {track.level}
                      </Badge>
                    </div>
                    <span className={`text-sm ${tc.text}`}>{track.progress}%</span>
                  </div>
                  <Progress value={track.progress} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Opportunities */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>Top Job Matches</h3>
              </div>
              <Button 
                variant="ghost" 
                className="text-xs h-auto p-0 hover:bg-transparent"
                style={{ color: tc.accent }}
                onClick={() => navigateTo('opportunities')}
              >
                View All →
              </Button>
            </div>

            <div className="space-y-3">
              {recentOpportunities.map((job, idx) => (
                <div key={idx} className={`p-3 rounded-xl border ${
                  theme === 'dark'
                    ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                    : theme === 'light'
                    ? 'bg-gray-50 border-gray-200'
                    : 'glass border-[rgba(166,124,82,0.2)]'
                }`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className={`text-sm ${tc.text} mb-1`}>{job.title}</h4>
                      <p className={`text-xs ${tc.textMuted}`}>{job.company}</p>
                    </div>
                    <Badge className="text-xs px-2 py-1 text-white border-0 shadow-sm" style={{
                      background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
                    }}>
                      {job.match}% match
                    </Badge>
                  </div>
                  <Badge variant="outline" className={`text-xs px-2 py-0.5 border ${
                    theme === 'dark' 
                      ? 'bg-[rgba(100,150,255,0.1)] text-blue-300 border-[rgba(100,150,255,0.3)]'
                      : theme === 'light'
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-[rgba(166,124,82,0.15)] text-[#a67c52] border-[rgba(166,124,82,0.3)]'
                  }`}>
                    {job.type}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Gamification Stats */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Your Achievements</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className={`p-3 rounded-xl text-center border ${
                theme === 'dark'
                  ? 'bg-[rgba(255,193,7,0.1)] border-[rgba(255,193,7,0.2)]'
                  : theme === 'light'
                  ? 'bg-amber-50 border-amber-200'
                  : 'bg-[rgba(255,193,7,0.08)] border-[rgba(255,193,7,0.2)]'
              }`}>
                <p className="text-2xl mb-1 text-[#ffc107]">{gamificationStats.points}</p>
                <p className={`text-xs ${tc.textMuted}`}>Total Points</p>
              </div>
              <div className={`p-3 rounded-xl text-center border ${
                theme === 'dark'
                  ? 'bg-[rgba(76,175,80,0.1)] border-[rgba(76,175,80,0.2)]'
                  : theme === 'light'
                  ? 'bg-green-50 border-green-200'
                  : 'bg-[rgba(76,175,80,0.08)] border-[rgba(76,175,80,0.2)]'
              }`}>
                <p className="text-2xl mb-1 text-[#4caf50]">{gamificationStats.streak} 🔥</p>
                <p className={`text-xs ${tc.textMuted}`}>Day Streak</p>
              </div>
              <div className="col-span-2 p-3 rounded-xl text-center" style={{
                background: theme === 'dark' 
                  ? 'rgba(33, 150, 243, 0.1)' 
                  : theme === 'light'
                  ? 'rgba(33, 150, 243, 0.08)'
                  : 'rgba(33, 150, 243, 0.1)'
              }}>
                <p className={`text-sm ${tc.text} mb-1`}>
                  Level: <span style={{ color: tc.accent }}>{gamificationStats.level}</span>
                </p>
                <p className={`text-xs ${tc.textMuted}`}>
                  Rank: {gamificationStats.rank}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <StudentBottomNav 
        currentScreen="dashboard" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}