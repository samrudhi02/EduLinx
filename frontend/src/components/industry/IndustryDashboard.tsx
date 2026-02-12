import { IndustryScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Plus, Users, Sparkles, TrendingUp, 
  FileText, Award, Bell, Brain
} from 'lucide-react';
import { BottomNav } from './BottomNav';

interface IndustryDashboardProps {
  navigateTo: (screen: IndustryScreen) => void;
  theme: Theme;
}

export function IndustryDashboard({ navigateTo, theme }: IndustryDashboardProps) {
  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          card: 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
          text: 'text-gray-100',
          textMuted: 'text-gray-400',
          accent: '#4caf50',
          gradient: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)'
        };
      case 'light':
        return {
          card: 'bg-white/80 backdrop-blur-md border-gray-200',
          text: 'text-gray-900',
          textMuted: 'text-gray-600',
          accent: '#4caf50',
          gradient: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)'
        };
      default:
        return {
          card: 'glass-card',
          text: 'text-[#4a3f35]',
          textMuted: 'text-[#8b7d6b]',
          accent: '#4caf50',
          gradient: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)'
        };
    }
  };

  const tc = getThemeClasses();

  const stats = [
    { label: 'Active Jobs', value: 8, icon: FileText },
    { label: 'New Applicants', value: 23, icon: Users, hasNotif: true },
    { label: 'Shortlisted', value: 12, icon: Award }
  ];

  const aiRecommendations = [
    {
      name: 'Priya Sharma',
      score: 94,
      skills: ['Python', 'ML', 'TensorFlow'],
      batch: '2024',
      match: 'AI Engineer Position'
    },
    {
      name: 'Rahul Kumar',
      score: 92,
      skills: ['React', 'Node.js', 'AWS'],
      batch: '2024',
      match: 'Full Stack Developer'
    },
    {
      name: 'Sarah Chen',
      score: 89,
      skills: ['Java', 'Spring Boot', 'Docker'],
      batch: '2025',
      match: 'Backend Developer'
    }
  ];

  const referralCandidates = [
    { name: 'Amit Patel', referredBy: 'Dr. Rajesh (Alumni)', position: 'Data Analyst' },
    { name: 'Lisa Wang', referredBy: 'Prof. Kumar (Alumni)', position: 'ML Engineer' }
  ];

  const quickActions = [
    { icon: Plus, label: 'Post New Job', screen: 'opportunities' as IndustryScreen, color: '#4caf50' },
    { icon: Users, label: 'View Applicants', screen: 'applicants' as IndustryScreen, color: '#2196f3' },
    { icon: Brain, label: 'AI Insights', screen: 'ai-intelligence' as IndustryScreen, color: '#9c27b0' }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className={`text-2xl mb-1 ${tc.text}`}>Welcome, TechCorp! 👋</h1>
            <p className={`text-sm ${tc.textMuted}`}>Find your next great hire</p>
          </div>
          <button className={`w-12 h-12 ${tc.card} border rounded-full flex items-center justify-center shadow-lg relative`}>
            <Bell className="w-5 h-5" style={{ color: tc.accent }} />
            <Badge className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center p-0 text-xs text-white border-2 border-white shadow-md" style={{
              background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)'
            }}>
              3
            </Badge>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, idx) => (
            <div key={idx} className={`${tc.card} border rounded-2xl p-3 shadow-lg relative`}>
              {stat.hasNotif && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center p-0 text-xs text-white border-2 border-white shadow-md" style={{
                  background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)'
                }}>
                  !
                </Badge>
              )}
              <stat.icon className="w-4 h-4 mb-1" style={{ color: tc.accent }} />
              <p className="text-2xl mb-0.5" style={{ color: tc.accent }}>{stat.value}</p>
              <p className={`text-xs ${tc.textMuted}`}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className={`${tc.text} mb-4`}>Quick Actions</h3>
          <div className="grid grid-cols-3 gap-3">
            {quickActions.map((action, idx) => (
              <Card
                key={idx}
                className={`${tc.card} border-0 shadow-md rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg transition-all active:scale-95`}
                onClick={() => navigateTo(action.screen)}
              >
                <CardContent className="p-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 shadow-sm" style={{
                    background: theme === 'dark' 
                      ? `${action.color}22`
                      : theme === 'light'
                      ? `${action.color}15`
                      : `${action.color}22`
                  }}>
                    <action.icon className="w-6 h-6" style={{ color: action.color }} />
                  </div>
                  <p className={`text-xs ${tc.text} leading-tight`}>{action.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>AI-Recommended Candidates</h3>
              </div>
              <Button 
                variant="ghost" 
                className="text-xs h-auto p-0 hover:bg-transparent"
                style={{ color: tc.accent }}
                onClick={() => navigateTo('ai-intelligence')}
              >
                View All →
              </Button>
            </div>

            <div className="space-y-3">
              {aiRecommendations.slice(0, 2).map((candidate, idx) => (
                <Card 
                  key={idx}
                  className={`${tc.card} border shadow-sm rounded-xl overflow-hidden cursor-pointer hover:shadow-md transition-all`}
                  onClick={() => navigateTo('applicants')}
                  style={{
                    borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : theme === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(166,124,82,0.2)'
                  }}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm shrink-0 shadow-md" style={{
                        background: tc.gradient
                      }}>
                        {candidate.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={`text-sm ${tc.text} truncate`}>{candidate.name}</h4>
                          <Badge className="text-xs px-2 py-0.5 text-white border-0 shadow-sm" style={{
                            background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
                          }}>
                            <Sparkles className="w-3 h-3 mr-1" />
                            {candidate.score}%
                          </Badge>
                        </div>
                        <p className={`text-xs ${tc.textMuted} mb-2 truncate`}>{candidate.match}</p>
                        <div className="flex flex-wrap gap-1">
                          {candidate.skills.slice(0, 3).map((skill, i) => (
                            <Badge key={i} variant="outline" className={`text-xs px-2 py-0 border ${
                              theme === 'dark' 
                                ? 'bg-[rgba(76,175,80,0.1)] text-green-300 border-[rgba(76,175,80,0.3)]'
                                : theme === 'light'
                                ? 'bg-green-50 text-green-700 border-green-200'
                                : 'bg-[rgba(76,175,80,0.1)] text-[#4caf50] border-[rgba(76,175,80,0.3)]'
                            }`}>
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Referral-Supported Candidates */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Alumni Referrals</h3>
            </div>

            <div className="space-y-3">
              {referralCandidates.map((candidate, idx) => (
                <div key={idx} className={`flex items-start gap-3 p-3 rounded-xl border ${
                  theme === 'dark'
                    ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                    : theme === 'light'
                    ? 'bg-gray-50 border-gray-200'
                    : 'glass border-[rgba(166,124,82,0.2)]'
                }`}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm shrink-0 shadow-md" style={{
                    background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)'
                  }}>
                    {candidate.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={`text-sm ${tc.text} mb-1`}>{candidate.name}</h4>
                    <p className={`text-xs ${tc.textMuted} mb-1`}>{candidate.position}</p>
                    <p className={`text-xs`} style={{ color: '#ff9800' }}>
                      ⭐ Referred by {candidate.referredBy}
                    </p>
                  </div>
                  <Button 
                    size="sm" 
                    className="text-white rounded-lg shadow-sm text-xs h-8"
                    style={{ background: tc.gradient }}
                  >
                    View
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <BottomNav 
        currentScreen="dashboard" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}