import { StudentScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  BookOpen, CheckCircle2, Circle, TrendingUp,
  Target, Award, Clock
} from 'lucide-react';
import { StudentBottomNav } from './StudentBottomNav';
import { getThemeClasses } from '../utils/themeUtils';

interface StudentCareerScreenProps {
  navigateTo: (screen: StudentScreen) => void;
  theme: Theme;
}

export function StudentCareerScreen({ navigateTo, theme }: StudentCareerScreenProps) {
  const tc = getThemeClasses(theme);

  const currentTrack = {
    title: 'Machine Learning Engineer',
    progress: 65,
    completedModules: 13,
    totalModules: 20,
    estimatedTime: '6 weeks remaining'
  };

  const tasks = [
    { title: 'Complete Python Data Structures', completed: true, priority: 'High' },
    { title: 'Build ML Classification Project', completed: false, priority: 'High' },
    { title: 'Read "Hands-On ML" Chapter 5-7', completed: false, priority: 'Medium' },
    { title: 'Practice Leetcode (10 problems)', completed: false, priority: 'Medium' },
    { title: 'Update LinkedIn Profile', completed: true, priority: 'Low' }
  ];

  const tracks = [
    { title: 'Data Structures & Algorithms', progress: 80, modules: 15 },
    { title: 'Machine Learning Fundamentals', progress: 65, modules: 20 },
    { title: 'System Design', progress: 30, modules: 12 },
    { title: 'Behavioral Interview Prep', progress: 45, modules: 8 }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      <div className="px-6 pt-8 pb-6 relative z-10">
        <h1 className={`text-2xl mb-6 ${tc.text}`}>Career Preparation</h1>

        {/* Current Track */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>Current Track</h3>
              </div>
              <Button 
                variant="ghost" 
                size="sm"
                className="h-8 text-xs"
                style={{ color: tc.accent }}
                onClick={() => navigateTo('career-tracks')}
              >
                View All →
              </Button>
            </div>

            <h4 className={`text-lg mb-3 ${tc.text}`}>{currentTrack.title}</h4>
            
            <div className="flex items-center justify-between text-sm mb-2">
              <span className={tc.textMuted}>
                {currentTrack.completedModules}/{currentTrack.totalModules} modules
              </span>
              <span className={tc.text}>{currentTrack.progress}%</span>
            </div>
            <Progress value={currentTrack.progress} className="h-3 mb-3" />
            
            <div className="flex items-center gap-2 text-xs">
              <Clock className={`w-4 h-4 ${tc.textMuted}`} />
              <span className={tc.textMuted}>{currentTrack.estimatedTime}</span>
            </div>
          </CardContent>
        </Card>

        {/* Task Checklist */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>This Week's Tasks</h3>
              </div>
              <Badge className={`text-xs px-2 py-1 border ${tc.badge.blue}`}>
                2/5 Done
              </Badge>
            </div>

            <div className="space-y-3">
              {tasks.map((task, idx) => (
                <div key={idx} className={`p-3 rounded-xl border ${tc.background.light} flex items-start gap-3`}>
                  <div className="w-5 h-5 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{
                    background: task.completed ? tc.gradient.green : 'transparent',
                    border: task.completed ? 'none' : `2px solid ${tc.accent}`
                  }}>
                    {task.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    ) : (
                      <Circle className="w-3 h-3" style={{ color: tc.accent }} />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm ${tc.text} ${task.completed ? 'line-through opacity-60' : ''}`}>
                      {task.title}
                    </h4>
                    <Badge 
                      variant="outline" 
                      className={`text-xs px-2 py-0 mt-1 border ${
                        task.priority === 'High' 
                          ? tc.badge.orange
                          : task.priority === 'Medium'
                          ? tc.badge.blue
                          : tc.badge.green
                      }`}
                    >
                      {task.priority} Priority
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* All Tracks */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>All Learning Tracks</h3>
            </div>

            <div className="space-y-4">
              {tracks.map((track, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex-1">
                      <h4 className={`text-sm ${tc.text} mb-1`}>{track.title}</h4>
                      <p className={`text-xs ${tc.textMuted}`}>{track.modules} modules</p>
                    </div>
                    <span className={`text-sm ${tc.text}`}>{track.progress}%</span>
                  </div>
                  <Progress value={track.progress} className="h-2" />
                </div>
              ))}
            </div>

            <Button 
              className="w-full h-11 rounded-lg text-white shadow-md mt-4"
              style={{ background: tc.gradient.blue }}
              onClick={() => navigateTo('career-tracks')}
            >
              View All Tracks
            </Button>
          </CardContent>
        </Card>
      </div>

      <StudentBottomNav 
        currentScreen="career" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}
