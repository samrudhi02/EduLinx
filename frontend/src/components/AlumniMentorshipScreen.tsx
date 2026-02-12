import { useState } from 'react';
import { Screen } from '../App';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, Search, Filter, Sparkles, MapPin,
  Briefcase, Star, Calendar, MessageCircle, Video
} from 'lucide-react';

interface AlumniMentorshipScreenProps {
  navigateTo: (screen: Screen) => void;
}

export function AlumniMentorshipScreen({ navigateTo }: AlumniMentorshipScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  const mentors = [
    {
      name: 'Dr. Sarah Chen',
      avatar: 'SC',
      role: 'Senior ML Engineer',
      company: 'Google',
      location: 'San Francisco, CA',
      expertise: ['AI/ML', 'Deep Learning', 'NLP'],
      experience: '8 years',
      rating: 4.9,
      sessions: 47,
      aiMatch: 95,
      isAIRecommended: true
    },
    {
      name: 'Raj Kumar',
      avatar: 'RK',
      role: 'Tech Lead',
      company: 'Microsoft',
      location: 'Seattle, WA',
      expertise: ['Cloud', 'Azure', 'DevOps'],
      experience: '6 years',
      rating: 4.8,
      sessions: 35,
      aiMatch: 88,
      isAIRecommended: true
    },
    {
      name: 'Emily Rodriguez',
      avatar: 'ER',
      role: 'Product Manager',
      company: 'Meta',
      location: 'Menlo Park, CA',
      expertise: ['Product', 'Strategy', 'UX'],
      experience: '5 years',
      rating: 4.7,
      sessions: 29,
      aiMatch: 82,
      isAIRecommended: true
    },
    {
      name: 'David Park',
      avatar: 'DP',
      role: 'Frontend Developer',
      company: 'Netflix',
      location: 'Los Angeles, CA',
      expertise: ['React', 'TypeScript', 'UI/UX'],
      experience: '4 years',
      rating: 4.8,
      sessions: 22,
      aiMatch: 76,
      isAIRecommended: false
    }
  ];

  const upcomingSessions = [
    {
      mentor: 'Dr. Sarah Chen',
      date: 'Tomorrow, 3:00 PM',
      topic: 'ML Career Path Discussion',
      type: 'video'
    }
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
            <h1 className="text-white text-2xl mb-1">Alumni Mentors</h1>
            <p className="text-purple-100 text-sm">Connect with industry experts</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input 
            placeholder="Search by name, company, or skill..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-white border-0 h-12 rounded-xl pl-12 pr-12 shadow-lg"
          />
          <button className="absolute right-4 top-1/2 -translate-y-1/2">
            <Filter className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Filter Tags */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Badge className="bg-white/20 backdrop-blur-sm text-white border-0 px-4 py-2 whitespace-nowrap">
            All Mentors
          </Badge>
          <Badge variant="outline" className="border-white/40 text-white px-4 py-2 whitespace-nowrap">
            AI/ML
          </Badge>
          <Badge variant="outline" className="border-white/40 text-white px-4 py-2 whitespace-nowrap">
            Web Dev
          </Badge>
          <Badge variant="outline" className="border-white/40 text-white px-4 py-2 whitespace-nowrap">
            Product
          </Badge>
        </div>
      </div>

      <div className="px-6 mt-6">
        {/* Upcoming Sessions */}
        {upcomingSessions.length > 0 && (
          <div className="mb-6">
            <h3 className="mb-3">Upcoming Sessions</h3>
            {upcomingSessions.map((session, idx) => (
              <Card key={idx} className="border-0 shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shrink-0">
                      {session.type === 'video' ? (
                        <Video className="w-6 h-6 text-white" />
                      ) : (
                        <MessageCircle className="w-6 h-6 text-white" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm mb-1 truncate">{session.topic}</h4>
                      <p className="text-xs text-gray-600 truncate">with {session.mentor}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Calendar className="w-3 h-3 text-gray-400" />
                        <p className="text-xs text-gray-500">{session.date}</p>
                      </div>
                    </div>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      Join
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* AI Recommended */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h3>AI Recommended for You</h3>
          </div>
        </div>

        {/* Mentor Cards */}
        <div className="space-y-4">
          {mentors.map((mentor, idx) => (
            <Card 
              key={idx} 
              className={`border-0 shadow-lg ${
                mentor.isAIRecommended ? 'ring-2 ring-purple-200' : ''
              }`}
            >
              <CardContent className="p-5">
                {/* AI Match Badge */}
                {mentor.isAIRecommended && (
                  <div className="flex items-center justify-between mb-3">
                    <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0 px-3 py-1">
                      <Sparkles className="w-3 h-3 mr-1" />
                      {mentor.aiMatch}% Match
                    </Badge>
                  </div>
                )}

                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center text-white text-xl shrink-0">
                    {mentor.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="mb-1 truncate">{mentor.name}</h4>
                    <p className="text-sm text-gray-600 truncate">{mentor.role}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Briefcase className="w-3 h-3 text-gray-400" />
                      <p className="text-xs text-gray-500 truncate">{mentor.company}</p>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      <p className="text-xs text-gray-500 truncate">{mentor.location}</p>
                    </div>
                  </div>
                </div>

                {/* Expertise Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {mentor.expertise.map((skill, skillIdx) => (
                    <Badge 
                      key={skillIdx}
                      variant="outline"
                      className="border-purple-200 text-purple-700 text-xs px-2 py-1"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm">{mentor.rating}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {mentor.sessions} sessions
                  </div>
                  <div className="text-sm text-gray-600">
                    {mentor.experience} exp
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    className="flex-1 rounded-xl border-purple-200 text-purple-600 hover:bg-purple-50"
                  >
                    View Profile
                  </Button>
                  <Button className="flex-1 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Session
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Session Feedback Section (example) */}
        <Card className="border-0 shadow-lg mt-6 mb-6">
          <CardContent className="p-5">
            <h3 className="mb-3">Recent Feedback</h3>
            <div className="space-y-3">
              <div className="bg-purple-50 rounded-xl p-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <span className="text-xs text-gray-600">with Dr. Sarah Chen</span>
                </div>
                <p className="text-sm text-gray-700">
                  "Excellent guidance on ML career path. Very insightful!"
                </p>
                <p className="text-xs text-gray-500 mt-1">5 days ago</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
