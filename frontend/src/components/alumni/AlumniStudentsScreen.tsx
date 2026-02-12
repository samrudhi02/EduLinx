import { AlumniScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Users, TrendingUp, MessageSquare, Calendar,
  CheckCircle2, AlertCircle
} from 'lucide-react';
import { AlumniBottomNav } from './AlumniBottomNav';
import { getThemeClasses } from '../utils/themeUtils';

interface AlumniStudentsScreenProps {
  navigateTo: (screen: AlumniScreen) => void;
  theme: Theme;
  students: AlumniStudentSummary[];
}

interface AlumniStudentSummary {
  id: string;
  name: string;
  batch: string;
  progress: number;
  sessionsCompleted: number;
  nextSession: string;
  status: 'excellent' | 'on-track' | 'needs-attention';
  goal: string;
  recentActivity: string;
}

export function AlumniStudentsScreen({ navigateTo, theme, students }: AlumniStudentsScreenProps) {
  const tc = getThemeClasses(theme);

  return (
    <div className="min-h-screen pb-24 relative">
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className={`text-2xl ${tc.text}`}>My Students</h1>
          <Badge className={`text-xs px-3 py-1 border ${tc.badge.purple}`}>
            {students.length} Active
          </Badge>
        </div>

        {/* Students List */}
        <div className="space-y-4">
          {students.map((student) => (
            <Card 
              key={student.id}
              className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all`}
              onClick={() => navigateTo('student-detail')}
            >
              <CardContent className="p-5">
                {/* Header */}
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-white text-lg shrink-0 shadow-md" style={{
                    background: tc.gradient.purple
                  }}>
                    {student.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className={`text-sm ${tc.text}`}>{student.name}</h4>
                      <Badge variant="outline" className={`text-xs px-2 py-0.5 border ${
                        student.status === 'excellent'
                          ? tc.badge.green
                          : student.status === 'on-track'
                          ? tc.badge.blue
                          : tc.badge.orange
                      }`}>
                        {student.status === 'excellent' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                        {student.status === 'needs-attention' && <AlertCircle className="w-3 h-3 mr-1" />}
                        {student.status.replace('-', ' ')}
                      </Badge>
                    </div>
                    <p className={`text-xs ${tc.textMuted} mb-1`}>Batch {student.batch}</p>
                    <p className={`text-xs ${tc.text}`}>Goal: {student.goal}</p>
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className={tc.textMuted}>Overall Progress</span>
                    <span className={tc.text}>{student.progress}%</span>
                  </div>
                  <Progress value={student.progress} className="h-2" />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className={`p-2 rounded-lg border ${tc.background.light}`}>
                    <p className={`text-xs ${tc.textMuted} mb-1`}>Sessions</p>
                    <p className={`text-sm ${tc.text}`}>{student.sessionsCompleted} completed</p>
                  </div>
                  <div className={`p-2 rounded-lg border ${tc.background.light}`}>
                    <p className={`text-xs ${tc.textMuted} mb-1`}>Next Session</p>
                    <p className={`text-sm ${tc.text}`}>{student.nextSession}</p>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className={`p-3 rounded-lg border mb-3 ${tc.background.light}`}>
                  <p className={`text-xs ${tc.textMuted} mb-1`}>Recent Activity</p>
                  <p className={`text-sm ${tc.text}`}>{student.recentActivity}</p>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    className="flex-1 h-9 rounded-lg text-white"
                    style={{ background: tc.gradient.purple }}
                  >
                    <MessageSquare className="w-4 h-4 mr-1" />
                    Message
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="flex-1 h-9 rounded-lg border"
                    style={{ borderColor: tc.accentPurple, color: tc.accentPurple }}
                  >
                    <Calendar className="w-4 h-4 mr-1" />
                    Schedule
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          {students.length === 0 && (
            <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
              <CardContent className="p-4 text-center">
                <p className={`text-sm ${tc.text}`}>No active students yet</p>
                <p className={`text-xs ${tc.textMuted} mt-1`}>Approve mentorship requests to start mentoring.</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Summary Stats */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mt-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5" style={{ color: tc.accentPurple }} />
              <h3 className={`text-sm ${tc.text}`}>Mentorship Summary</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-3 rounded-xl border" style={{
                borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'
              }}>
                <p className="text-2xl mb-1" style={{ color: tc.accentPurple }}>{students.length}</p>
                <p className={`text-xs ${tc.textMuted}`}>Active Students</p>
              </div>
              <div className="text-center p-3 rounded-xl border" style={{
                borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'
              }}>
                <p className="text-2xl mb-1" style={{ color: tc.accentPurple }}>
                  {students.reduce((sum, s) => sum + s.sessionsCompleted, 0)}
                </p>
                <p className={`text-xs ${tc.textMuted}`}>Total Sessions</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AlumniBottomNav 
        currentScreen="students" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}
