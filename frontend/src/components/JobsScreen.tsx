import { useState } from 'react';
import { Screen } from '../App';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, Search, Filter, Sparkles, MapPin,
  Briefcase, Clock, DollarSign, Building2, CheckCircle2,
  TrendingUp, Bookmark, ExternalLink
} from 'lucide-react';

interface JobsScreenProps {
  navigateTo: (screen: Screen) => void;
}

export function JobsScreen({ navigateTo }: JobsScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'jobs' | 'internships' | 'applied'>('jobs');

  const jobs = [
    {
      title: 'Junior Software Engineer',
      company: 'Google',
      logo: '🔵',
      location: 'Mountain View, CA',
      type: 'Full-time',
      salary: '$95k - $130k',
      posted: '2 days ago',
      matchScore: 92,
      tags: ['React', 'Node.js', 'Cloud'],
      applied: false,
      saved: true
    },
    {
      title: 'Frontend Developer',
      company: 'Microsoft',
      logo: '🟦',
      location: 'Seattle, WA',
      type: 'Full-time',
      salary: '$90k - $125k',
      posted: '4 days ago',
      matchScore: 88,
      tags: ['React', 'TypeScript', 'Azure'],
      applied: true,
      status: 'Under Review',
      saved: false
    },
    {
      title: 'ML Engineer Intern',
      company: 'Meta',
      logo: '🔷',
      location: 'Menlo Park, CA',
      type: 'Internship',
      salary: '$8k/month',
      posted: '1 week ago',
      matchScore: 85,
      tags: ['Python', 'ML', 'PyTorch'],
      applied: false,
      saved: false
    },
    {
      title: 'Backend Developer',
      company: 'Amazon',
      logo: '🟠',
      location: 'Remote',
      type: 'Full-time',
      salary: '$100k - $140k',
      posted: '3 days ago',
      matchScore: 78,
      tags: ['Java', 'AWS', 'Microservices'],
      applied: false,
      saved: true
    }
  ];

  const internships = [
    {
      title: 'Software Engineering Intern',
      company: 'Apple',
      logo: '🍎',
      location: 'Cupertino, CA',
      type: 'Internship',
      salary: '$9k/month',
      posted: '5 days ago',
      matchScore: 90,
      tags: ['Swift', 'iOS', 'UI/UX'],
      applied: false,
      saved: false
    },
    {
      title: 'Data Science Intern',
      company: 'Netflix',
      logo: '🔴',
      location: 'Los Angeles, CA',
      type: 'Internship',
      salary: '$8.5k/month',
      posted: '1 week ago',
      matchScore: 82,
      tags: ['Python', 'SQL', 'Analytics'],
      applied: false,
      saved: true
    }
  ];

  const appliedJobs = jobs.filter(job => job.applied);

  const displayJobs = activeTab === 'jobs' 
    ? jobs.filter(j => j.type === 'Full-time')
    : activeTab === 'internships'
    ? internships
    : appliedJobs;

  const applicationStats = {
    applied: 8,
    inReview: 5,
    interviews: 2,
    offers: 1
  };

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
            <h1 className="text-white text-2xl mb-1">Opportunities</h1>
            <p className="text-purple-100 text-sm">Find your dream job</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input 
            placeholder="Search jobs, companies, or skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-white border-0 h-12 rounded-xl pl-12 pr-12 shadow-lg"
          />
          <button className="absolute right-4 top-1/2 -translate-y-1/2">
            <Filter className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`flex-1 py-2 px-4 rounded-xl text-sm transition-all ${
              activeTab === 'jobs'
                ? 'bg-white text-purple-600'
                : 'bg-white/20 text-white'
            }`}
          >
            Jobs
          </button>
          <button
            onClick={() => setActiveTab('internships')}
            className={`flex-1 py-2 px-4 rounded-xl text-sm transition-all ${
              activeTab === 'internships'
                ? 'bg-white text-purple-600'
                : 'bg-white/20 text-white'
            }`}
          >
            Internships
          </button>
          <button
            onClick={() => setActiveTab('applied')}
            className={`flex-1 py-2 px-4 rounded-xl text-sm transition-all ${
              activeTab === 'applied'
                ? 'bg-white text-purple-600'
                : 'bg-white/20 text-white'
            }`}
          >
            Applied ({appliedJobs.length})
          </button>
        </div>
      </div>

      <div className="px-6 mt-6">
        {/* Application Stats */}
        {activeTab === 'applied' && (
          <Card className="border-0 shadow-lg mb-6">
            <CardContent className="p-5">
              <h3 className="text-sm mb-4">Application Progress</h3>
              <div className="grid grid-cols-4 gap-3">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Briefcase className="w-6 h-6 text-blue-600" />
                  </div>
                  <p className="text-lg text-blue-600">{applicationStats.applied}</p>
                  <p className="text-xs text-gray-600">Applied</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Clock className="w-6 h-6 text-purple-600" />
                  </div>
                  <p className="text-lg text-purple-600">{applicationStats.inReview}</p>
                  <p className="text-xs text-gray-600">In Review</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <TrendingUp className="w-6 h-6 text-orange-600" />
                  </div>
                  <p className="text-lg text-orange-600">{applicationStats.interviews}</p>
                  <p className="text-xs text-gray-600">Interviews</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-lg text-green-600">{applicationStats.offers}</p>
                  <p className="text-xs text-gray-600">Offers</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* AI Recommended Header */}
        {activeTab !== 'applied' && (
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h3>Recommended for You</h3>
          </div>
        )}

        {/* Job Listings */}
        <div className="space-y-4">
          {displayJobs.map((job, idx) => (
            <Card 
              key={idx}
              className={`border-0 shadow-lg ${
                job.matchScore && job.matchScore >= 85 ? 'ring-2 ring-purple-200' : ''
              }`}
            >
              <CardContent className="p-5">
                {/* AI Match Badge */}
                {job.matchScore && job.matchScore >= 85 && (
                  <div className="flex items-center justify-between mb-3">
                    <Badge className="bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0 px-3 py-1">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Strong Match ({job.matchScore}%)
                    </Badge>
                    {job.saved && (
                      <Bookmark className="w-5 h-5 text-purple-600 fill-purple-600" />
                    )}
                  </div>
                )}

                {/* Company & Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center text-3xl shrink-0">
                    {job.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="mb-1 truncate">{job.title}</h4>
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="w-4 h-4 text-gray-400" />
                      <p className="text-sm text-gray-600 truncate">{job.company}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <p className="text-sm text-gray-500 truncate">{job.location}</p>
                    </div>
                  </div>
                </div>

                {/* Job Details */}
                <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-1">
                    <Badge variant="outline" className="border-blue-200 text-blue-700 text-xs px-2 py-1">
                      {job.type}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-xs">{job.salary}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs">{job.posted}</span>
                  </div>
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {job.tags.map((tag, tagIdx) => (
                    <Badge 
                      key={tagIdx}
                      variant="outline"
                      className="border-purple-200 text-purple-700 text-xs px-2 py-1"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Application Status or Actions */}
                {job.applied && job.status ? (
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <div className="flex-1">
                      <p className="text-sm text-blue-900">Application Status</p>
                      <p className="text-xs text-blue-700">{job.status}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-blue-600">
                      View
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      className="flex-1 rounded-xl border-purple-200 text-purple-600 hover:bg-purple-50"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Details
                    </Button>
                    <Button className="flex-1 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                      Apply Now
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-6 text-center">
          <Button variant="outline" className="rounded-xl border-purple-200 text-purple-600">
            Load More Opportunities
          </Button>
        </div>
      </div>
    </div>
  );
}
