import { IndustryScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { 
  MessageSquare, TrendingUp, Award, Send, 
  CheckCircle2, Clock
} from 'lucide-react';
import { BottomNav } from './BottomNav';

interface IndustryFeedbackScreenProps {
  navigateTo: (screen: IndustryScreen) => void;
  theme: Theme;
}

export function IndustryFeedbackScreen({ navigateTo, theme }: IndustryFeedbackScreenProps) {
  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          card: 'bg-[rgba(30,30,50,0.7)] backdrop-blur-md border-[rgba(255,255,255,0.1)]',
          text: 'text-gray-100',
          textMuted: 'text-gray-400',
          input: 'bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-gray-100',
          accent: '#4caf50',
          gradient: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)'
        };
      case 'light':
        return {
          card: 'bg-white/80 backdrop-blur-md border-gray-200',
          text: 'text-gray-900',
          textMuted: 'text-gray-600',
          input: 'bg-gray-50 border-gray-200 text-gray-900',
          accent: '#4caf50',
          gradient: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)'
        };
      default:
        return {
          card: 'glass-card',
          text: 'text-[#4a3f35]',
          textMuted: 'text-[#8b7d6b]',
          input: 'glass border-[rgba(166,124,82,0.2)] text-[#4a3f35]',
          accent: '#4caf50',
          gradient: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)'
        };
    }
  };

  const tc = getThemeClasses();

  const skillDemands = [
    { skill: 'Cloud Computing (AWS/Azure)', priority: 'High', demand: 'Rising' },
    { skill: 'Microservices Architecture', priority: 'High', demand: 'Steady' },
    { skill: 'DevOps & CI/CD', priority: 'Medium', demand: 'Rising' },
    { skill: 'System Design', priority: 'High', demand: 'Critical' }
  ];

  const feedbackHistory = [
    {
      id: 1,
      date: 'Dec 10, 2025',
      topic: 'Placement Quality',
      feedback: 'Excellent quality candidates. Students are well-prepared with strong fundamentals.',
      status: 'submitted',
      response: 'Thank you for your feedback! We\'re glad our training programs are effective.'
    },
    {
      id: 2,
      date: 'Nov 25, 2025',
      topic: 'Skill Gaps',
      feedback: 'Need more focus on cloud technologies and microservices in curriculum.',
      status: 'submitted',
      response: 'We\'ve incorporated your suggestions into our upcoming curriculum update.'
    },
    {
      id: 3,
      date: 'Nov 15, 2025',
      topic: 'Process Improvement',
      feedback: 'The AI matching system is very helpful. Reduces screening time significantly.',
      status: 'submitted',
      response: null
    }
  ];

  const feedbackCategories = [
    { label: 'Placement Quality', icon: Award, selected: false },
    { label: 'Skill Demand', icon: TrendingUp, selected: false },
    { label: 'Process Improvement', icon: MessageSquare, selected: false }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className={`text-2xl mb-1 ${tc.text}`}>Feedback</h1>
            <p className={`text-sm ${tc.textMuted}`}>Share insights with institute</p>
          </div>
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* Submit New Feedback */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Submit Feedback</h3>
            </div>

            <div className="space-y-4">
              {/* Category Selection */}
              <div>
                <label className={`text-sm mb-2 block ${tc.text}`}>Feedback Category</label>
                <div className="grid grid-cols-3 gap-2">
                  {feedbackCategories.map((cat, idx) => (
                    <button
                      key={idx}
                      className={`p-3 rounded-xl border-2 text-center transition-all ${
                        cat.selected 
                          ? 'border-current shadow-md'
                          : 'border-transparent'
                      } ${tc.card}`}
                      style={cat.selected ? { borderColor: tc.accent } : {}}
                    >
                      <cat.icon className="w-5 h-5 mx-auto mb-1" style={{ color: tc.accent }} />
                      <p className={`text-xs ${tc.text}`}>{cat.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Feedback Text */}
              <div>
                <label className={`text-sm mb-1.5 block ${tc.text}`}>Your Feedback</label>
                <Textarea 
                  placeholder="Share your insights, suggestions, or observations about student quality, skills, or hiring process..."
                  className={`${tc.input} rounded-xl min-h-[120px] resize-none`}
                />
              </div>

              <Button 
                className="w-full h-12 text-white rounded-xl shadow-lg"
                style={{ background: tc.gradient }}
              >
                <Send className="w-5 h-5 mr-2" />
                Submit Feedback
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Skill Demand Suggestions */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Skill Demand Suggestions</h3>
            </div>

            <div className="space-y-3">
              {skillDemands.map((item, idx) => (
                <div key={idx} className={`p-4 rounded-xl border ${
                  theme === 'dark'
                    ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                    : theme === 'light'
                    ? 'bg-gray-50 border-gray-200'
                    : 'glass border-[rgba(166,124,82,0.2)]'
                }`}>
                  <div className="flex items-start justify-between mb-2">
                    <h4 className={`text-sm ${tc.text}`}>{item.skill}</h4>
                    <div className="flex gap-2">
                      <Badge className={`text-xs px-2 py-0.5 border-0 text-white shadow-sm`} style={{
                        background: item.priority === 'High'
                          ? 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)'
                          : 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)'
                      }}>
                        {item.priority}
                      </Badge>
                      <Badge className={`text-xs px-2 py-0.5 border ${
                        item.demand === 'Critical' || item.demand === 'Rising'
                          ? theme === 'dark' 
                            ? 'bg-[rgba(76,175,80,0.2)] text-green-300 border-[rgba(76,175,80,0.3)]'
                            : theme === 'light'
                            ? 'bg-green-50 text-green-700 border-green-200'
                            : 'bg-[rgba(76,175,80,0.15)] text-[#4caf50] border-[rgba(76,175,80,0.3)]'
                          : theme === 'dark' 
                            ? 'bg-[rgba(100,150,255,0.2)] text-blue-300 border-[rgba(100,150,255,0.3)]'
                            : theme === 'light'
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : 'bg-[rgba(166,124,82,0.15)] text-[#a67c52] border-[rgba(166,124,82,0.3)]'
                      }`}>
                        {item.demand}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className={`text-xs ${tc.textMuted} mt-4 p-3 rounded-lg`} style={{
              background: theme === 'dark' ? 'rgba(255,255,255,0.03)' : theme === 'light' ? 'rgba(0,0,0,0.03)' : 'rgba(166,124,82,0.05)'
            }}>
              💡 These suggestions help institutes align curriculum with industry needs
            </p>
          </CardContent>
        </Card>

        {/* Feedback History */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Feedback History</h3>
            </div>

            <div className="space-y-4">
              {feedbackHistory.map((item) => (
                <div key={item.id} className={`p-4 rounded-xl border ${
                  theme === 'dark'
                    ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                    : theme === 'light'
                    ? 'bg-gray-50 border-gray-200'
                    : 'glass border-[rgba(166,124,82,0.2)]'
                }`}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className={`text-sm ${tc.text} mb-1`}>{item.topic}</h4>
                      <p className={`text-xs ${tc.textMuted}`}>{item.date}</p>
                    </div>
                    <Badge className={`text-xs px-2 py-1 border-0 text-white shadow-sm`} style={{
                      background: item.status === 'submitted'
                        ? 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
                        : 'linear-gradient(135deg, rgba(255, 152, 0, 0.9), rgba(245, 124, 0, 0.9))'
                    }}>
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      {item.status}
                    </Badge>
                  </div>

                  <p className={`text-sm ${tc.text} mb-3`}>{item.feedback}</p>

                  {item.response && (
                    <div className="p-3 rounded-lg border-l-4" style={{
                      borderColor: tc.accent,
                      background: theme === 'dark' 
                        ? 'rgba(76, 175, 80, 0.05)' 
                        : theme === 'light'
                        ? 'rgba(76, 175, 80, 0.03)'
                        : 'rgba(76, 175, 80, 0.05)'
                    }}>
                      <p className={`text-xs ${tc.textMuted} mb-1`}>Institute Response:</p>
                      <p className={`text-xs ${tc.text}`}>{item.response}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <BottomNav 
        currentScreen="feedback" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}
