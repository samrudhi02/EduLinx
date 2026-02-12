import { StudentScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Trophy, Zap, Award, Star, TrendingUp,
  Target, Users, Medal
} from 'lucide-react';
import { StudentBottomNav } from './StudentBottomNav';
import { getThemeClasses } from '../utils/themeUtils';

interface StudentGamificationScreenProps {
  navigateTo: (screen: StudentScreen) => void;
  theme: Theme;
}

export function StudentGamificationScreen({ navigateTo, theme }: StudentGamificationScreenProps) {
  const tc = getThemeClasses(theme);

  const stats = {
    totalXP: 1250,
    level: 8,
    nextLevelXP: 1500,
    streak: 7,
    rank: 12,
    totalStudents: 150
  };

  const badges = [
    { name: 'Quick Learner', icon: Zap, earned: true, rarity: 'gold' },
    { name: 'Consistent Student', icon: Target, earned: true, rarity: 'silver' },
    { name: 'Top Performer', icon: Star, earned: true, rarity: 'gold' },
    { name: 'Team Player', icon: Users, earned: false, rarity: 'bronze' },
    { name: 'Code Master', icon: Trophy, earned: false, rarity: 'platinum' },
    { name: 'Interview Pro', icon: Medal, earned: false, rarity: 'silver' }
  ];

  const recentActivity = [
    { action: 'Completed ML Module 3', xp: 50, date: 'Today' },
    { action: 'Finished 5 Leetcode Problems', xp: 75, date: 'Yesterday' },
    { action: 'Mentorship Session with Rahul', xp: 30, date: '2 days ago' },
    { action: 'Updated Resume', xp: 25, date: '3 days ago' }
  ];

  const leaderboard = [
    { name: 'Amit Patel', xp: 1850, level: 11 },
    { name: 'Sarah Chen', xp: 1620, level: 10 },
    { name: 'You', xp: 1250, level: 8, isCurrentUser: true },
    { name: 'Lisa Wang', xp: 1180, level: 8 },
    { name: 'John Doe', xp: 1050, level: 7 }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      <div className="px-6 pt-8 pb-6 relative z-10">
        <h1 className={`text-2xl mb-6 ${tc.text}`}>Achievements</h1>

        {/* Level & XP Card */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className={`text-3xl ${tc.text} mb-1`}>Level {stats.level}</h3>
                <p className={`text-sm ${tc.textMuted}`}>Rising Star</p>
              </div>
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl shadow-lg" style={{
                background: tc.gradient.blue
              }}>
                <Trophy className="w-8 h-8" />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm mb-2">
              <span className={tc.textMuted}>{stats.totalXP} / {stats.nextLevelXP} XP</span>
              <span className={tc.text}>{Math.round((stats.totalXP / stats.nextLevelXP) * 100)}%</span>
            </div>
            <Progress value={(stats.totalXP / stats.nextLevelXP) * 100} className="h-3 mb-3" />
            
            <p className={`text-xs ${tc.textMuted}`}>
              {stats.nextLevelXP - stats.totalXP} XP needed to reach Level {stats.level + 1}
            </p>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className={`${tc.card} border rounded-2xl p-4 shadow-lg`}>
            <Zap className="w-5 h-5 mb-2 text-[#ffc107]" />
            <p className="text-2xl mb-1 text-[#ffc107]">{stats.streak} 🔥</p>
            <p className={`text-xs ${tc.textMuted}`}>Day Streak</p>
          </div>
          <div className={`${tc.card} border rounded-2xl p-4 shadow-lg`}>
            <TrendingUp className="w-5 h-5 mb-2" style={{ color: tc.accent }} />
            <p className="text-2xl mb-1" style={{ color: tc.accent }}>#{stats.rank}</p>
            <p className={`text-xs ${tc.textMuted}`}>Batch Rank</p>
          </div>
        </div>

        {/* Badges */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" style={{ color: tc.accent }} />
                <h3 className={`text-sm ${tc.text}`}>Badges</h3>
              </div>
              <Badge className={`text-xs px-2 py-1 border ${tc.badge.blue}`}>
                3/6 Earned
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {badges.map((badge, idx) => (
                <div 
                  key={idx}
                  className={`p-3 rounded-xl border text-center ${
                    badge.earned 
                      ? tc.background.light
                      : theme === 'dark' 
                      ? 'bg-[rgba(255,255,255,0.02)] border-[rgba(255,255,255,0.05)] opacity-40'
                      : 'bg-gray-50/50 border-gray-100 opacity-40'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${
                    badge.earned 
                      ? badge.rarity === 'gold'
                        ? 'bg-gradient-to-br from-[#ffc107] to-[#ff9800] text-white'
                        : badge.rarity === 'platinum'
                        ? 'bg-gradient-to-br from-[#9e9e9e] to-[#616161] text-white'
                        : badge.rarity === 'silver'
                        ? 'bg-gradient-to-br from-[#e0e0e0] to-[#9e9e9e] text-gray-700'
                        : 'bg-gradient-to-br from-[#d4a574] to-[#a67c52] text-white'
                      : theme === 'dark' ? 'bg-[rgba(255,255,255,0.05)]' : 'bg-gray-200'
                  }`}>
                    <badge.icon className="w-6 h-6" />
                  </div>
                  <p className={`text-xs ${badge.earned ? tc.text : tc.textMuted}`}>
                    {badge.name}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Recent Activity</h3>
            </div>

            <div className="space-y-3">
              {recentActivity.map((activity, idx) => (
                <div key={idx} className={`p-3 rounded-xl border ${tc.background.light} flex items-center justify-between`}>
                  <div>
                    <h4 className={`text-sm ${tc.text} mb-1`}>{activity.action}</h4>
                    <p className={`text-xs ${tc.textMuted}`}>{activity.date}</p>
                  </div>
                  <Badge className="text-xs px-2 py-1 text-white border-0 shadow-sm" style={{
                    background: tc.gradient.green
                  }}>
                    +{activity.xp} XP
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Leaderboard */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Batch Leaderboard</h3>
            </div>

            <div className="space-y-2">
              {leaderboard.map((student, idx) => (
                <div 
                  key={idx}
                  className={`p-3 rounded-xl flex items-center gap-3 ${
                    student.isCurrentUser
                      ? theme === 'dark'
                        ? 'bg-[rgba(33,150,243,0.15)] border border-[rgba(33,150,243,0.3)]'
                        : 'bg-blue-50 border border-blue-200'
                      : `border ${tc.background.light}`
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm ${
                    idx === 0 ? 'bg-gradient-to-br from-[#ffc107] to-[#ff9800] text-white'
                    : idx === 1 ? 'bg-gradient-to-br from-[#e0e0e0] to-[#9e9e9e] text-gray-700'
                    : idx === 2 ? 'bg-gradient-to-br from-[#d4a574] to-[#a67c52] text-white'
                    : theme === 'dark' ? 'bg-[rgba(255,255,255,0.1)]' : 'bg-gray-200'
                  } ${tc.text}`}>
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm ${tc.text}`}>{student.name}</h4>
                    <p className={`text-xs ${tc.textMuted}`}>Level {student.level}</p>
                  </div>
                  <span className={`text-sm ${tc.text}`}>{student.xp} XP</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <StudentBottomNav 
        currentScreen="dashboard" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}
