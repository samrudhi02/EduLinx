import { InstituteScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Progress } from '../ui/progress';
import { 
  ArrowLeft, TrendingUp, Users, Award, 
  Calendar, BarChart3, PieChart as PieChartIcon
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface AnalyticsReportsScreenProps {
  navigateTo: (screen: InstituteScreen) => void;
  theme: Theme;
}

export function AnalyticsReportsScreen({ navigateTo, theme }: AnalyticsReportsScreenProps) {
  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          card: 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
          text: 'text-gray-100',
          textMuted: 'text-gray-400',
          accent: '#60a5fa',
          chartColor: '#60a5fa'
        };
      case 'light':
        return {
          card: 'bg-white/80 backdrop-blur-md border-gray-200',
          text: 'text-gray-900',
          textMuted: 'text-gray-600',
          accent: '#3b82f6',
          chartColor: '#3b82f6'
        };
      default:
        return {
          card: 'glass-card',
          text: 'text-[#4a3f35]',
          textMuted: 'text-[#8b7d6b]',
          accent: '#a67c52',
          chartColor: '#a67c52'
        };
    }
  };

  const tc = getThemeClasses();

  const engagementData = [
    { month: 'Jan', students: 1800, alumni: 320 },
    { month: 'Feb', students: 1950, alumni: 360 },
    { month: 'Mar', students: 2100, alumni: 410 },
    { month: 'Apr', students: 2250, alumni: 450 },
    { month: 'May', students: 2400, alumni: 520 },
    { month: 'Jun', students: 2450, alumni: 580 }
  ];

  const placementData = [
    { batch: '2020', placed: 142, total: 180 },
    { batch: '2021', placed: 156, total: 190 },
    { batch: '2022', placed: 168, total: 200 },
    { batch: '2023', placed: 175, total: 210 },
    { batch: '2024', placed: 189, total: 220 }
  ];

  const participationMetrics = {
    mentorshipSessions: { current: 142, target: 200, percentage: 71 },
    careerWorkshops: { current: 23, target: 30, percentage: 77 },
    alumniConnections: { current: 412, target: 500, percentage: 82 }
  };

  const batchAnalytics = [
    { batch: '2024', active: 95, total: 220, placements: 89, percentage: 95 },
    { batch: '2025', active: 88, total: 210, placements: 67, percentage: 88 },
    { batch: '2026', active: 78, total: 200, placements: 0, percentage: 78 }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => navigateTo('dashboard')}
            className={`w-10 h-10 ${tc.card} border rounded-xl flex items-center justify-center shadow-lg`}
          >
            <ArrowLeft className="w-5 h-5" style={{ color: tc.accent }} />
          </button>
          <div>
            <h1 className={`text-2xl mb-1 ${tc.text}`}>Analytics & Reports</h1>
            <p className={`text-sm ${tc.textMuted}`}>Data-driven insights</p>
          </div>
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* Engagement Metrics */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>User Engagement Trend</h3>
            </div>

            <div className="h-48 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={engagementData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'} />
                  <XAxis 
                    dataKey="month" 
                    stroke={tc.textMuted} 
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke={tc.textMuted} 
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: theme === 'dark' ? '#1e1e32' : theme === 'light' ? '#fff' : '#f5f1eb',
                      border: 'none',
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="students" 
                    stroke={tc.chartColor} 
                    strokeWidth={2}
                    name="Students"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="alumni" 
                    stroke={theme === 'dark' ? '#9333ea' : theme === 'light' ? '#8b5cf6' : '#d4b896'} 
                    strokeWidth={2}
                    name="Alumni"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className={`p-3 rounded-xl ${theme === 'dark' ? 'bg-[rgba(100,150,255,0.1)]' : theme === 'light' ? 'bg-blue-50' : 'bg-[rgba(166,124,82,0.1)]'}`}>
                <p className={`text-xs ${tc.textMuted} mb-1`}>Total Students</p>
                <p className="text-xl" style={{ color: tc.accent }}>2,450</p>
                <p className={`text-xs ${tc.textMuted}`}>+8% from last month</p>
              </div>
              <div className={`p-3 rounded-xl ${theme === 'dark' ? 'bg-[rgba(147,51,234,0.1)]' : theme === 'light' ? 'bg-purple-50' : 'bg-[rgba(212,180,150,0.2)]'}`}>
                <p className={`text-xs ${tc.textMuted} mb-1`}>Active Alumni</p>
                <p className="text-xl" style={{ color: theme === 'dark' ? '#9333ea' : theme === 'light' ? '#8b5cf6' : '#d4b896' }}>580</p>
                <p className={`text-xs ${tc.textMuted}`}>+12% from last month</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Placement Analytics */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Placement Statistics</h3>
            </div>

            <div className="h-48 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={placementData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'} />
                  <XAxis 
                    dataKey="batch" 
                    stroke={tc.textMuted}
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke={tc.textMuted}
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: theme === 'dark' ? '#1e1e32' : theme === 'light' ? '#fff' : '#f5f1eb',
                      border: 'none',
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                    }}
                  />
                  <Bar dataKey="placed" fill={tc.chartColor} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className={`p-3 rounded-xl ${theme === 'dark' ? 'bg-[rgba(76,175,80,0.1)]' : theme === 'light' ? 'bg-green-50' : 'bg-[rgba(166,124,82,0.1)]'}`}>
              <div className="flex justify-between mb-1">
                <span className={`text-sm ${tc.text}`}>Overall Placement Rate (2024)</span>
                <span className="text-sm" style={{ color: '#4caf50' }}>85.9%</span>
              </div>
              <Progress value={85.9} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Participation Analytics */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Participation Metrics</h3>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className={`text-sm ${tc.textMuted}`}>Mentorship Sessions</span>
                  <span className={`text-sm ${tc.text}`}>
                    {participationMetrics.mentorshipSessions.current} / {participationMetrics.mentorshipSessions.target}
                  </span>
                </div>
                <Progress value={participationMetrics.mentorshipSessions.percentage} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className={`text-sm ${tc.textMuted}`}>Career Workshops</span>
                  <span className={`text-sm ${tc.text}`}>
                    {participationMetrics.careerWorkshops.current} / {participationMetrics.careerWorkshops.target}
                  </span>
                </div>
                <Progress value={participationMetrics.careerWorkshops.percentage} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className={`text-sm ${tc.textMuted}`}>Alumni Connections</span>
                  <span className={`text-sm ${tc.text}`}>
                    {participationMetrics.alumniConnections.current} / {participationMetrics.alumniConnections.target}
                  </span>
                </div>
                <Progress value={participationMetrics.alumniConnections.percentage} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Batch-wise Analytics */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Batch-wise Analysis</h3>
            </div>

            <div className="space-y-3">
              {batchAnalytics.map((batch, idx) => (
                <div key={idx} className={`p-4 rounded-xl border ${
                  theme === 'dark' 
                    ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                    : theme === 'light'
                    ? 'bg-gray-50 border-gray-200'
                    : 'glass border-[rgba(166,124,82,0.2)]'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className={`text-sm ${tc.text} mb-1`}>Batch {batch.batch}</h4>
                      <p className={`text-xs ${tc.textMuted}`}>{batch.total} students</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl" style={{ color: tc.accent }}>{batch.percentage}%</p>
                      <p className={`text-xs ${tc.textMuted}`}>Active</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div>
                      <p className={`text-lg ${tc.text}`}>{batch.active}</p>
                      <p className={`text-xs ${tc.textMuted}`}>Active Users</p>
                    </div>
                    <div>
                      <p className={`text-lg ${tc.text}`}>{batch.placements}</p>
                      <p className={`text-xs ${tc.textMuted}`}>Placements</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
