import { AlumniScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { 
  Award, Plus, Briefcase, CheckCircle2,
  Clock, Users, Building2
} from 'lucide-react';
import { AlumniBottomNav } from './AlumniBottomNav';
import { getThemeClasses } from '../utils/themeUtils';

interface AlumniReferralsScreenProps {
  navigateTo: (screen: AlumniScreen) => void;
  theme: Theme;
}

export function AlumniReferralsScreen({ navigateTo, theme }: AlumniReferralsScreenProps) {
  const tc = getThemeClasses(theme);

  const referrals = [
    {
      studentName: 'Priya Kumar',
      position: 'ML Engineer Intern',
      company: 'Google',
      status: 'accepted',
      date: '2 weeks ago',
      outcome: 'Got the offer!'
    },
    {
      studentName: 'Amit Patel',
      position: 'Software Engineer',
      company: 'Amazon',
      status: 'interviewing',
      date: '1 week ago',
      outcome: 'Final round next week'
    },
    {
      studentName: 'Lisa Wang',
      position: 'Data Analyst',
      company: 'Microsoft',
      status: 'pending',
      date: '3 days ago',
      outcome: 'Resume under review'
    }
  ];

  const stats = {
    totalReferrals: 12,
    successful: 5,
    pending: 4,
    interviewing: 3
  };

  return (
    <div className="min-h-screen pb-24 relative">
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className={`text-2xl ${tc.text}`}>Referrals</h1>
          <Button 
            size="sm"
            className="h-9 rounded-lg text-white shadow-md"
            style={{ background: tc.gradient.purple }}
            onClick={() => navigateTo('referral-submission')}
          >
            <Plus className="w-4 h-4 mr-1" />
            New Referral
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className={`${tc.card} border rounded-2xl p-4 shadow-lg`}>
            <Award className="w-5 h-5 mb-2" style={{ color: tc.accentPurple }} />
            <p className="text-2xl mb-1" style={{ color: tc.accentPurple }}>{stats.totalReferrals}</p>
            <p className={`text-xs ${tc.textMuted}`}>Total Referrals</p>
          </div>
          <div className={`${tc.card} border rounded-2xl p-4 shadow-lg`}>
            <CheckCircle2 className="w-5 h-5 mb-2 text-[#4caf50]" />
            <p className="text-2xl mb-1 text-[#4caf50]">{stats.successful}</p>
            <p className={`text-xs ${tc.textMuted}`}>Successful</p>
          </div>
          <div className={`${tc.card} border rounded-2xl p-4 shadow-lg`}>
            <Clock className="w-5 h-5 mb-2 text-[#ff9800]" />
            <p className="text-2xl mb-1 text-[#ff9800]">{stats.pending}</p>
            <p className={`text-xs ${tc.textMuted}`}>Pending</p>
          </div>
          <div className={`${tc.card} border rounded-2xl p-4 shadow-lg`}>
            <Users className="w-5 h-5 mb-2" style={{ color: tc.accent }} />
            <p className="text-2xl mb-1" style={{ color: tc.accent }}>{stats.interviewing}</p>
            <p className={`text-xs ${tc.textMuted}`}>Interviewing</p>
          </div>
        </div>

        {/* Referrals List */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="w-5 h-5" style={{ color: tc.accentPurple }} />
              <h3 className={`text-sm ${tc.text}`}>Recent Referrals</h3>
            </div>

            <div className="space-y-3">
              {referrals.map((referral, idx) => (
                <Card 
                  key={idx}
                  className={`${tc.card} border shadow-sm rounded-xl overflow-hidden`}
                  style={{
                    borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'
                  }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center text-white text-sm shrink-0 shadow-md" style={{
                        background: tc.gradient.purple
                      }}>
                        {referral.studentName.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={`text-sm ${tc.text}`}>{referral.studentName}</h4>
                          <Badge className={`text-xs px-2 py-0.5 border ${
                            referral.status === 'accepted' 
                              ? tc.badge.green
                              : referral.status === 'interviewing'
                              ? tc.badge.blue
                              : tc.badge.orange
                          }`}>
                            {referral.status}
                          </Badge>
                        </div>
                        <p className={`text-xs ${tc.text} mb-1`}>{referral.position}</p>
                        <div className="flex items-center gap-2 text-xs">
                          <Building2 className={`w-3 h-3 ${tc.textMuted}`} />
                          <span className={tc.textMuted}>{referral.company}</span>
                        </div>
                      </div>
                    </div>

                    <div className={`p-2 rounded-lg border ${tc.background.light} mb-2`}>
                      <p className={`text-xs ${tc.textMuted} mb-0.5`}>Status Update</p>
                      <p className={`text-xs ${tc.text}`}>{referral.outcome}</p>
                    </div>

                    <p className={`text-xs ${tc.textMuted}`}>Referred {referral.date}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Impact Message */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`} style={{
          background: theme === 'dark' 
            ? 'linear-gradient(135deg, rgba(156, 39, 176, 0.15), rgba(123, 31, 162, 0.1))'
            : 'linear-gradient(135deg, rgba(156, 39, 176, 0.08), rgba(123, 31, 162, 0.05))'
        }}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-5 h-5" style={{ color: tc.accentPurple }} />
              <h3 className={`text-sm ${tc.text}`}>Your Referral Impact</h3>
            </div>
            <p className={`text-xs ${tc.textMuted} mb-3`}>
              You've helped {stats.successful} students land their dream jobs through referrals. Keep up the great work!
            </p>
            <Button 
              className="w-full h-10 rounded-lg text-white shadow-md"
              style={{ background: tc.gradient.purple }}
              onClick={() => navigateTo('referral-submission')}
            >
              Submit New Referral
            </Button>
          </CardContent>
        </Card>
      </div>

      <AlumniBottomNav 
        currentScreen="referrals" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}
