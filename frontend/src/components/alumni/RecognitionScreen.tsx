import { AlumniScreen } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  ArrowLeft, Award, Trophy, Star, Medal,
  TrendingUp, Users, Calendar, Target, Crown
} from 'lucide-react';

interface RecognitionScreenProps {
  navigateTo: (screen: AlumniScreen) => void;
}

export function RecognitionScreen({ navigateTo }: RecognitionScreenProps) {
  const impactScore = 87;

  const badges = [
    { title: 'First Mentee', icon: '🎯', earned: true, date: 'Nov 15, 2025', description: 'Started your first mentorship' },
    { title: 'Week Warrior', icon: '🔥', earned: true, date: 'Nov 22, 2025', description: '7-day mentoring streak' },
    { title: 'Top Mentor', icon: '👑', earned: true, date: 'Dec 1, 2025', description: 'Rated 4.8+ by students' },
    { title: '10 Sessions', icon: '⚡', earned: true, date: 'Dec 10, 2025', description: 'Completed 10 mentoring sessions' },
    { title: 'Career Guide', icon: '🎓', earned: true, date: 'Dec 15, 2025', description: 'Helped student land internship' },
    { title: 'Fast Responder', icon: '💬', earned: true, date: 'Dec 18, 2025', description: 'Avg response time < 4 hours' },
    { title: 'Month Milestone', icon: '📅', earned: false, date: null, description: '30-day active mentoring' },
    { title: 'Impact Master', icon: '🌟', earned: false, date: null, description: 'Impact score > 90' },
    { title: 'Community Hero', icon: '🤝', earned: false, date: null, description: 'Mentored 50+ students' },
    { title: 'Expert Badge', icon: '💎', earned: false, date: null, description: 'Mentor effectiveness > 95%' },
    { title: 'Super Mentor', icon: '🦸', earned: false, date: null, description: '100 completed sessions' },
    { title: 'Legend', icon: '👑', earned: false, date: null, description: 'Top 1% of all mentors' }
  ];

  const contributionTimeline = [
    { date: 'Dec 2025', events: 8, students: 3, achievement: 'Top Mentor badge earned' },
    { date: 'Nov 2025', events: 12, students: 4, achievement: 'First 10 sessions completed' },
    { date: 'Oct 2025', events: 6, students: 2, achievement: 'Joined EduLinX as mentor' }
  ];

  const impactMetrics = [
    { label: 'Students Mentored', value: 23, icon: Users },
    { label: 'Total Sessions', value: 78, icon: Calendar },
    { label: 'Avg Rating', value: '4.8', icon: Star },
    { label: 'Success Stories', value: 5, icon: Trophy }
  ];

  const recognitionHighlights = [
    { title: 'Top 15% Mentor', description: 'Based on student feedback and impact', level: 'gold' },
    { title: 'Fast Responder', description: 'Average response time: 4.2 hours', level: 'silver' },
    { title: 'Career Champion', description: 'Helped 5 students land jobs/internships', level: 'gold' }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Decorative Background */}
      <div className="absolute top-40 right-0 w-64 h-64 rounded-full" style={{
        background: 'radial-gradient(circle, rgba(255, 193, 7, 0.15), transparent)',
        filter: 'blur(80px)'
      }} />

      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => navigateTo('dashboard')}
            className="w-10 h-10 glass-card rounded-xl flex items-center justify-center shadow-lg"
          >
            <ArrowLeft className="w-5 h-5 text-[#a67c52]" />
          </button>
          <div>
            <h1 className="text-[#4a3f35] text-2xl mb-1">Recognition</h1>
            <p className="text-[#8b7d6b] text-sm">Your mentoring achievements</p>
          </div>
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* Impact Score */}
        <Card className="glass-card border-0 shadow-xl rounded-2xl overflow-hidden mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-6 mb-6">
              {/* Score Display */}
              <div className="relative w-24 h-24 shrink-0">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="rgba(166, 124, 82, 0.2)"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="url(#impactGradient)"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    strokeDashoffset={`${2 * Math.PI * 40 * (1 - impactScore / 100)}`}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="impactGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffc107" />
                      <stop offset="100%" stopColor="#ff9800" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl text-[#4a3f35]">{impactScore}</span>
                  <span className="text-xs text-[#8b7d6b]">Impact</span>
                </div>
              </div>

              <div className="flex-1">
                <h3 className="text-[#4a3f35] mb-2">Overall Impact Score</h3>
                <p className="text-sm text-[#8b7d6b] mb-3">
                  Based on sessions, ratings, and student success
                </p>
                <Button 
                  variant="ghost" 
                  className="text-xs text-[#a67c52] p-0 h-auto hover:bg-transparent"
                  onClick={() => navigateTo('ai-features')}
                >
                  View Details →
                </Button>
              </div>
            </div>

            {/* Impact Metrics */}
            <div className="grid grid-cols-4 gap-2 pt-4 border-t" style={{
              borderColor: 'rgba(166, 124, 82, 0.15)'
            }}>
              {impactMetrics.map((metric, idx) => (
                <div key={idx} className="text-center">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-1 shadow-sm" style={{
                    background: 'linear-gradient(135deg, rgba(255, 193, 7, 0.2), rgba(255, 152, 0, 0.2))'
                  }}>
                    <metric.icon className="w-4 h-4 text-[#ff9800]" />
                  </div>
                  <p className="text-lg text-[#ff9800] mb-0.5">{metric.value}</p>
                  <p className="text-xs text-[#8b7d6b]">{metric.label}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recognition Highlights */}
        <div className="mb-6">
          <h3 className="text-[#4a3f35] mb-4">Recognition Highlights</h3>
          <div className="space-y-3">
            {recognitionHighlights.map((highlight, idx) => (
              <Card 
                key={idx}
                className="glass-card border-0 shadow-lg rounded-2xl overflow-hidden"
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md" style={{
                      background: highlight.level === 'gold'
                        ? 'linear-gradient(135deg, rgba(255, 193, 7, 0.9), rgba(255, 152, 0, 0.9))'
                        : 'linear-gradient(135deg, rgba(189, 189, 189, 0.9), rgba(158, 158, 158, 0.9))'
                    }}>
                      {highlight.level === 'gold' ? (
                        <Crown className="w-6 h-6 text-white" />
                      ) : (
                        <Medal className="w-6 h-6 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm text-[#4a3f35] mb-1">{highlight.title}</h4>
                      <p className="text-xs text-[#8b7d6b]">{highlight.description}</p>
                    </div>
                    <Badge className="text-xs px-2 py-1 border-0 shadow-sm text-white" style={{
                      background: highlight.level === 'gold'
                        ? 'linear-gradient(135deg, #ffc107 0%, #ff9800 100%)'
                        : 'linear-gradient(135deg, #bdbdbd 0%, #9e9e9e 100%)'
                    }}>
                      {highlight.level}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Achievements/Badges */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#4a3f35]">Achievements</h3>
            <span className="text-sm text-[#8b7d6b]">
              {badges.filter(b => b.earned).length}/{badges.length} earned
            </span>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            {badges.map((badge, idx) => (
              <Card
                key={idx}
                className={`glass-card border-0 shadow-md rounded-2xl overflow-hidden ${
                  badge.earned ? '' : 'opacity-50'
                }`}
              >
                <CardContent className="p-4">
                  <div 
                    className={`aspect-square rounded-xl flex items-center justify-center text-4xl mb-2 shadow-sm ${
                      badge.earned ? '' : 'grayscale'
                    }`}
                    style={badge.earned ? {
                      background: 'linear-gradient(135deg, rgba(255, 193, 7, 0.9), rgba(255, 152, 0, 0.9))'
                    } : {
                      background: 'rgba(189, 189, 189, 0.3)'
                    }}
                  >
                    {badge.icon}
                  </div>
                  <p className="text-xs text-center text-[#4a3f35] truncate mb-1">
                    {badge.title}
                  </p>
                  {badge.earned && badge.date && (
                    <p className="text-xs text-center text-[#8b7d6b]">
                      {badge.date}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contribution Timeline */}
        <Card className="glass-card border-0 shadow-lg rounded-2xl overflow-hidden mb-6">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[#a67c52]" />
              <h3 className="text-sm text-[#4a3f35]">Contribution Timeline</h3>
            </div>

            <div className="space-y-4">
              {contributionTimeline.map((period, idx) => (
                <div key={idx} className="relative pl-6">
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-2 w-3 h-3 rounded-full shadow-sm" style={{
                    background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
                  }} />
                  {/* Timeline line */}
                  {idx < contributionTimeline.length - 1 && (
                    <div className="absolute left-1.5 top-5 w-0.5 h-full" style={{
                      background: 'rgba(166, 124, 82, 0.3)'
                    }} />
                  )}
                  
                  <div className="pb-4">
                    <p className="text-sm text-[#4a3f35] mb-1">{period.date}</p>
                    <div className="flex items-center gap-4 mb-2 text-xs text-[#8b7d6b]">
                      <span>{period.events} sessions</span>
                      <span>{period.students} students</span>
                    </div>
                    <div className="p-2 rounded-lg glass">
                      <p className="text-xs text-[#a67c52]">🏆 {period.achievement}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Share Impact */}
        <Card 
          className="glass-card border-0 shadow-xl rounded-2xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 193, 7, 0.15), rgba(255, 152, 0, 0.15))'
          }}
        >
          <CardContent className="p-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-md" style={{
                background: 'linear-gradient(135deg, rgba(255, 193, 7, 0.9), rgba(255, 152, 0, 0.9))'
              }}>
                <Award className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-[#4a3f35] mb-1">Share Your Impact</h3>
                <p className="text-sm text-[#8b7d6b] mb-4">
                  Inspire others by sharing your mentoring journey on social media
                </p>
                <Button 
                  className="text-white rounded-xl shadow-md"
                  style={{
                    background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
                  }}
                >
                  Share Your Story
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
