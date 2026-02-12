import { StudentScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  FileText, Upload, CheckCircle2, AlertCircle, 
  Download, Eye, Calendar, TrendingUp
} from 'lucide-react';
import { StudentBottomNav } from './StudentBottomNav';
import { getThemeClasses } from '../utils/themeUtils';

interface StudentResumeScreenProps {
  navigateTo: (screen: StudentScreen) => void;
  theme: Theme;
}

export function StudentResumeScreen({ navigateTo, theme }: StudentResumeScreenProps) {
  const tc = getThemeClasses(theme);
  const resumeScore = 85;

  const timeline = [
    { date: 'Jan 15, 2024', action: 'Resume uploaded', status: 'completed' },
    { date: 'Jan 18, 2024', action: 'AI analysis completed', status: 'completed' },
    { date: 'Jan 20, 2024', action: 'Skills section updated', status: 'completed' },
    { date: 'Pending', action: 'Add 2 more projects', status: 'pending' }
  ];

  const improvements = [
    { title: 'Add quantifiable achievements', impact: 'High', completed: false },
    { title: 'Include 2 more technical projects', impact: 'High', completed: false },
    { title: 'Add certifications section', impact: 'Medium', completed: false },
    { title: 'Improve action verbs', impact: 'Low', completed: true }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <h1 className={`text-2xl mb-6 ${tc.text}`}>Resume Manager</h1>

        {/* Resume Score Card */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>Resume Score</h3>
              </div>
              <Badge className="text-white border-0 shadow-sm" style={{
                background: resumeScore >= 80 
                  ? tc.gradient.green
                  : resumeScore >= 60
                  ? tc.gradient.orange
                  : 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)'
              }}>
                {resumeScore}/100
              </Badge>
            </div>
            <Progress value={resumeScore} className="h-3 mb-3" />
            <p className={`text-xs ${tc.textMuted}`}>
              Great score! Complete 2 more improvements to reach 95+
            </p>
          </CardContent>
        </Card>

        {/* Current Resume */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <h3 className={`text-sm mb-4 ${tc.text}`}>Current Resume</h3>
            <div className={`p-4 rounded-xl border ${tc.background.light} flex items-center gap-4`}>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{
                background: tc.gradient.blue
              }}>
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className={`text-sm mb-1 ${tc.text}`}>Priya_Kumar_Resume.pdf</h4>
                <p className={`text-xs ${tc.textMuted}`}>Uploaded Jan 20, 2024 • 245 KB</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4">
              <Button 
                size="sm" 
                variant="outline"
                className="h-9 text-xs rounded-lg border"
                style={{ borderColor: tc.accent, color: tc.accent }}
              >
                <Eye className="w-3 h-3 mr-1" />
                View
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                className="h-9 text-xs rounded-lg border"
                style={{ borderColor: tc.accent, color: tc.accent }}
              >
                <Download className="w-3 h-3 mr-1" />
                Download
              </Button>
              <Button 
                size="sm" 
                className="h-9 text-xs rounded-lg text-white"
                style={{ background: tc.gradient.blue }}
              >
                <Upload className="w-3 h-3 mr-1" />
                Replace
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Suggested Improvements */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Suggested Improvements</h3>
            </div>

            <div className="space-y-3">
              {improvements.map((item, idx) => (
                <div key={idx} className={`p-3 rounded-xl border ${tc.background.light} flex items-start gap-3`}>
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{
                    background: item.completed ? tc.gradient.green : 'rgba(100, 150, 255, 0.2)'
                  }}>
                    {item.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    ) : (
                      <AlertCircle className="w-4 h-4" style={{ color: tc.accent }} />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm mb-1 ${tc.text}`}>{item.title}</h4>
                    <Badge 
                      variant="outline" 
                      className={`text-xs px-2 py-0 border ${
                        item.impact === 'High' 
                          ? `${tc.badge.orange}`
                          : item.impact === 'Medium'
                          ? `${tc.badge.blue}`
                          : `${tc.badge.green}`
                      }`}
                    >
                      {item.impact} Impact
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Resume Progress Timeline */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Resume Progress Timeline</h3>
            </div>

            <div className="space-y-4">
              {timeline.map((event, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      event.status === 'completed' 
                        ? 'bg-gradient-to-br from-[#4caf50] to-[#45a049]'
                        : theme === 'dark'
                        ? 'bg-[rgba(255,255,255,0.1)]'
                        : 'bg-gray-200'
                    }`}>
                      {event.status === 'completed' ? (
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      ) : (
                        <div className="w-2 h-2 rounded-full" style={{
                          background: theme === 'dark' ? 'rgba(255,255,255,0.3)' : '#666'
                        }} />
                      )}
                    </div>
                    {idx < timeline.length - 1 && (
                      <div className={`w-0.5 h-8 ${
                        event.status === 'completed'
                          ? theme === 'dark' ? 'bg-green-500/30' : 'bg-green-500/50'
                          : theme === 'dark' ? 'bg-white/10' : 'bg-gray-300'
                      }`} />
                    )}
                  </div>
                  <div className="flex-1 pb-2">
                    <p className={`text-sm ${tc.text} mb-1`}>{event.action}</p>
                    <p className={`text-xs ${tc.textMuted}`}>{event.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <StudentBottomNav 
        currentScreen="profile" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}
