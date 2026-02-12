import { AlumniScreen } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  ArrowLeft, Sparkles, Brain, Target, TrendingUp,
  Users, BarChart3, Award, Lightbulb, MessageCircle, Eye
} from 'lucide-react';

interface AlumniAIFeaturesScreenProps {
  navigateTo: (screen: AlumniScreen) => void;
}

export function AlumniAIFeaturesScreen({ navigateTo }: AlumniAIFeaturesScreenProps) {
  const aiFeatures = [
    {
      title: 'AI Student Matching',
      description: 'Get matched with students who need your expertise',
      icon: Users,
      status: 'active'
    },
    {
      title: 'Mentor Effectiveness Score',
      description: 'Track your mentoring impact with AI insights',
      icon: Target,
      status: 'active'
    },
    {
      title: 'Smart Mentoring Insights',
      description: 'AI-powered suggestions to improve sessions',
      icon: Lightbulb,
      status: 'active'
    },
    {
      title: 'Career Shadowing Data',
      description: 'Your career path as a learning resource',
      icon: Eye,
      status: 'new'
    }
  ];

  const effectivenessBreakdown = [
    { category: 'Session Quality', score: 92, feedback: 'Students find sessions very helpful' },
    { category: 'Response Time', score: 88, feedback: 'Quick to respond to messages' },
    { category: 'Goal Achievement', score: 85, feedback: 'Students achieve their goals' },
    { category: 'Availability', score: 78, feedback: 'Good availability for sessions' }
  ];

  const aiInsights = [
    {
      type: 'success',
      title: 'Strong Technical Guidance',
      description: 'Students consistently rate your technical advice as excellent'
    },
    {
      type: 'suggestion',
      title: 'Increase Session Frequency',
      description: 'Students with bi-weekly sessions show 25% better progress'
    },
    {
      type: 'insight',
      title: 'Career Transition Expertise',
      description: 'Your industry transition experience is highly valued'
    }
  ];

  const matchedStudents = [
    { name: 'Alex Kumar', match: 92, reason: 'ML career interest + CS major' },
    { name: 'Sarah Chen', match: 88, reason: 'Data Science + Job search' },
    { name: 'Mike Johnson', match: 85, reason: 'System Design + Internship prep' }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Decorative Background */}
      <div className="absolute top-60 left-0 w-56 h-56 rounded-full" style={{
        background: 'radial-gradient(circle, rgba(212, 180, 150, 0.15), transparent)',
        filter: 'blur(80px)'
      }} />

      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={() => navigateTo('dashboard')}
            className="w-10 h-10 glass-card rounded-xl flex items-center justify-center shadow-lg"
          >
            <ArrowLeft className="w-5 h-5 text-[#a67c52]" />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-[#4a3f35] text-2xl">AI Features</h1>
              <Sparkles className="w-6 h-6 text-[#a67c52]" />
            </div>
            <p className="text-[#8b7d6b] text-sm">Intelligent mentoring insights</p>
          </div>
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* AI Features Grid */}
        <div className="mb-6">
          <h3 className="text-[#4a3f35] mb-4">AI-Powered Tools</h3>
          <div className="grid grid-cols-2 gap-3">
            {aiFeatures.map((feature, idx) => (
              <Card
                key={idx}
                className="glass-card border-0 shadow-md rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg transition-all active:scale-95"
              >
                <CardContent className="p-4">
                  <div className="relative mb-3">
                    {feature.status === 'new' && (
                      <Badge className="absolute top-0 right-0 bg-[#a67c52] text-white border-0 text-xs px-2 py-0 shadow-sm">
                        New
                      </Badge>
                    )}
                    <div className="w-12 h-12 glass rounded-xl flex items-center justify-center shadow-sm mb-3" style={{
                      background: 'linear-gradient(135deg, rgba(166, 124, 82, 0.15), rgba(212, 180, 150, 0.15))'
                    }}>
                      <feature.icon className="w-6 h-6 text-[#a67c52]" />
                    </div>
                  </div>
                  <p className="text-sm text-[#4a3f35] mb-2">{feature.title}</p>
                  <p className="text-xs text-[#8b7d6b] line-clamp-2">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Mentor Effectiveness Analysis */}
        <Card className="glass-card border-0 shadow-xl rounded-2xl overflow-hidden mb-6">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md" style={{
                background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
              }}>
                <Target className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm text-[#4a3f35]">Mentor Effectiveness Breakdown</h3>
                <p className="text-xs text-[#8b7d6b]">AI-powered assessment</p>
              </div>
            </div>

            <div className="space-y-4">
              {effectivenessBreakdown.map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-[#4a3f35]">{item.category}</span>
                    <span className="text-sm text-[#a67c52]">{item.score}%</span>
                  </div>
                  <Progress value={item.score} className="h-2 mb-1" />
                  <p className="text-xs text-[#8b7d6b]">{item.feedback}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 rounded-xl" style={{
              background: 'linear-gradient(135deg, rgba(166, 124, 82, 0.1), rgba(212, 180, 150, 0.1))'
            }}>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-[#a67c52]" />
                <p className="text-sm text-[#4a3f35]">Overall Effectiveness: 86%</p>
              </div>
              <p className="text-xs text-[#8b7d6b]">
                You're performing better than 85% of mentors on the platform!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* AI Insights */}
        <Card className="glass-card border-0 shadow-lg rounded-2xl overflow-hidden mb-6">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-[#a67c52]" />
              <h3 className="text-sm text-[#4a3f35]">AI Insights & Suggestions</h3>
            </div>

            <div className="space-y-3">
              {aiInsights.map((insight, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-3 p-3 rounded-xl ${
                    insight.type === 'success'
                      ? 'glass-card'
                      : insight.type === 'suggestion'
                      ? 'glass-card'
                      : 'glass-card'
                  }`}
                  style={{
                    background: insight.type === 'success'
                      ? 'rgba(76, 175, 80, 0.08)'
                      : insight.type === 'suggestion'
                      ? 'rgba(255, 193, 7, 0.08)'
                      : 'rgba(33, 150, 243, 0.08)'
                  }}
                >
                  <div className="shrink-0">
                    {insight.type === 'success' ? (
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{
                        background: 'rgba(76, 175, 80, 0.2)'
                      }}>
                        <Award className="w-4 h-4 text-[#4caf50]" />
                      </div>
                    ) : insight.type === 'suggestion' ? (
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{
                        background: 'rgba(255, 193, 7, 0.2)'
                      }}>
                        <Lightbulb className="w-4 h-4 text-[#ffc107]" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{
                        background: 'rgba(33, 150, 243, 0.2)'
                      }}>
                        <Sparkles className="w-4 h-4 text-[#2196f3]" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm text-[#4a3f35] mb-1">{insight.title}</h4>
                    <p className="text-xs text-[#8b7d6b]">{insight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Matched Students */}
        <Card className="glass-card border-0 shadow-lg rounded-2xl overflow-hidden mb-6">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-[#a67c52]" />
              <h3 className="text-sm text-[#4a3f35]">AI Student Matching</h3>
            </div>

            <div className="space-y-3">
              {matchedStudents.map((student, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl glass">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm shadow-md" style={{
                      background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
                    }}>
                      {student.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#4a3f35]">{student.name}</p>
                      <p className="text-xs text-[#8b7d6b] truncate">{student.reason}</p>
                    </div>
                  </div>
                  <Badge className="text-xs px-2 py-1 text-white border-0 shadow-sm ml-2" style={{
                    background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
                  }}>
                    {student.match}%
                  </Badge>
                </div>
              ))}
            </div>

            <Button 
              variant="ghost" 
              className="w-full mt-3 text-[#a67c52] hover:bg-transparent"
              onClick={() => navigateTo('mentorship')}
            >
              View All Matches →
            </Button>
          </CardContent>
        </Card>

        {/* Career Path Contribution */}
        <Card className="glass-card border-0 shadow-lg rounded-2xl overflow-hidden mb-6">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Eye className="w-5 h-5 text-[#a67c52]" />
              <div>
                <h3 className="text-sm text-[#4a3f35]">Career Shadowing Impact</h3>
                <p className="text-xs text-[#8b7d6b]">Students learning from your journey</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl glass">
                <span className="text-sm text-[#4a3f35]">Profile Views</span>
                <span className="text-lg text-[#a67c52]">1,240</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl glass">
                <span className="text-sm text-[#4a3f35]">Career Path Followers</span>
                <span className="text-lg text-[#a67c52]">87</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl glass">
                <span className="text-sm text-[#4a3f35]">Insights Shared</span>
                <span className="text-lg text-[#a67c52]">23</span>
              </div>
            </div>

            <div className="mt-4 p-3 rounded-xl" style={{
              background: 'linear-gradient(135deg, rgba(166, 124, 82, 0.1), rgba(212, 180, 150, 0.1))'
            }}>
              <p className="text-xs text-[#8b7d6b]">
                <strong className="text-[#4a3f35]">Your Impact:</strong> Students use your career journey 
                as a reference for their own path planning
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Communication Analysis */}
        <Card className="glass-card border-0 shadow-lg rounded-2xl overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <MessageCircle className="w-5 h-5 text-[#a67c52]" />
              <div>
                <h3 className="text-sm text-[#4a3f35]">Communication Analysis</h3>
                <p className="text-xs text-[#8b7d6b]">AI-analyzed interaction quality</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-3 rounded-xl glass">
                <p className="text-2xl text-[#a67c52] mb-1">4.2</p>
                <p className="text-xs text-[#8b7d6b]">Avg Response Time (hrs)</p>
              </div>
              <div className="text-center p-3 rounded-xl glass">
                <p className="text-2xl text-[#a67c52] mb-1">94%</p>
                <p className="text-xs text-[#8b7d6b]">Message Clarity</p>
              </div>
              <div className="text-center p-3 rounded-xl glass">
                <p className="text-2xl text-[#a67c52] mb-1">87%</p>
                <p className="text-xs text-[#8b7d6b]">Empathy Score</p>
              </div>
              <div className="text-center p-3 rounded-xl glass">
                <p className="text-2xl text-[#a67c52] mb-1">92%</p>
                <p className="text-xs text-[#8b7d6b]">Actionable Advice</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
