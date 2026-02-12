import { InstituteScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { 
  ArrowLeft, Award, TrendingUp, GraduationCap, 
  Briefcase, Building2, BarChart3, Calendar
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface OutcomeTrackingScreenProps {
  navigateTo: (screen: InstituteScreen) => void;
  theme: Theme;
}

export function OutcomeTrackingScreen({ navigateTo, theme }: OutcomeTrackingScreenProps) {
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

  const placementStats = {
    total: 189,
    target: 220,
    percentage: 85.9,
    avgPackage: '8.5 LPA',
    highestPackage: '42 LPA',
    companies: 45
  };

  const higherStudies = {
    total: 34,
    masters: 28,
    phd: 6,
    topUniversities: ['MIT', 'Stanford', 'CMU', 'UC Berkeley']
  };

  const careerTrends = [
    { year: '2020', placements: 142, studies: 18, percentage: 78 },
    { year: '2021', placements: 156, studies: 22, percentage: 81 },
    { year: '2022', placements: 168, studies: 26, percentage: 83 },
    { year: '2023', placements: 175, studies: 30, percentage: 84 },
    { year: '2024', placements: 189, studies: 34, percentage: 85.9 }
  ];

  const topRecruiters = [
    { company: 'Google', hires: 12, avgPackage: '28 LPA' },
    { company: 'Microsoft', hires: 10, avgPackage: '24 LPA' },
    { company: 'Amazon', hires: 15, avgPackage: '18 LPA' },
    { company: 'Meta', hires: 8, avgPackage: '32 LPA' },
    { company: 'Adobe', hires: 6, avgPackage: '20 LPA' }
  ];

  const batchOutcomes = [
    { batch: '2024', placed: 189, studies: 34, total: 220, searching: 12 },
    { batch: '2023', placed: 175, studies: 30, total: 210, searching: 5 },
    { batch: '2022', placed: 168, studies: 26, total: 200, searching: 6 }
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
            <h1 className={`text-2xl mb-1 ${tc.text}`}>Outcome Tracking</h1>
            <p className={`text-sm ${tc.textMuted}`}>Career outcomes & placements</p>
          </div>
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* Placement Overview */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Placement Statistics 2024</h3>
            </div>

            <div className="mb-4">
              <div className="flex justify-between mb-2">
                <span className={`text-sm ${tc.textMuted}`}>Overall Progress</span>
                <span className={`text-sm ${tc.text}`}>
                  {placementStats.total} / {placementStats.target}
                </span>
              </div>
              <Progress value={placementStats.percentage} className="h-3 mb-2" />
              <p className={`text-xs ${tc.textMuted}`}>
                {placementStats.percentage}% placement achieved
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className={`p-3 rounded-xl text-center border ${
                theme === 'dark'
                  ? 'bg-[rgba(76,175,80,0.1)] border-[rgba(76,175,80,0.2)]'
                  : theme === 'light'
                  ? 'bg-green-50 border-green-200'
                  : 'bg-[rgba(76,175,80,0.08)] border-[rgba(76,175,80,0.2)]'
              }`}>
                <p className="text-lg text-[#4caf50] mb-1">{placementStats.total}</p>
                <p className={`text-xs ${tc.textMuted}`}>Placed</p>
              </div>
              <div className={`p-3 rounded-xl text-center border ${
                theme === 'dark'
                  ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                  : theme === 'light'
                  ? 'bg-gray-50 border-gray-200'
                  : 'glass border-[rgba(166,124,82,0.2)]'
              }`}>
                <p className="text-lg mb-1" style={{ color: tc.accent }}>{placementStats.avgPackage}</p>
                <p className={`text-xs ${tc.textMuted}`}>Avg Package</p>
              </div>
              <div className={`p-3 rounded-xl text-center border ${
                theme === 'dark'
                  ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                  : theme === 'light'
                  ? 'bg-gray-50 border-gray-200'
                  : 'glass border-[rgba(166,124,82,0.2)]'
              }`}>
                <p className="text-lg mb-1" style={{ color: tc.accent }}>{placementStats.companies}</p>
                <p className={`text-xs ${tc.textMuted}`}>Companies</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Higher Studies */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Higher Studies Tracking</h3>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className={`p-3 rounded-xl border ${
                theme === 'dark'
                  ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                  : theme === 'light'
                  ? 'bg-gray-50 border-gray-200'
                  : 'glass border-[rgba(166,124,82,0.2)]'
              }`}>
                <p className="text-2xl mb-1" style={{ color: tc.accent }}>{higherStudies.total}</p>
                <p className={`text-xs ${tc.textMuted}`}>Total Admissions</p>
              </div>
              <div className={`p-3 rounded-xl border ${
                theme === 'dark'
                  ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                  : theme === 'light'
                  ? 'bg-gray-50 border-gray-200'
                  : 'glass border-[rgba(166,124,82,0.2)]'
              }`}>
                <div className="flex gap-2">
                  <div>
                    <p className="text-lg" style={{ color: tc.accent }}>{higherStudies.masters}</p>
                    <p className={`text-xs ${tc.textMuted}`}>Masters</p>
                  </div>
                  <div>
                    <p className="text-lg" style={{ color: tc.accent }}>{higherStudies.phd}</p>
                    <p className={`text-xs ${tc.textMuted}`}>PhD</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className={`text-xs ${tc.textMuted} mb-2`}>Top Universities</p>
              <div className="flex flex-wrap gap-2">
                {higherStudies.topUniversities.map((uni, idx) => (
                  <Badge key={idx} className={`text-xs px-2 py-1 border ${
                    theme === 'dark'
                      ? 'bg-[rgba(100,150,255,0.2)] text-blue-300 border-[rgba(100,150,255,0.3)]'
                      : theme === 'light'
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-[rgba(166,124,82,0.15)] text-[#a67c52] border-[rgba(166,124,82,0.3)]'
                  }`}>
                    {uni}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Career Outcome Trends */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Year-wise Comparison</h3>
            </div>

            <div className="h-48 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={careerTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'} />
                  <XAxis 
                    dataKey="year" 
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
                    dataKey="placements" 
                    stroke={tc.chartColor} 
                    strokeWidth={2}
                    name="Placements"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="studies" 
                    stroke={theme === 'dark' ? '#9333ea' : theme === 'light' ? '#8b5cf6' : '#d4b896'} 
                    strokeWidth={2}
                    name="Higher Studies"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className={`p-3 rounded-xl border ${
              theme === 'dark'
                ? 'bg-[rgba(76,175,80,0.1)] border-[rgba(76,175,80,0.2)]'
                : theme === 'light'
                ? 'bg-green-50 border-green-200'
                : 'bg-[rgba(76,175,80,0.08)] border-[rgba(76,175,80,0.2)]'
            }`}>
              <p className={`text-sm ${tc.text} mb-1`}>
                📈 5-Year Growth: <span className="text-[#4caf50]">+33%</span>
              </p>
              <p className={`text-xs ${tc.textMuted}`}>
                Placement outcomes improved consistently over the last 5 years
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Top Recruiters */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Top Recruiters</h3>
            </div>

            <div className="space-y-3">
              {topRecruiters.map((recruiter, idx) => (
                <div key={idx} className={`flex items-center gap-3 p-3 rounded-xl border ${
                  theme === 'dark'
                    ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                    : theme === 'light'
                    ? 'bg-gray-50 border-gray-200'
                    : 'glass border-[rgba(166,124,82,0.2)]'
                }`}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm" style={{
                    background: theme === 'dark' 
                      ? 'rgba(100, 150, 255, 0.15)'
                      : theme === 'light'
                      ? 'rgba(59, 130, 246, 0.1)'
                      : 'rgba(166, 124, 82, 0.15)'
                  }}>
                    <Briefcase className="w-5 h-5" style={{ color: tc.accent }} />
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm ${tc.text} mb-1`}>{recruiter.company}</h4>
                    <p className={`text-xs ${tc.textMuted}`}>Avg: {recruiter.avgPackage}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl" style={{ color: tc.accent }}>{recruiter.hires}</p>
                    <p className={`text-xs ${tc.textMuted}`}>hires</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Batch-wise Outcomes */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Batch-wise Outcomes</h3>
            </div>

            <div className="space-y-4">
              {batchOutcomes.map((batch, idx) => (
                <div key={idx} className={`p-4 rounded-xl border ${
                  theme === 'dark'
                    ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                    : theme === 'light'
                    ? 'bg-gray-50 border-gray-200'
                    : 'glass border-[rgba(166,124,82,0.2)]'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className={`text-sm ${tc.text}`}>Batch {batch.batch}</h4>
                    <span className={`text-xs ${tc.textMuted}`}>
                      {Math.round(((batch.placed + batch.studies) / batch.total) * 100)}% success rate
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div>
                      <p className="text-lg text-[#4caf50]">{batch.placed}</p>
                      <p className={`text-xs ${tc.textMuted}`}>Placed</p>
                    </div>
                    <div>
                      <p className="text-lg" style={{ color: tc.accent }}>{batch.studies}</p>
                      <p className={`text-xs ${tc.textMuted}`}>Studies</p>
                    </div>
                    <div>
                      <p className="text-lg text-[#ff9800]">{batch.searching}</p>
                      <p className={`text-xs ${tc.textMuted}`}>Searching</p>
                    </div>
                    <div>
                      <p className="text-lg" style={{ color: tc.accent }}>{batch.total}</p>
                      <p className={`text-xs ${tc.textMuted}`}>Total</p>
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
