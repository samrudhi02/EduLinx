import { InstituteScreen } from '../../App';
import { Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { 
  Users, UserCheck, TrendingUp, Award, 
  BarChart3, FileText, Brain, Target,
  Home, Settings
} from 'lucide-react';

interface InstituteDashboardProps {
  navigateTo: (screen: InstituteScreen) => void;
  theme: Theme;
}

export function InstituteDashboard({ navigateTo, theme }: InstituteDashboardProps) {
  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          card: 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
          text: 'text-gray-100',
          textMuted: 'text-gray-400',
          bg: 'bg-[rgba(26,26,46,0.3)]',
          accent: '#60a5fa',
          gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
        };
      case 'light':
        return {
          card: 'bg-white/80 backdrop-blur-md border-gray-200',
          text: 'text-gray-900',
          textMuted: 'text-gray-600',
          bg: 'bg-gray-50',
          accent: '#3b82f6',
          gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
        };
      default:
        return {
          card: 'glass-card',
          text: 'text-[#4a3f35]',
          textMuted: 'text-[#8b7d6b]',
          bg: 'bg-[rgba(245,241,235,0.5)]',
          accent: '#a67c52',
          gradient: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
        };
    }
  };

  const tc = getThemeClasses();

  const metrics = {
    students: { total: 2450, active: 1823, percentage: 74 },
    alumni: { total: 680, active: 412, percentage: 61 },
    placements: { current: 156, target: 200, percentage: 78 },
    engagement: 82
  };

  const quickActions = [
    { icon: Users, label: 'User Management', screen: 'user-management' as InstituteScreen },
    { icon: BarChart3, label: 'Analytics', screen: 'analytics' as InstituteScreen },
    { icon: Brain, label: 'AI Intelligence', screen: 'ai-intelligence' as InstituteScreen },
    { icon: Target, label: 'Outcomes', screen: 'outcomes' as InstituteScreen }
  ];

  const recentActivity = [
    { action: '23 new student registrations', time: '2 hours ago' },
    { action: '5 alumni joined mentorship', time: '5 hours ago' },
    { action: '12 placement applications', time: '1 day ago' }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className={`text-2xl mb-1 ${tc.text}`}>Institute Dashboard</h1>
            <p className={`text-sm ${tc.textMuted}`}>MIT College of Engineering</p>
          </div>
          <button 
            onClick={() => navigateTo('settings')}
            className={`w-12 h-12 ${tc.card} border rounded-full flex items-center justify-center shadow-lg`}
          >
            <Settings className="w-5 h-5" style={{ color: tc.accent }} />
          </button>
        </div>

        {/* Key Metrics Overview */}
        <div className="grid grid-cols-2 gap-3">
          <div className={`${tc.card} border rounded-2xl p-4 shadow-lg`}>
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4" style={{ color: tc.accent }} />
              <span className={`text-xs ${tc.textMuted}`}>Students</span>
            </div>
            <p className={`text-2xl mb-1 ${tc.text}`}>{metrics.students.total}</p>
            <div className="flex items-center gap-2">
              <Progress value={metrics.students.percentage} className="flex-1 h-1.5" />
              <span className={`text-xs ${tc.textMuted}`}>{metrics.students.percentage}%</span>
            </div>
            <p className={`text-xs mt-1 ${tc.textMuted}`}>{metrics.students.active} active</p>
          </div>

          <div className={`${tc.card} border rounded-2xl p-4 shadow-lg`}>
            <div className="flex items-center gap-2 mb-2">
              <UserCheck className="w-4 h-4" style={{ color: tc.accent }} />
              <span className={`text-xs ${tc.textMuted}`}>Alumni</span>
            </div>
            <p className={`text-2xl mb-1 ${tc.text}`}>{metrics.alumni.total}</p>
            <div className="flex items-center gap-2">
              <Progress value={metrics.alumni.percentage} className="flex-1 h-1.5" />
              <span className={`text-xs ${tc.textMuted}`}>{metrics.alumni.percentage}%</span>
            </div>
            <p className={`text-xs mt-1 ${tc.textMuted}`}>{metrics.alumni.active} mentoring</p>
          </div>
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* Placement Summary */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>Placement Summary 2025-26</h3>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between mb-2">
                <span className={`text-sm ${tc.textMuted}`}>Progress</span>
                <span className={`text-sm ${tc.text}`}>{metrics.placements.current} / {metrics.placements.target}</span>
              </div>
              <Progress value={metrics.placements.percentage} className="h-3 mb-2" />
              <p className={`text-xs ${tc.textMuted}`}>
                {metrics.placements.percentage}% of placement target achieved
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t" style={{
              borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : theme === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(166,124,82,0.15)'
            }}>
              <div className="text-center">
                <p className="text-xl mb-1" style={{ color: tc.accent }}>156</p>
                <p className={`text-xs ${tc.textMuted}`}>Placed</p>
              </div>
              <div className="text-center">
                <p className="text-xl mb-1" style={{ color: tc.accent }}>89</p>
                <p className={`text-xs ${tc.textMuted}`}>In Process</p>
              </div>
              <div className="text-center">
                <p className="text-xl mb-1" style={{ color: tc.accent }}>12</p>
                <p className={`text-xs ${tc.textMuted}`}>Offers</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Engagement Analytics */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Platform Engagement</h3>
            </div>

            <div className="mb-4">
              <div className="flex justify-between mb-2">
                <span className={`text-sm ${tc.textMuted}`}>Overall Engagement Rate</span>
                <span className="text-xl" style={{ color: tc.accent }}>{metrics.engagement}%</span>
              </div>
              <Progress value={metrics.engagement} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className={tc.textMuted}>Student Activity</span>
                <span className={tc.text}>85%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className={tc.textMuted}>Alumni Participation</span>
                <span className={tc.text}>67%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className={tc.textMuted}>Mentorship Sessions</span>
                <span className={tc.text}>142 this month</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className={`${tc.text} mb-4`}>Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, idx) => (
              <Card
                key={idx}
                className={`${tc.card} border-0 shadow-md rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg transition-all active:scale-95`}
                onClick={() => navigateTo(action.screen)}
              >
                <CardContent className="p-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 shadow-sm" style={{
                    background: theme === 'dark' 
                      ? 'rgba(100, 150, 255, 0.15)'
                      : theme === 'light'
                      ? 'rgba(59, 130, 246, 0.1)'
                      : 'rgba(166, 124, 82, 0.15)'
                  }}>
                    <action.icon className="w-6 h-6" style={{ color: tc.accent }} />
                  </div>
                  <p className={`text-sm ${tc.text}`}>{action.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Recent Activity</h3>
            </div>

            <div className="space-y-3">
              {recentActivity.map((activity, idx) => (
                <div key={idx} className={`flex items-start gap-3 pb-3 ${idx < recentActivity.length - 1 ? 'border-b' : ''}`} style={{
                  borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : theme === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(166,124,82,0.15)'
                }}>
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: tc.accent }} />
                  <div className="flex-1">
                    <p className={`text-sm ${tc.text}`}>{activity.action}</p>
                    <p className={`text-xs ${tc.textMuted} mt-0.5`}>{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <div className={`fixed bottom-0 left-0 right-0 ${tc.card} border-t shadow-2xl z-20`} style={{
        borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : theme === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(166,124,82,0.2)'
      }}>
        <div className="max-w-md mx-auto flex justify-around py-3 px-6">
          <button className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md" style={{
              background: tc.gradient
            }}>
              <Home className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs" style={{ color: tc.accent }}>Home</span>
          </button>

          <button 
            onClick={() => navigateTo('analytics')}
            className="flex flex-col items-center gap-1"
          >
            <div className={`w-10 h-10 ${tc.card} border rounded-xl flex items-center justify-center shadow-sm`}>
              <BarChart3 className="w-5 h-5" style={{ color: tc.accent }} />
            </div>
            <span className={`text-xs ${tc.textMuted}`}>Analytics</span>
          </button>

          <button 
            onClick={() => navigateTo('ai-intelligence')}
            className="flex flex-col items-center gap-1"
          >
            <div className={`w-10 h-10 ${tc.card} border rounded-xl flex items-center justify-center shadow-sm`}>
              <Brain className="w-5 h-5" style={{ color: tc.accent }} />
            </div>
            <span className={`text-xs ${tc.textMuted}`}>AI Insights</span>
          </button>

          <button 
            onClick={() => navigateTo('user-management')}
            className="flex flex-col items-center gap-1"
          >
            <div className={`w-10 h-10 ${tc.card} border rounded-xl flex items-center justify-center shadow-sm`}>
              <Users className="w-5 h-5" style={{ color: tc.accent }} />
            </div>
            <span className={`text-xs ${tc.textMuted}`}>Users</span>
          </button>
        </div>
      </div>
    </div>
  );
}