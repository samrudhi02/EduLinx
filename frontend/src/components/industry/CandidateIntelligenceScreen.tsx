import { IndustryScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Brain, Sparkles, TrendingUp, Target, 
  Award, CheckCircle2, AlertCircle
} from 'lucide-react';
import { BottomNav } from './BottomNav';

interface CandidateIntelligenceScreenProps {
  navigateTo: (screen: IndustryScreen) => void;
  theme: Theme;
}

export function CandidateIntelligenceScreen({ navigateTo, theme }: CandidateIntelligenceScreenProps) {
  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          card: 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
          text: 'text-gray-100',
          textMuted: 'text-gray-400',
          accent: '#4caf50'
        };
      case 'light':
        return {
          card: 'bg-white/80 backdrop-blur-md border-gray-200',
          text: 'text-gray-900',
          textMuted: 'text-gray-600',
          accent: '#4caf50'
        };
      default:
        return {
          card: 'glass-card',
          text: 'text-[#4a3f35]',
          textMuted: 'text-[#8b7d6b]',
          accent: '#4caf50'
        };
    }
  };

  const tc = getThemeClasses();

  const aiRecommendations = [
    {
      name: 'Priya Sharma',
      position: 'AI Engineer',
      resumeMatch: 94,
      skillAuth: 92,
      readiness: 95,
      insights: ['Strong ML fundamentals', 'Active GitHub contributor', 'Published research paper'],
      redFlags: []
    },
    {
      name: 'Rahul Kumar',
      position: 'Full Stack Developer',
      resumeMatch: 92,
      skillAuth: 88,
      readiness: 90,
      insights: ['3 internship experiences', 'Full-stack project portfolio', 'Quick learner'],
      redFlags: []
    },
    {
      name: 'Sarah Chen',
      position: 'Backend Developer',
      resumeMatch: 89,
      skillAuth: 85,
      readiness: 88,
      insights: ['Java Spring expertise', 'Open source contributor', 'Strong problem-solving'],
      redFlags: ['Limited production experience']
    }
  ];

  const skillAuthenticity = [
    { skill: 'Python', claimed: 95, verified: 92, activity: 'High', projects: 12 },
    { skill: 'Machine Learning', claimed: 90, verified: 88, activity: 'Medium', projects: 8 },
    { skill: 'React', claimed: 85, verified: 82, activity: 'High', projects: 10 },
    { skill: 'Node.js', claimed: 80, verified: 75, activity: 'Medium', projects: 6 }
  ];

  const readinessIndicators = {
    technical: 88,
    communication: 82,
    problemSolving: 90,
    teamwork: 85,
    industryReadiness: 87
  };

  const aiInsights = [
    {
      type: 'success',
      title: 'High-Quality Talent Pool',
      description: 'Top 15% of candidates have 90+ match scores with verified skills'
    },
    {
      type: 'insight',
      title: 'Skill Gap Analysis',
      description: 'Most candidates strong in fundamentals, need exposure to cloud technologies'
    },
    {
      type: 'recommendation',
      title: 'Best Hiring Window',
      description: 'Batch 2024 students available for immediate joining, high readiness scores'
    }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md" style={{
            background: 'linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)'
          }}>
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className={`text-2xl ${tc.text}`}>AI Insights</h1>
              <Sparkles className="w-5 h-5" style={{ color: tc.accent }} />
            </div>
            <p className={`text-sm ${tc.textMuted}`}>AI-Powered Candidate Intelligence</p>
          </div>
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* AI Insights Banner */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>AI Recommendations</h3>
            </div>

            <div className="space-y-3">
              {aiInsights.map((insight, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-3 p-3 rounded-xl border ${
                    insight.type === 'success'
                      ? theme === 'dark' 
                        ? 'bg-[rgba(76,175,80,0.1)] border-[rgba(76,175,80,0.2)]'
                        : theme === 'light'
                        ? 'bg-green-50 border-green-200'
                        : 'bg-[rgba(76,175,80,0.08)] border-[rgba(76,175,80,0.2)]'
                      : insight.type === 'recommendation'
                      ? theme === 'dark'
                        ? 'bg-[rgba(100,150,255,0.1)] border-[rgba(100,150,255,0.2)]'
                        : theme === 'light'
                        ? 'bg-blue-50 border-blue-200'
                        : 'bg-[rgba(166,124,82,0.08)] border-[rgba(166,124,82,0.2)]'
                      : theme === 'dark'
                      ? 'bg-[rgba(156,39,176,0.1)] border-[rgba(156,39,176,0.2)]'
                      : theme === 'light'
                      ? 'bg-purple-50 border-purple-200'
                      : 'bg-[rgba(156,39,176,0.08)] border-[rgba(156,39,176,0.2)]'
                  }`}
                >
                  <div className="shrink-0 mt-0.5">
                    {insight.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#4caf50]" />
                    ) : insight.type === 'recommendation' ? (
                      <Sparkles className="w-4 h-4 text-[#2196f3]" />
                    ) : (
                      <Brain className="w-4 h-4 text-[#9c27b0]" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm mb-1 ${tc.text}`}>{insight.title}</h4>
                    <p className={`text-xs ${tc.textMuted}`}>{insight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top AI-Matched Candidates */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Top AI-Matched Candidates</h3>
            </div>

            <div className="space-y-4">
              {aiRecommendations.map((candidate, idx) => (
                <div key={idx} className={`p-4 rounded-xl border ${
                  theme === 'dark'
                    ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                    : theme === 'light'
                    ? 'bg-gray-50 border-gray-200'
                    : 'glass border-[rgba(166,124,82,0.2)]'
                }`}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className={`text-sm ${tc.text} mb-1`}>{candidate.name}</h4>
                      <p className={`text-xs ${tc.textMuted}`}>{candidate.position}</p>
                    </div>
                    <Badge className="text-xs px-2 py-1 text-white border-0 shadow-sm" style={{
                      background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
                    }}>
                      <Sparkles className="w-3 h-3 mr-1" />
                      {candidate.resumeMatch}%
                    </Badge>
                  </div>

                  {/* Scores */}
                  <div className="grid grid-cols-3 gap-3 mb-3 text-center">
                    <div>
                      <p className="text-lg" style={{ color: tc.accent }}>{candidate.resumeMatch}%</p>
                      <p className={`text-xs ${tc.textMuted}`}>Resume Match</p>
                    </div>
                    <div>
                      <p className="text-lg" style={{ color: tc.accent }}>{candidate.skillAuth}%</p>
                      <p className={`text-xs ${tc.textMuted}`}>Skill Auth</p>
                    </div>
                    <div>
                      <p className="text-lg" style={{ color: tc.accent }}>{candidate.readiness}%</p>
                      <p className={`text-xs ${tc.textMuted}`}>Readiness</p>
                    </div>
                  </div>

                  {/* AI Insights */}
                  <div className="mb-2">
                    <p className={`text-xs ${tc.textMuted} mb-2`}>AI Insights:</p>
                    <div className="space-y-1">
                      {candidate.insights.map((insight, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3 h-3 mt-0.5 text-[#4caf50] shrink-0" />
                          <p className={`text-xs ${tc.text}`}>{insight}</p>
                        </div>
                      ))}
                      {candidate.redFlags.map((flag, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <AlertCircle className="w-3 h-3 mt-0.5 text-[#ff9800] shrink-0" />
                          <p className={`text-xs ${tc.text}`}>{flag}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Skill Authenticity Analysis */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Skill Authenticity Insights</h3>
            </div>

            <div className="space-y-4">
              {skillAuthenticity.map((skill, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={`text-sm ${tc.text}`}>{skill.skill}</h4>
                    <div className="flex items-center gap-3 text-xs">
                      <span className={tc.textMuted}>{skill.projects} projects</span>
                      <Badge className={`text-xs px-2 py-0.5 border ${
                        skill.activity === 'High'
                          ? theme === 'dark' 
                            ? 'bg-[rgba(76,175,80,0.2)] text-green-300 border-[rgba(76,175,80,0.3)]'
                            : theme === 'light'
                            ? 'bg-green-50 text-green-700 border-green-200'
                            : 'bg-[rgba(76,175,80,0.15)] text-[#4caf50] border-[rgba(76,175,80,0.3)]'
                          : theme === 'dark' 
                            ? 'bg-[rgba(255,152,0,0.2)] text-orange-300 border-[rgba(255,152,0,0.3)]'
                            : theme === 'light'
                            ? 'bg-orange-50 text-orange-700 border-orange-200'
                            : 'bg-[rgba(255,152,0,0.15)] text-[#ff9800] border-[rgba(255,152,0,0.3)]'
                      }`}>
                        {skill.activity}
                      </Badge>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <div>
                      <p className={`text-xs ${tc.textMuted} mb-1`}>Claimed: {skill.claimed}%</p>
                      <Progress value={skill.claimed} className="h-1.5" />
                    </div>
                    <div>
                      <p className={`text-xs ${tc.textMuted} mb-1`}>Verified: {skill.verified}%</p>
                      <Progress value={skill.verified} className="h-1.5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Candidate Readiness Indicators */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Candidate Readiness Indicators</h3>
            </div>

            <div className="space-y-3">
              {Object.entries(readinessIndicators).map(([key, value], idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-1.5">
                    <span className={`text-sm ${tc.textMuted} capitalize`}>
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className={`text-sm ${tc.text}`}>{value}%</span>
                  </div>
                  <Progress value={value} className="h-2" />
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 rounded-xl" style={{
              background: theme === 'dark' 
                ? 'rgba(76, 175, 80, 0.1)' 
                : theme === 'light'
                ? 'rgba(76, 175, 80, 0.08)'
                : 'rgba(76, 175, 80, 0.1)'
            }}>
              <p className={`text-sm ${tc.text} mb-1`}>
                Overall Industry Readiness: <span style={{ color: tc.accent }}>{readinessIndicators.industryReadiness}%</span>
              </p>
              <p className={`text-xs ${tc.textMuted}`}>
                Above average readiness - candidates well-prepared for industry roles
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <BottomNav 
        currentScreen="ai-intelligence" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}
