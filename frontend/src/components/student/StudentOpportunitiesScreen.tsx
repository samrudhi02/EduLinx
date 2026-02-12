import { StudentScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { 
  Search, Filter, Briefcase, MapPin, Clock,
  DollarSign, Sparkles, Building2
} from 'lucide-react';
import { StudentBottomNav } from './StudentBottomNav';
import { getThemeClasses } from '../utils/themeUtils';

interface StudentOpportunitiesScreenProps {
  navigateTo: (screen: StudentScreen) => void;
  theme: Theme;
}

export function StudentOpportunitiesScreen({ navigateTo, theme }: StudentOpportunitiesScreenProps) {
  const tc = getThemeClasses(theme);

  const opportunities = [
    {
      title: 'Software Engineer Intern',
      company: 'Google',
      location: 'Mountain View, CA',
      type: 'Internship',
      salary: '$8,000/month',
      posted: '2 days ago',
      match: 95,
      aiRecommended: true,
      applied: false
    },
    {
      title: 'ML Engineering Intern',
      company: 'OpenAI',
      location: 'San Francisco, CA',
      type: 'Internship',
      salary: '$9,000/month',
      posted: '1 week ago',
      match: 92,
      aiRecommended: true,
      applied: false
    },
    {
      title: 'Junior Data Analyst',
      company: 'Amazon',
      location: 'Seattle, WA',
      type: 'Full-time',
      salary: '$95,000/year',
      posted: '3 days ago',
      match: 88,
      aiRecommended: true,
      applied: false
    },
    {
      title: 'Frontend Developer',
      company: 'Meta',
      location: 'Menlo Park, CA',
      type: 'Internship',
      salary: '$8,500/month',
      posted: '1 day ago',
      match: 82,
      aiRecommended: false,
      applied: true
    }
  ];

  const appliedJobs = opportunities.filter(j => j.applied).length;

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className={`text-2xl ${tc.text}`}>Opportunities</h1>
          <Badge className={`text-xs px-3 py-1 border ${tc.badge.blue}`}>
            {appliedJobs} Applied
          </Badge>
        </div>

        {/* Search & Filter */}
        <div className="flex gap-2 mb-6">
          <div className="flex-1 relative">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${tc.textMuted}`} />
            <Input
              placeholder="Search jobs, internships..."
              className={`${tc.input} h-11 rounded-xl pl-10`}
            />
          </div>
          <Button 
            size="sm"
            className={`h-11 w-11 rounded-xl ${tc.card} border`}
            variant="ghost"
          >
            <Filter className="w-5 h-5" style={{ color: tc.accent }} />
          </Button>
        </div>

        {/* AI Match Banner */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`} style={{
          background: theme === 'dark' 
            ? 'linear-gradient(135deg, rgba(33, 150, 243, 0.15), rgba(25, 118, 210, 0.1))'
            : 'linear-gradient(135deg, rgba(33, 150, 243, 0.08), rgba(25, 118, 210, 0.05))'
        }}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>AI-Matched Opportunities</h3>
            </div>
            <p className={`text-xs ${tc.textMuted}`}>
              These jobs match your skills, experience, and career goals with 85%+ accuracy
            </p>
          </CardContent>
        </Card>

        {/* Opportunities List */}
        <div className="space-y-4">
          {opportunities.map((job, idx) => (
            <Card 
              key={idx}
              className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden ${
                job.applied ? 'opacity-70' : 'cursor-pointer hover:shadow-xl'
              } transition-all`}
              onClick={() => !job.applied && navigateTo('opportunity-detail')}
            >
              <CardContent className="p-4">
                {/* Header */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-md" style={{
                    background: tc.gradient.blue
                  }}>
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className={`text-sm ${tc.text} flex-1`}>{job.title}</h4>
                      {job.aiRecommended && (
                        <Badge className="text-xs px-2 py-0.5 text-white border-0 shadow-sm ml-2" style={{
                          background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
                        }}>
                          <Sparkles className="w-3 h-3 mr-1" />
                          {job.match}%
                        </Badge>
                      )}
                    </div>
                    <p className={`text-xs ${tc.textMuted} mb-2`}>{job.company}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-wrap gap-3 mb-3 text-xs">
                  <div className="flex items-center gap-1">
                    <MapPin className={`w-3 h-3 ${tc.textMuted}`} />
                    <span className={tc.textMuted}>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className={`w-3 h-3 ${tc.textMuted}`} />
                    <span className={tc.textMuted}>{job.salary}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className={`w-3 h-3 ${tc.textMuted}`} />
                    <span className={tc.textMuted}>{job.posted}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex gap-2 mb-3">
                  <Badge variant="outline" className={`text-xs px-2 py-0.5 border ${
                    job.type === 'Internship' ? tc.badge.blue : tc.badge.purple
                  }`}>
                    {job.type}
                  </Badge>
                </div>

                {/* Action Button */}
                {job.applied ? (
                  <Button 
                    disabled
                    className="w-full h-10 rounded-lg"
                    variant="outline"
                  >
                    Applied ✓
                  </Button>
                ) : (
                  <Button 
                    className="w-full h-10 rounded-lg text-white shadow-sm"
                    style={{ background: tc.gradient.blue }}
                  >
                    Apply Now
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Application Tracker */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mt-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>Application Tracker</h3>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <p className="text-2xl mb-1" style={{ color: tc.accent }}>{appliedJobs}</p>
                <p className={`text-xs ${tc.textMuted}`}>Applied</p>
              </div>
              <div className="text-center">
                <p className="text-2xl mb-1 text-[#ff9800]">2</p>
                <p className={`text-xs ${tc.textMuted}`}>In Review</p>
              </div>
              <div className="text-center">
                <p className="text-2xl mb-1 text-[#4caf50]">1</p>
                <p className={`text-xs ${tc.textMuted}`}>Interview</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <StudentBottomNav 
        currentScreen="opportunities" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}
