import { useState } from 'react';
import { IndustryScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { 
  Plus, Briefcase, MapPin, DollarSign, 
  Calendar, Eye, Users, Edit2, X
} from 'lucide-react';
import { BottomNav } from './BottomNav';

interface OpportunitiesManagementScreenProps {
  navigateTo: (screen: IndustryScreen) => void;
  theme: Theme;
}

export function OpportunitiesManagementScreen({ navigateTo, theme }: OpportunitiesManagementScreenProps) {
  const [showPostForm, setShowPostForm] = useState(false);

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

  const opportunities = [
    {
      id: 1,
      title: 'AI/ML Engineer',
      type: 'Full-time',
      location: 'Bangalore',
      salary: '12-18 LPA',
      postedDate: '2 days ago',
      applicants: 23,
      status: 'open',
      skills: ['Python', 'TensorFlow', 'ML']
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      type: 'Internship',
      location: 'Remote',
      salary: '50k/month',
      postedDate: '5 days ago',
      applicants: 45,
      status: 'open',
      skills: ['React', 'Node.js', 'MongoDB']
    },
    {
      id: 3,
      title: 'Data Analyst',
      type: 'Full-time',
      location: 'Mumbai',
      salary: '8-12 LPA',
      postedDate: '1 week ago',
      applicants: 12,
      status: 'closed',
      skills: ['SQL', 'Python', 'Tableau']
    }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className={`text-2xl mb-1 ${tc.text}`}>Opportunities</h1>
            <p className={`text-sm ${tc.textMuted}`}>{opportunities.filter(o => o.status === 'open').length} active postings</p>
          </div>
          <Button 
            className="text-white rounded-xl shadow-lg"
            style={{ background: tc.gradient }}
            onClick={() => setShowPostForm(!showPostForm)}
          >
            <Plus className="w-5 h-5 mr-2" />
            {showPostForm ? 'Cancel' : 'Post Job'}
          </Button>
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* Post New Job Form */}
        {showPostForm && (
          <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
            <CardContent className="p-5">
              <h3 className={`text-sm ${tc.text} mb-4`}>Post New Opportunity</h3>

              <div className="space-y-4">
                <div>
                  <label className={`text-sm mb-1.5 block ${tc.text}`}>Job Title</label>
                  <Input 
                    placeholder="e.g., Software Engineer"
                    className={`${tc.input} h-12 rounded-xl`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`text-sm mb-1.5 block ${tc.text}`}>Type</label>
                    <Input 
                      placeholder="Full-time / Internship"
                      className={`${tc.input} h-12 rounded-xl`}
                    />
                  </div>
                  <div>
                    <label className={`text-sm mb-1.5 block ${tc.text}`}>Location</label>
                    <Input 
                      placeholder="City or Remote"
                      className={`${tc.input} h-12 rounded-xl`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`text-sm mb-1.5 block ${tc.text}`}>Salary Range</label>
                  <Input 
                    placeholder="e.g., 10-15 LPA"
                    className={`${tc.input} h-12 rounded-xl`}
                  />
                </div>

                <div>
                  <label className={`text-sm mb-1.5 block ${tc.text}`}>Description</label>
                  <Textarea 
                    placeholder="Job description and responsibilities..."
                    className={`${tc.input} rounded-xl min-h-[100px] resize-none`}
                  />
                </div>

                <div>
                  <label className={`text-sm mb-1.5 block ${tc.text}`}>Required Skills (comma-separated)</label>
                  <Input 
                    placeholder="e.g., Python, React, AWS"
                    className={`${tc.input} h-12 rounded-xl`}
                  />
                </div>

                <Button 
                  className="w-full h-12 text-white rounded-xl shadow-lg"
                  style={{ background: tc.gradient }}
                  onClick={() => setShowPostForm(false)}
                >
                  Publish Opportunity
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Posted Opportunities */}
        <div className="space-y-4">
          {opportunities.map((job) => (
            <Card 
              key={job.id}
              className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}
            >
              <CardContent className="p-5">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className={`text-sm ${tc.text}`}>{job.title}</h4>
                      <Badge className={`text-xs px-2 py-0.5 border-0 text-white shadow-sm`} style={{
                        background: job.status === 'open'
                          ? 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
                          : 'linear-gradient(135deg, rgba(158, 158, 158, 0.9), rgba(117, 117, 117, 0.9))'
                      }}>
                        {job.status === 'open' ? 'Open' : 'Closed'}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 text-xs mb-3">
                      <Badge variant="outline" className={`px-2 py-0.5 border ${
                        theme === 'dark' 
                          ? 'bg-[rgba(100,150,255,0.1)] text-blue-300 border-[rgba(100,150,255,0.3)]'
                          : theme === 'light'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-[rgba(166,124,82,0.15)] text-[#a67c52] border-[rgba(166,124,82,0.3)]'
                      }`}>
                        {job.type}
                      </Badge>
                      <span className={tc.textMuted}>{job.postedDate}</span>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" style={{ color: tc.accent }}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" style={{ color: tc.accent }} />
                    <span className={tc.textMuted}>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" style={{ color: tc.accent }} />
                    <span className={tc.textMuted}>{job.salary}</span>
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, idx) => (
                      <Badge
                        key={idx}
                        variant="outline"
                        className={`text-xs px-2 py-0.5 border ${
                          theme === 'dark' 
                            ? 'bg-[rgba(76,175,80,0.1)] text-green-300 border-[rgba(76,175,80,0.3)]'
                            : theme === 'light'
                            ? 'bg-green-50 text-green-700 border-green-200'
                            : 'bg-[rgba(76,175,80,0.1)] text-[#4caf50] border-[rgba(76,175,80,0.3)]'
                        }`}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Stats & Actions */}
                <div className="flex items-center justify-between pt-4 border-t" style={{
                  borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : theme === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(166,124,82,0.15)'
                }}>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" style={{ color: tc.accent }} />
                      <span className={tc.textMuted}>{job.applicants} applicants</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" style={{ color: tc.accent }} />
                      <span className={tc.textMuted}>156 views</span>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    className="text-white rounded-lg shadow-sm"
                    style={{ background: tc.gradient }}
                    onClick={() => navigateTo('applicants')}
                  >
                    View Applicants
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav 
        currentScreen="opportunities" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}
