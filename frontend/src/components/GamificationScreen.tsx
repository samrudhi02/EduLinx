import { Screen } from '../App';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, Trophy, Zap, Flame, Award, Target,
  TrendingUp, Star, Medal, Crown, ChevronRight
} from 'lucide-react';

interface GamificationScreenProps {
  navigateTo: (screen: Screen) => void;
}

export function GamificationScreen({ navigateTo }: GamificationScreenProps) {
  const currentLevel = 7;
  const currentXP = 2450;
  const nextLevelXP = 3000;
  const xpProgress = (currentXP / nextLevelXP) * 100;
  const streak = 12;

  const achievements = [
    { title: 'First Steps', icon: '🎯', unlocked: true, date: 'Dec 15, 2025' },
    { title: 'Code Master', icon: '💻', unlocked: true, date: 'Dec 20, 2025' },
    { title: 'Week Warrior', icon: '🔥', unlocked: true, date: 'Dec 28, 2025' },
    { title: 'Mentor Connect', icon: '🤝', unlocked: true, date: 'Jan 5, 2026' },
    { title: 'Task Crusher', icon: '⚡', unlocked: true, date: 'Jan 8, 2026' },
    { title: 'Learning Streak', icon: '📚', unlocked: true, date: 'Jan 10, 2026' },
    { title: 'Interview Ready', icon: '🎓', unlocked: false, date: null },
    { title: 'Top Performer', icon: '👑', unlocked: false, date: null },
    { title: 'Community Helper', icon: '🌟', unlocked: false, date: null },
    { title: 'AI Explorer', icon: '🤖', unlocked: false, date: null },
    { title: 'Career Champion', icon: '🏆', unlocked: false, date: null },
    { title: 'Elite Coder', icon: '💎', unlocked: false, date: null }
  ];

  const badges = [
    { name: '30-Day Streak', color: 'from-orange-400 to-red-500', earned: true },
    { name: 'Top 10%', color: 'from-purple-400 to-pink-500', earned: true },
    { name: 'Mentor Star', color: 'from-blue-400 to-cyan-500', earned: true },
    { name: 'Quick Learner', color: 'from-green-400 to-emerald-500', earned: false }
  ];

  const leaderboard = [
    { rank: 1, name: 'Emma Wilson', xp: 5240, avatar: 'EW', isCurrentUser: false },
    { rank: 2, name: 'Michael Chen', xp: 4890, avatar: 'MC', isCurrentUser: false },
    { rank: 3, name: 'Sarah Johnson', xp: 3920, avatar: 'SJ', isCurrentUser: false },
    { rank: 4, name: 'You', xp: 2450, avatar: 'A', isCurrentUser: true },
    { rank: 5, name: 'David Park', xp: 2310, avatar: 'DP', isCurrentUser: false }
  ];

  const recentActivity = [
    { action: 'Completed task', title: 'React Hooks Deep Dive', xp: 150, time: '2 hours ago' },
    { action: 'Connected with mentor', title: 'Dr. Sarah Chen', xp: 50, time: '1 day ago' },
    { action: 'Earned badge', title: '7-Day Streak', xp: 100, time: '2 days ago' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-blue-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 pt-8 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => navigateTo('dashboard')}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <h1 className="text-white text-2xl mb-1">Your Progress</h1>
            <p className="text-purple-100 text-sm">Track your journey</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-yellow-300" />
              <span className="text-xs text-purple-100">Total XP</span>
            </div>
            <p className="text-white text-xl">{currentXP.toLocaleString()}</p>
          </div>
          
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <Trophy className="w-4 h-4 text-yellow-300" />
              <span className="text-xs text-purple-100">Level</span>
            </div>
            <p className="text-white text-xl">{currentLevel}</p>
          </div>
          
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <Flame className="w-4 h-4 text-orange-300" />
              <span className="text-xs text-purple-100">Streak</span>
            </div>
            <p className="text-white text-xl">{streak}</p>
          </div>
        </div>
      </div>

      <div className="px-6 mt-6">
        {/* Level Progress */}
        <Card className="border-0 shadow-lg mb-6">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center">
                  <span className="text-white text-xl">{currentLevel}</span>
                </div>
                <div>
                  <h3 className="text-sm">Level {currentLevel}</h3>
                  <p className="text-xs text-gray-500">
                    {nextLevelXP - currentXP} XP to Level {currentLevel + 1}
                  </p>
                </div>
              </div>
              <Target className="w-5 h-5 text-purple-600" />
            </div>
            
            <Progress value={xpProgress} className="h-3 mb-2" />
            <div className="flex justify-between text-xs text-gray-600">
              <span>{currentXP} XP</span>
              <span>{nextLevelXP} XP</span>
            </div>
          </CardContent>
        </Card>

        {/* Streak Calendar */}
        <Card className="border-0 shadow-lg mb-6">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-500" />
                <h3 className="text-sm">Daily Streak</h3>
              </div>
              <Badge className="bg-orange-100 text-orange-700 border-0">
                {streak} days 🔥
              </Badge>
            </div>
            
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 14 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`aspect-square rounded-lg ${
                    idx < 12
                      ? 'bg-gradient-to-br from-orange-400 to-red-500'
                      : 'bg-gray-200'
                  } flex items-center justify-center`}
                >
                  {idx < 12 && (
                    <Flame className="w-4 h-4 text-white" />
                  )}
                </div>
              ))}
            </div>
            
            <p className="text-xs text-gray-600 mt-3 text-center">
              Keep it up! You're on a {streak}-day streak 🎉
            </p>
          </CardContent>
        </Card>

        {/* Achievements */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3>Achievements</h3>
            <span className="text-sm text-gray-600">
              {achievements.filter(a => a.unlocked).length}/{achievements.length}
            </span>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            {achievements.map((achievement, idx) => (
              <Card
                key={idx}
                className={`border-0 shadow-md ${
                  achievement.unlocked ? '' : 'opacity-50'
                }`}
              >
                <CardContent className="p-4">
                  <div 
                    className={`aspect-square rounded-xl flex items-center justify-center text-4xl mb-2 ${
                      achievement.unlocked
                        ? 'bg-gradient-to-br from-yellow-400 to-orange-500'
                        : 'bg-gray-200'
                    }`}
                  >
                    {achievement.icon}
                  </div>
                  <p className="text-xs text-center text-gray-700 truncate">
                    {achievement.title}
                  </p>
                  {achievement.unlocked && achievement.date && (
                    <p className="text-xs text-center text-gray-400 mt-1">
                      {achievement.date}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Badges */}
        <Card className="border-0 shadow-lg mb-6">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-purple-600" />
              <h3 className="text-sm">Special Badges</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {badges.map((badge, idx) => (
                <div
                  key={idx}
                  className={`relative p-4 rounded-xl ${
                    badge.earned
                      ? `bg-gradient-to-br ${badge.color}`
                      : 'bg-gray-200'
                  } flex flex-col items-center justify-center`}
                >
                  <Medal className={`w-8 h-8 mb-2 ${
                    badge.earned ? 'text-white' : 'text-gray-400'
                  }`} />
                  <p className={`text-xs text-center ${
                    badge.earned ? 'text-white' : 'text-gray-500'
                  }`}>
                    {badge.name}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Leaderboard */}
        <Card className="border-0 shadow-lg mb-6">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                <h3 className="text-sm">Leaderboard</h3>
              </div>
              <Button variant="ghost" className="text-xs text-purple-600 h-auto p-0">
                View All
              </Button>
            </div>
            
            <div className="space-y-3">
              {leaderboard.map((user, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-3 p-3 rounded-xl ${
                    user.isCurrentUser
                      ? 'bg-purple-50 border-2 border-purple-200'
                      : 'bg-gray-50'
                  }`}
                >
                  <div className={`w-8 h-8 flex items-center justify-center rounded-lg shrink-0 ${
                    user.rank === 1
                      ? 'bg-gradient-to-br from-yellow-400 to-orange-500'
                      : user.rank === 2
                      ? 'bg-gradient-to-br from-gray-300 to-gray-400'
                      : user.rank === 3
                      ? 'bg-gradient-to-br from-orange-300 to-orange-400'
                      : 'bg-gray-300'
                  }`}>
                    {user.rank <= 3 ? (
                      <Crown className="w-5 h-5 text-white" />
                    ) : (
                      <span className="text-sm text-white">#{user.rank}</span>
                    )}
                  </div>
                  
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0 ${
                    user.isCurrentUser
                      ? 'bg-gradient-to-br from-purple-500 to-blue-500'
                      : 'bg-gradient-to-br from-gray-600 to-gray-700'
                  }`}>
                    {user.avatar}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.xp.toLocaleString()} XP</p>
                  </div>
                  
                  {user.isCurrentUser && (
                    <Badge className="bg-purple-600 text-white border-0 text-xs">
                      You
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-5">
            <h3 className="text-sm mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, idx) => (
                <div key={idx} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center shrink-0">
                    <Star className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700 truncate">{activity.action}</p>
                    <p className="text-sm text-gray-900 truncate">{activity.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-0 text-xs shrink-0">
                    +{activity.xp} XP
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
