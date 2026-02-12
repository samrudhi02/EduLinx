import { AlumniScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Users, TrendingUp, Award, Bell, 
  Star, MessageSquare, CheckCircle2, Target
} from 'lucide-react';
import { AlumniBottomNav } from './AlumniBottomNav';

interface AlumniDashboardProps {
  navigateTo: (screen: AlumniScreen) => void;
  theme: Theme;
}

export function AlumniDashboard({ navigateTo, theme }: AlumniDashboardProps) {
  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          card: 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
          text: 'text-gray-100',
          textMuted: 'text-gray-400',
          accent: '#9c27b0',
          gradient: 'linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)'
        };
      default: // light
        return {
          card: 'bg-white/80 backdrop-blur-md border-gray-200',
          text: 'text-gray-900',
          textMuted: 'text-gray-600',
          accent: '#9c27b0',
          gradient: 'linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)'
        };
    }
  };

  const tc = getThemeClasses();

  const mentorEffectivenessScore = 88;

  const quickStats = [
    { label: 'Active Students', value: '12', icon: Users },
    { label: 'Sessions This Month', value: '8', icon: MessageSquare },
    { label: 'Successful Referrals', value: '5', icon: Award }
  ];

  const pendingRequests = [
    {
      name: 'Priya Sharma',
      batch: '2024',
      interest: 'Machine Learning Career Guidance',
      skills: ['Python', 'ML', 'TensorFlow'],
      match: 95
    },
    {
      name: 'Rahul Kumar',
      batch: '2024',
      interest: 'Full Stack Development Mentorship',
      skills: ['React', 'Node.js', 'AWS'],
      match: 89
    }
  ];

  const activeStudents = [
    {
      name: 'Sarah Chen',
      progress: 75,
      sessionsCompleted: 6,
      nextSession: 'Tomorrow, 4 PM',
      status: 'on-track'
    },
    {
      name: 'Amit Patel',
      progress: 60,
      sessionsCompleted: 4,
      nextSession: 'Friday, 3 PM',
      status: 'needs-attention'
    },
    {
      name: 'Lisa Wang',
      progress: 90,
      sessionsCompleted: 8,
      nextSession: 'Next Week',
      status: 'excellent'
    }
  ];

  const recognitionStats = {
    totalImpact: 47,
    rating: 4.8,
    endorsements: 23,
    badges: ['Top Mentor', 'Career Guide', 'Tech Expert']
  };

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className={`text-2xl mb-1 ${tc.text}`}>Welcome, Dr. Sarah! 👋</h1>
            <p className={`text-sm ${tc.textMuted}`}>Making an impact through mentorship</p>
          </div>
          <button className={`w-12 h-12 ${tc.card} border rounded-full flex items-center justify-center shadow-lg relative`}>
            <Bell className="w-5 h-5" style={{ color: tc.accent }} />
            <Badge className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center p-0 text-xs text-white border-2 border-white shadow-md" style={{
              background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)'
            }}>
              4
            </Badge>
          </button>
        </div>

        {/* Mentor Effectiveness Score */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>Mentor Effectiveness Score</h3>
              </div>
              <Badge className="text-white border-0 shadow-sm" style={{
                background: mentorEffectivenessScore >= 85 
                  ? 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)'
                  : 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)'
              }}>
                {mentorEffectivenessScore}%
              </Badge>
            </div>
            <Progress value={mentorEffectivenessScore} className="h-3 mb-3" />
            <div className="flex items-center justify-between text-xs">
              <span className={tc.textMuted}>Based on student feedback & outcomes</span>
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 text-[#ffc107] fill-[#ffc107]" />
                <span className={tc.text}>{recognitionStats.rating}/5.0</span>
              </div>
            </div>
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
        {/* Pending Mentorship Requests */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>New Mentorship Requests</h3>
              </div>
              <Badge className="text-white border-0 shadow-sm" style={{
                background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)'
              }}>
                {pendingRequests.length} New
              </Badge>
            </div>

            <div className="space-y-3">
              {pendingRequests.map((request, idx) => (
                <Card 
                  key={idx}
                  className={`${tc.card} border shadow-sm rounded-xl overflow-hidden`}
                  style={{
                    borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : theme === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(166,124,82,0.2)'
                  }}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm shrink-0 shadow-md" style={{
                        background: tc.gradient
                      }}>
                        {request.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={`text-sm ${tc.text}`}>{request.name}</h4>
                          <Badge className="text-xs px-2 py-0.5 text-white border-0 shadow-sm" style={{
                            background: 'linear-gradient(135deg, rgba(156, 39, 176, 0.9), rgba(123, 31, 162, 0.9))'
                          }}>
                            {request.match}% match
                          </Badge>
                        </div>
                        <p className={`text-xs ${tc.textMuted} mb-2`}>Batch {request.batch} • {request.interest}</p>
                        <div className="flex flex-wrap gap-1">
                          {request.skills.map((skill, i) => (
                            <Badge key={i} variant="outline" className={`text-xs px-2 py-0 border ${
                              theme === 'dark' 
                                ? 'bg-[rgba(156,39,176,0.1)] text-purple-300 border-[rgba(156,39,176,0.3)]'
                                : theme === 'light'
                                ? 'bg-purple-50 text-purple-700 border-purple-200'
                                : 'bg-[rgba(156,39,176,0.1)] text-[#9c27b0] border-[rgba(156,39,176,0.3)]'
                            }`}>
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        className="flex-1 text-white rounded-lg shadow-sm"
                        style={{ background: tc.gradient }}
                      >
                        Accept
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1 rounded-lg border"
                        style={{ borderColor: tc.accent, color: tc.accent }}
                      >
                        View Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button 
              variant="ghost" 
              className="w-full mt-3 text-sm h-auto p-2 hover:bg-transparent"
              style={{ color: tc.accent }}
              onClick={() => navigateTo('mentorship')}
            >
              View All Requests →
            </Button>
          </CardContent>
        </Card>

        {/* Active Students Tracking */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>Student Progress Tracking</h3>
              </div>
              <Button 
                variant="ghost" 
                className="text-xs h-auto p-0 hover:bg-transparent"
                style={{ color: tc.accent }}
                onClick={() => navigateTo('students')}
              >
                View All →
              </Button>
            </div>

            <div className="space-y-4">
              {activeStudents.map((student, idx) => (
                <div key={idx} className={`p-3 rounded-xl border ${
                  theme === 'dark'
                    ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                    : theme === 'light'
                    ? 'bg-gray-50 border-gray-200'
                    : 'glass border-[rgba(166,124,82,0.2)]'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <h4 className={`text-sm ${tc.text}`}>{student.name}</h4>
                      {student.status === 'excellent' && (
                        <CheckCircle2 className="w-4 h-4 text-[#4caf50]" />
                      )}
                    </div>
                    <Badge variant="outline" className={`text-xs px-2 py-0.5 border ${
                      student.status === 'excellent'
                        ? theme === 'dark' 
                          ? 'bg-[rgba(76,175,80,0.1)] text-green-300 border-[rgba(76,175,80,0.3)]'
                          : theme === 'light'
                          ? 'bg-green-50 text-green-700 border-green-200'
                          : 'bg-[rgba(76,175,80,0.1)] text-[#4caf50] border-[rgba(76,175,80,0.3)]'
                        : student.status === 'needs-attention'
                        ? theme === 'dark' 
                          ? 'bg-[rgba(255,152,0,0.1)] text-orange-300 border-[rgba(255,152,0,0.3)]'
                          : theme === 'light'
                          ? 'bg-orange-50 text-orange-700 border-orange-200'
                          : 'bg-[rgba(255,152,0,0.1)] text-[#ff9800] border-[rgba(255,152,0,0.3)]'
                        : theme === 'dark' 
                          ? 'bg-[rgba(33,150,243,0.1)] text-blue-300 border-[rgba(33,150,243,0.3)]'
                          : theme === 'light'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-[rgba(33,150,243,0.1)] text-[#2196f3] border-[rgba(33,150,243,0.3)]'
                    }`}>
                      {student.status.replace('-', ' ')}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className={tc.textMuted}>Progress: {student.progress}%</span>
                    <span className={tc.textMuted}>{student.sessionsCompleted} sessions</span>
                  </div>
                  <Progress value={student.progress} className="h-2 mb-2" />
                  <p className={`text-xs ${tc.textMuted}`}>Next session: {student.nextSession}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recognition & Impact */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Recognition & Impact</h3>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center">
                <p className="text-2xl mb-1" style={{ color: tc.accent }}>{recognitionStats.totalImpact}</p>
                <p className={`text-xs ${tc.textMuted}`}>Students Helped</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Star className="w-5 h-5 text-[#ffc107] fill-[#ffc107]" />
                  <p className="text-2xl" style={{ color: tc.accent }}>{recognitionStats.rating}</p>
                </div>
                <p className={`text-xs ${tc.textMuted}`}>Avg Rating</p>
              </div>
              <div className="text-center">
                <p className="text-2xl mb-1" style={{ color: tc.accent }}>{recognitionStats.endorsements}</p>
                <p className={`text-xs ${tc.textMuted}`}>Endorsements</p>
              </div>
            </div>

            <div>
              <p className={`text-xs ${tc.textMuted} mb-2`}>Achievement Badges</p>
              <div className="flex flex-wrap gap-2">
                {recognitionStats.badges.map((badge, idx) => (
                  <Badge
                    key={idx}
                    className={`px-3 py-1 border ${
                      theme === 'dark' 
                        ? 'bg-[rgba(255,193,7,0.1)] text-amber-300 border-[rgba(255,193,7,0.3)]'
                        : theme === 'light'
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-[rgba(255,193,7,0.1)] text-[#ffc107] border-[rgba(255,193,7,0.3)]'
                    }`}
                  >
                    <Award className="w-3 h-3 mr-1" />
                    {badge}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <AlumniBottomNav 
        currentScreen="dashboard" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}