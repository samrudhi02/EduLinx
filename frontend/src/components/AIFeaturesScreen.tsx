import { Screen } from '../App';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, Sparkles, Brain, Target, TrendingUp,
  MessageSquare, User, BarChart3, Lightbulb, Award,
  ChevronRight, CheckCircle2, AlertCircle
} from 'lucide-react';

interface AIFeaturesScreenProps {
  navigateTo: (screen: Screen) => void;
}

export function AIFeaturesScreen({ navigateTo }: AIFeaturesScreenProps) {
  const aiFeatures = [
    {
      title: 'AI Mentor Recommendations',
      description: 'Get personalized mentor matches based on your goals',
      icon: User,
      color: 'from-purple-500 to-purple-600',
      status: 'active'
    },
    {
      title: 'Skill Gap Analysis',
      description: 'Identify areas for improvement in your skill set',
      icon: BarChart3,
      color: 'from-blue-500 to-blue-600',
      status: 'active'
    },
    {
      title: 'Career Path Advisor',
      description: 'AI-powered guidance for your career journey',
      icon: Target,
      color: 'from-green-500 to-green-600',
      status: 'active'
    },
    {
      title: 'Soft Skills Trainer',
      description: 'Practice communication and interpersonal skills',
      icon: MessageSquare,
      color: 'from-pink-500 to-pink-600',
      status: 'new'
    },
    {
      title: 'Personality Mapping',
      description: 'Understand your work style and preferences',
      icon: Brain,
      color: 'from-indigo-500 to-indigo-600',
      status: 'active'
    },
    {
      title: 'Career Shadowing Mode',
      description: 'Virtual experiences in different career paths',
      icon: Lightbulb,
      color: 'from-orange-500 to-orange-600',
      status: 'new'
    }
  ];

  const careerReadinessBreakdown = [
    { category: 'Technical Skills', score: 72, color: 'bg-blue-500' },
    { category: 'Soft Skills', score: 65, color: 'bg-purple-500' },
    { category: 'Resume Quality', score: 67, color: 'bg-green-500' },
    { category: 'Interview Skills', score: 58, color: 'bg-orange-500' },
    { category: 'Project Portfolio', score: 70, color: 'bg-pink-500' }
  ];

  const skillGaps = [
    {
      skill: 'System Design',
      current: 40,
      target: 80,
      priority: 'High',
      recommendation: 'Complete System Design track'
    },
    {
      skill: 'Communication',
      current: 60,
      target: 85,
      priority: 'Medium',
      recommendation: 'Practice with AI Soft Skills Trainer'
    },
    {
      skill: 'Leadership',
      current: 50,
      target: 75,
      priority: 'Medium',
      recommendation: 'Take leadership workshops'
    }
  ];

  const aiInsights = [
    {
      type: 'success',
      title: 'Strong Technical Foundation',
      description: 'Your coding skills are above average for your level'
    },
    {
      type: 'warning',
      title: 'Improve Interview Skills',
      description: 'Practice mock interviews to boost confidence'
    },
    {
      type: 'info',
      title: 'Resume Enhancement',
      description: 'Add 2-3 more projects to strengthen your profile'
    }
  ];

  const personalityTraits = [
    { trait: 'Analytical', percentage: 85 },
    { trait: 'Collaborative', percentage: 78 },
    { trait: 'Creative', percentage: 70 },
    { trait: 'Detail-Oriented', percentage: 82 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-blue-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 px-6 pt-8 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={() => navigateTo('dashboard')}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-white text-2xl">AI Features</h1>
              <Sparkles className="w-6 h-6 text-yellow-300" />
            </div>
            <p className="text-purple-100 text-sm">Intelligent career guidance</p>
          </div>
        </div>
      </div>

      <div className="px-6 mt-6">
        {/* AI Features Grid */}
        <div className="mb-6">
          <h3 className="mb-4">AI-Powered Tools</h3>
          <div className="grid grid-cols-2 gap-3">
            {aiFeatures.map((feature, idx) => (
              <Card
                key={idx}
                className="border-0 shadow-md cursor-pointer hover:shadow-lg transition-all active:scale-95"
              >
                <CardContent className="p-0">
                  <div className={`bg-gradient-to-br ${feature.color} p-4 rounded-t-xl relative`}>
                    {feature.status === 'new' && (
                      <Badge className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 border-0 text-xs px-2 py-0">
                        New
                      </Badge>
                    )}
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-white text-sm">{feature.title}</p>
                  </div>
                  <div className="p-3 bg-white rounded-b-xl">
                    <p className="text-xs text-gray-600 line-clamp-2 mb-2">
                      {feature.description}
                    </p>
                    <div className="flex items-center justify-end">
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Career Readiness Analysis */}
        <Card className="border-0 shadow-lg mb-6">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm">Career Readiness Analysis</h3>
                <p className="text-xs text-gray-500">AI-powered assessment</p>
              </div>
            </div>

            <div className="space-y-3">
              {careerReadinessBreakdown.map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-gray-700">{item.category}</span>
                    <span className="text-sm text-gray-900">{item.score}%</span>
                  </div>
                  <Progress value={item.score} className="h-2" />
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <p className="text-sm text-gray-800">Overall Score: 68%</p>
              </div>
              <p className="text-xs text-gray-600">
                You're in the top 25% of students at your level!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Skill Gap Analysis */}
        <Card className="border-0 shadow-lg mb-6">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm">Skill Gap Analysis</h3>
                <p className="text-xs text-gray-500">Areas for improvement</p>
              </div>
            </div>

            <div className="space-y-4">
              {skillGaps.map((gap, idx) => (
                <div key={idx} className="p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm">{gap.skill}</h4>
                    <Badge 
                      variant="outline"
                      className={`text-xs ${
                        gap.priority === 'High'
                          ? 'border-red-300 text-red-700'
                          : 'border-orange-300 text-orange-700'
                      }`}
                    >
                      {gap.priority} Priority
                    </Badge>
                  </div>
                  
                  <div className="mb-2">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Current: {gap.current}%</span>
                      <span>Target: {gap.target}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                        style={{ width: `${gap.current}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-gray-700">{gap.recommendation}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Insights */}
        <Card className="border-0 shadow-lg mb-6">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h3 className="text-sm">AI Insights</h3>
            </div>

            <div className="space-y-3">
              {aiInsights.map((insight, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-3 p-3 rounded-xl ${
                    insight.type === 'success'
                      ? 'bg-green-50 border border-green-200'
                      : insight.type === 'warning'
                      ? 'bg-orange-50 border border-orange-200'
                      : 'bg-blue-50 border border-blue-200'
                  }`}
                >
                  <div className="shrink-0">
                    {insight.type === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : insight.type === 'warning' ? (
                      <AlertCircle className="w-5 h-5 text-orange-600" />
                    ) : (
                      <Sparkles className="w-5 h-5 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm mb-1">{insight.title}</h4>
                    <p className="text-xs text-gray-600">{insight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Personality Mapping */}
        <Card className="border-0 shadow-lg mb-6">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm">Personality Profile</h3>
                <p className="text-xs text-gray-500">Based on your interactions</p>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              {personalityTraits.map((trait, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-gray-700">{trait.trait}</span>
                    <span className="text-sm text-purple-600">{trait.percentage}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                      style={{ width: `${trait.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl">
              <p className="text-xs text-gray-700">
                <strong>Best Fit Roles:</strong> Software Engineer, Data Analyst, Research Scientist
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Soft Skills Trainer CTA */}
        <Card className="border-0 shadow-lg bg-gradient-to-br from-pink-500 to-purple-600">
          <CardContent className="p-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-white mb-1">Try AI Soft Skills Trainer</h3>
                <p className="text-sm text-purple-100 mb-4">
                  Practice interviews, presentations, and communication skills with AI feedback
                </p>
                <Button className="bg-white text-purple-600 hover:bg-purple-50">
                  Start Practice Session
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
