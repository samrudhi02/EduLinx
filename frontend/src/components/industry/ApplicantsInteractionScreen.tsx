import { useState } from 'react';
import { IndustryScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { 
  Search, Filter, Star, Award, 
  FileText, Mail, Phone, Download
} from 'lucide-react';
import { BottomNav } from './BottomNav';

interface ApplicantsInteractionScreenProps {
  navigateTo: (screen: IndustryScreen) => void;
  theme: Theme;
}

export function ApplicantsInteractionScreen({ navigateTo, theme }: ApplicantsInteractionScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'shortlisted' | 'referred'>('all');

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

  const applicants = [
    {
      id: 1,
      name: 'Priya Sharma',
      batch: '2024',
      skills: ['Python', 'ML', 'TensorFlow', 'PyTorch'],
      experience: 'Intern at DataCorp',
      position: 'AI Engineer',
      match: 94,
      shortlisted: true,
      referred: false,
      email: 'priya@student.edu',
      phone: '+91 98765 43210'
    },
    {
      id: 2,
      name: 'Rahul Kumar',
      batch: '2024',
      skills: ['React', 'Node.js', 'AWS', 'Docker'],
      experience: 'Full Stack Developer Intern',
      position: 'Full Stack Developer',
      match: 92,
      shortlisted: true,
      referred: true,
      referredBy: 'Dr. Rajesh (Alumni)',
      email: 'rahul@student.edu',
      phone: '+91 98765 43211'
    },
    {
      id: 3,
      name: 'Sarah Chen',
      batch: '2025',
      skills: ['Java', 'Spring Boot', 'Microservices'],
      experience: 'Open Source Contributor',
      position: 'Backend Developer',
      match: 89,
      shortlisted: false,
      referred: false,
      email: 'sarah@student.edu',
      phone: '+91 98765 43212'
    },
    {
      id: 4,
      name: 'Amit Patel',
      batch: '2024',
      skills: ['SQL', 'Python', 'Tableau', 'Power BI'],
      experience: 'Data Analytics Project',
      position: 'Data Analyst',
      match: 87,
      shortlisted: false,
      referred: true,
      referredBy: 'Prof. Kumar (Alumni)',
      email: 'amit@student.edu',
      phone: '+91 98765 43213'
    }
  ];

  const filteredApplicants = applicants.filter(a => {
    if (selectedFilter === 'shortlisted') return a.shortlisted;
    if (selectedFilter === 'referred') return a.referred;
    return true;
  });

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className={`text-2xl mb-1 ${tc.text}`}>Candidates</h1>
            <p className={`text-sm ${tc.textMuted}`}>{filteredApplicants.length} applicants</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${tc.textMuted}`} />
          <Input 
            placeholder="Search by name, skills..."
            className={`${tc.input} h-12 rounded-xl pl-11 pr-11`}
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2">
            <Filter className="w-5 h-5" style={{ color: tc.accent }} />
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-4 py-2 rounded-xl text-sm transition-all ${
              selectedFilter === 'all' ? 'text-white shadow-md' : `${tc.textMuted}`
            } ${selectedFilter === 'all' ? '' : `${tc.card} border`}`}
            style={selectedFilter === 'all' ? { background: tc.gradient } : {}}
          >
            All ({applicants.length})
          </button>
          <button
            onClick={() => setSelectedFilter('shortlisted')}
            className={`px-4 py-2 rounded-xl text-sm transition-all ${
              selectedFilter === 'shortlisted' ? 'text-white shadow-md' : `${tc.textMuted}`
            } ${selectedFilter === 'shortlisted' ? '' : `${tc.card} border`}`}
            style={selectedFilter === 'shortlisted' ? { background: tc.gradient } : {}}
          >
            Shortlisted ({applicants.filter(a => a.shortlisted).length})
          </button>
          <button
            onClick={() => setSelectedFilter('referred')}
            className={`px-4 py-2 rounded-xl text-sm transition-all ${
              selectedFilter === 'referred' ? 'text-white shadow-md' : `${tc.textMuted}`
            } ${selectedFilter === 'referred' ? '' : `${tc.card} border`}`}
            style={selectedFilter === 'referred' ? { background: tc.gradient } : {}}
          >
            Referred ({applicants.filter(a => a.referred).length})
          </button>
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* Applicants List */}
        <div className="space-y-4">
          {filteredApplicants.map((applicant) => (
            <Card 
              key={applicant.id}
              className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}
            >
              <CardContent className="p-5">
                {/* Header */}
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0 shadow-md" style={{
                    background: tc.gradient
                  }}>
                    {applicant.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={`text-sm ${tc.text} truncate`}>{applicant.name}</h4>
                      {applicant.shortlisted && (
                        <Star className="w-4 h-4 text-[#ffc107] fill-[#ffc107]" />
                      )}
                    </div>
                    <p className={`text-xs ${tc.textMuted} mb-1`}>Batch {applicant.batch} • {applicant.position}</p>
                    {applicant.referred && (
                      <div className="flex items-center gap-1">
                        <Award className="w-3 h-3 text-[#ff9800]" />
                        <span className="text-xs text-[#ff9800]">Referred by {applicant.referredBy}</span>
                      </div>
                    )}
                  </div>
                  <Badge className="text-xs px-2 py-1 text-white border-0 shadow-sm" style={{
                    background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
                  }}>
                    {applicant.match}% match
                  </Badge>
                </div>

                {/* Skills */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {applicant.skills.map((skill, idx) => (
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

                {/* Experience */}
                <div className={`mb-4 p-3 rounded-xl border ${
                  theme === 'dark'
                    ? 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)]'
                    : theme === 'light'
                    ? 'bg-gray-50 border-gray-200'
                    : 'glass border-[rgba(166,124,82,0.2)]'
                }`}>
                  <p className={`text-xs ${tc.textMuted} mb-1`}>Experience</p>
                  <p className={`text-sm ${tc.text}`}>{applicant.experience}</p>
                </div>

                {/* Contact & Actions */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-xs">
                    <div className="flex items-center gap-1 flex-1">
                      <Mail className="w-3 h-3" style={{ color: tc.accent }} />
                      <span className={tc.textMuted}>{applicant.email}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone className="w-3 h-3" style={{ color: tc.accent }} />
                      <span className={tc.textMuted}>{applicant.phone}</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1 rounded-lg border"
                      style={{ borderColor: tc.accent, color: tc.accent }}
                    >
                      <FileText className="w-4 h-4 mr-1" />
                      View Profile
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="rounded-lg border"
                      style={{ borderColor: tc.accent, color: tc.accent }}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    {!applicant.shortlisted ? (
                      <Button 
                        size="sm" 
                        className="flex-1 text-white rounded-lg shadow-sm"
                        style={{ background: tc.gradient }}
                      >
                        <Star className="w-4 h-4 mr-1" />
                        Shortlist
                      </Button>
                    ) : (
                      <Button 
                        size="sm" 
                        className="flex-1 text-white rounded-lg shadow-sm"
                        style={{ background: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)' }}
                      >
                        Schedule Interview
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav 
        currentScreen="applicants" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}
