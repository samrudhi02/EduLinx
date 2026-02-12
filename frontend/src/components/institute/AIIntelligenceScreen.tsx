import { InstituteScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { 
  ArrowLeft, Brain, Sparkles, TrendingUp, 
  Target, AlertCircle, Award, BarChart3, Users
} from 'lucide-react';

interface AIIntelligenceScreenProps {
  navigateTo: (screen: InstituteScreen) => void;
  theme: Theme;
}

export function AIIntelligenceScreen({ navigateTo, theme }: AIIntelligenceScreenProps) {
  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          card: 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
          text: 'text-gray-100',
          textMuted: 'text-gray-400',
          accent: '#60a5fa',
          gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
        };
      case 'light':
        return {
          card: 'bg-white/80 backdrop-blur-md border-gray-200',
          text: 'text-gray-900',
          textMuted: 'text-gray-600',
          accent: '#3b82f6',
          gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
        };
      default:
        return {
          card: 'glass-card',
          text: 'text-[#4a3f35]',
          textMuted: 'text-[#8b7d6b]',
          accent: '#a67c52',
          gradient: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
        };
    }
  };

  const tc = getThemeClasses();

  const mentorImpact = [
    { name: 'Dr. Sarah Chen', students: 12, rating: 4.9, effectiveness: 95 },
    { name: 'Raj Kumar', students: 8, rating: 4.8, effectiveness: 92 },
    { name: 'Emily Rodriguez', students: 10, rating: 4.7, effectiveness: 88 },
    { name: 'Michael Park', students: 6, rating: 4.6, effectiveness: 85 }
  ];

  const careerReadiness = {
    batch2024: { avg: 75, technical: 78, soft: 72, resume: 76 },
    batch2025: { avg: 68, technical: 71, soft: 65, resume: 69 },
    batch2026: { avg: 58, technical: 62, soft: 54, resume: 59 }
  };

  const skillGaps = [
    { skill: 'System Design', gap: 68, priority: 'High', batch: '2024' },
    { skill: 'Communication', gap: 62, priority: 'High', batch: '2024' },
    { skill: 'Cloud Computing', gap: 55, priority: 'Medium', batch: '2025' },
    { skill: 'Data Structures', gap: 48, priority: 'Medium', batch: '2025' }
  ];

  const platformInsights = {
    peakUsage: '6-9 PM',
    avgSessionTime: '24 mins',
    mostActiveDay: 'Tuesday',
    engagementTrend: '+15%'
  };

  const aiRecommendations = [
    {
      type: 'success',
      title: 'Strong Mentor Performance',
      description: 'Top 25% of mentors have 4.8+ ratings. Consider recognizing them.'
    },
    {
      type: 'warning',
      title: 'Skill Gap Alert',
      description: 'System Design skills below 50% for Batch 2025. Recommend workshops.'
    },
    {
      type: 'insight',
      title: 'Engagement Opportunity',
      description: 'Tuesday evenings show 40% higher engagement. Schedule key events then.'
    }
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
            <div className="flex items-center gap-2 mb-1">
              <h1 className={`text-2xl ${tc.text}`}>AI Intelligence</h1>
              <Sparkles className="w-5 h-5" style={{ color: tc.accent }} />
            </div>
            <p className={`text-sm ${tc.textMuted}`}>AI-Powered Insights</p>
          </div>
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* AI Recommendations */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>AI Recommendations</h3>
            </div>

            <div className="space-y-3">
              {aiRecommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-3 p-3 rounded-xl border ${
                    rec.type === 'success'
                      ? theme === 'dark' 
                        ? 'bg-[rgba(76,175,80,0.1)] border-[rgba(76,175,80,0.2)]'
                        : theme === 'light'
                        ? 'bg-green-50 border-green-200'
                        : 'bg-[rgba(76,175,80,0.08)] border-[rgba(76,175,80,0.2)]'
                      : rec.type === 'warning'
                      ? theme === 'dark'
                        ? 'bg-[rgba(255,152,0,0.1)] border-[rgba(255,152,0,0.2)]'
                        : theme === 'light'
                        ? 'bg-orange-50 border-orange-200'
                        : 'bg-[rgba(255,152,0,0.08)] border-[rgba(255,152,0,0.2)]'
                      : theme === 'dark'
                      ? 'bg-[rgba(100,150,255,0.1)] border-[rgba(100,150,255,0.2)]'
                      : theme === 'light'
                      ? 'bg-blue-50 border-blue-200'
                      : 'bg-[rgba(166,124,82,0.08)] border-[rgba(166,124,82,0.2)]'
                  }`}
                >
                  <div className="shrink-0 mt-0.5">
                    {rec.type === 'success' ? (
                      <Award className="w-4 h-4 text-[#4caf50]" />
                    ) : rec.type === 'warning' ? (
                      <AlertCircle className="w-4 h-4 text-[#ff9800]" />
                    ) : (
                      <Sparkles className="w-4 h-4" style={{ color: tc.accent }} />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm mb-1 ${tc.text}`}>{rec.title}</h4>
                    <p className={`text-xs ${tc.textMuted}`}>{rec.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Mentor Impact Analysis */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Mentor Impact Analysis</h3>
            </div>

            <div className="space-y-3">
              {mentorImpact.map((mentor, idx) => (
                <div key={idx} className={`p-3 rounded-xl border ${
                  theme === 'dark'
                    ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                    : theme === 'light'
                    ? 'bg-gray-50 border-gray-200'
                    : 'glass border-[rgba(166,124,82,0.2)]'
                }`}>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className={`text-sm ${tc.text} mb-1`}>{mentor.name}</h4>
                      <p className={`text-xs ${tc.textMuted}`}>{mentor.students} students mentored</p>
                    </div>
                    <Badge className={`text-xs px-2 py-1 border-0 text-white shadow-sm`} style={{
                      background: mentor.effectiveness >= 90
                        ? 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
                        : 'linear-gradient(135deg, rgba(100, 150, 255, 0.9), rgba(80, 130, 235, 0.9))'
                    }}>
                      {mentor.effectiveness}%
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <Progress value={mentor.effectiveness} className="h-1.5" />
                    </div>
                    <span className={`text-xs ${tc.textMuted}`}>⭐ {mentor.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Career Readiness Analytics */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Career Readiness by Batch</h3>
            </div>

            <div className="space-y-4">
              {Object.entries(careerReadiness).map(([batch, data], idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm ${tc.text}`}>
                      {batch.replace('batch', 'Batch ')}
                    </span>
                    <span className="text-lg" style={{ color: tc.accent }}>{data.avg}%</span>
                  </div>
                  <Progress value={data.avg} className="h-2 mb-2" />
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className={`text-center p-2 rounded ${
                      theme === 'dark' ? 'bg-[rgba(255,255,255,0.05)]' : theme === 'light' ? 'bg-gray-100' : 'bg-[rgba(166,124,82,0.08)]'
                    }`}>
                      <p className={tc.textMuted}>Technical</p>
                      <p className={tc.text}>{data.technical}%</p>
                    </div>
                    <div className={`text-center p-2 rounded ${
                      theme === 'dark' ? 'bg-[rgba(255,255,255,0.05)]' : theme === 'light' ? 'bg-gray-100' : 'bg-[rgba(166,124,82,0.08)]'
                    }`}>
                      <p className={tc.textMuted}>Soft Skills</p>
                      <p className={tc.text}>{data.soft}%</p>
                    </div>
                    <div className={`text-center p-2 rounded ${
                      theme === 'dark' ? 'bg-[rgba(255,255,255,0.05)]' : theme === 'light' ? 'bg-gray-100' : 'bg-[rgba(166,124,82,0.08)]'
                    }`}>
                      <p className={tc.textMuted}>Resume</p>
                      <p className={tc.text}>{data.resume}%</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Skill Gap Heatmap */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Skill Gap Heatmap</h3>
            </div>

            <div className="space-y-3">
              {skillGaps.map((item, idx) => (
                <div key={idx} className={`p-3 rounded-xl border ${
                  theme === 'dark'
                    ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                    : theme === 'light'
                    ? 'bg-gray-50 border-gray-200'
                    : 'glass border-[rgba(166,124,82,0.2)]'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className={`text-sm ${tc.text}`}>{item.skill}</h4>
                      <p className={`text-xs ${tc.textMuted}`}>Batch {item.batch}</p>
                    </div>
                    <Badge className={`text-xs px-2 py-1 border-0 text-white shadow-sm`} style={{
                      background: item.priority === 'High'
                        ? 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)'
                        : 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)'
                    }}>
                      {item.priority}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="h-2 rounded-full overflow-hidden" style={{
                        background: theme === 'dark' ? 'rgba(255,255,255,0.1)' : theme === 'light' ? '#e0e0e0' : 'rgba(166,124,82,0.2)'
                      }}>
                        <div 
                          className="h-full rounded-full"
                          style={{
                            width: `${item.gap}%`,
                            background: item.gap > 60 ? 'linear-gradient(90deg, #f44336, #ff5722)' : 'linear-gradient(90deg, #ff9800, #ffb74d)'
                          }}
                        />
                      </div>
                    </div>
                    <span className={`text-xs ${tc.textMuted}`}>{item.gap}% gap</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Platform Usage Insights */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Platform Usage Insights</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className={`p-3 rounded-xl border text-center ${
                theme === 'dark'
                  ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                  : theme === 'light'
                  ? 'bg-gray-50 border-gray-200'
                  : 'glass border-[rgba(166,124,82,0.2)]'
              }`}>
                <p className="text-xl mb-1" style={{ color: tc.accent }}>{platformInsights.peakUsage}</p>
                <p className={`text-xs ${tc.textMuted}`}>Peak Usage</p>
              </div>
              <div className={`p-3 rounded-xl border text-center ${
                theme === 'dark'
                  ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                  : theme === 'light'
                  ? 'bg-gray-50 border-gray-200'
                  : 'glass border-[rgba(166,124,82,0.2)]'
              }`}>
                <p className="text-xl mb-1" style={{ color: tc.accent }}>{platformInsights.avgSessionTime}</p>
                <p className={`text-xs ${tc.textMuted}`}>Avg Session</p>
              </div>
              <div className={`p-3 rounded-xl border text-center ${
                theme === 'dark'
                  ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                  : theme === 'light'
                  ? 'bg-gray-50 border-gray-200'
                  : 'glass border-[rgba(166,124,82,0.2)]'
              }`}>
                <p className="text-xl mb-1" style={{ color: tc.accent }}>{platformInsights.mostActiveDay}</p>
                <p className={`text-xs ${tc.textMuted}`}>Most Active</p>
              </div>
              <div className={`p-3 rounded-xl border text-center ${
                theme === 'dark'
                  ? 'bg-[rgba(76,175,80,0.1)] border-[rgba(76,175,80,0.2)]'
                  : theme === 'light'
                  ? 'bg-green-50 border-green-200'
                  : 'bg-[rgba(76,175,80,0.08)] border-[rgba(76,175,80,0.2)]'
              }`}>
                <p className="text-xl mb-1 text-[#4caf50]">{platformInsights.engagementTrend}</p>
                <p className={`text-xs ${tc.textMuted}`}>Growth</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
