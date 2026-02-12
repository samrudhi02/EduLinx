import { useState } from 'react';
import { AlumniScreen } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
import { 
  ArrowLeft, Sparkles, Check, X, Calendar,
  Clock, MessageCircle, Star, Video, User
} from 'lucide-react';

interface MentorshipManagementScreenProps {
  navigateTo: (screen: AlumniScreen) => void;
}

export function MentorshipManagementScreen({ navigateTo }: MentorshipManagementScreenProps) {
  const [activeTab, setActiveTab] = useState<'pending' | 'scheduled' | 'past'>('pending');

  const pendingRequests = [
    {
      id: 1,
      name: 'Alex Kumar',
      avatar: 'AK',
      major: 'Computer Science',
      year: '3rd Year',
      match: 92,
      interests: ['Machine Learning', 'Career Guidance'],
      message: 'Hi! I\'m interested in ML career paths and would love your guidance.',
      timeAgo: '2 hours ago'
    },
    {
      id: 2,
      name: 'Sarah Chen',
      avatar: 'SC',
      major: 'Data Science',
      year: '4th Year',
      match: 88,
      interests: ['Job Search', 'Interview Prep'],
      message: 'Looking for advice on transitioning to industry after graduation.',
      timeAgo: '5 hours ago'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      avatar: 'MJ',
      major: 'Software Engineering',
      year: '2nd Year',
      match: 85,
      interests: ['System Design', 'Internship'],
      message: 'Would appreciate guidance on preparing for summer internships.',
      timeAgo: '1 day ago'
    }
  ];

  const scheduledSessions = [
    {
      student: 'Emma Wilson',
      avatar: 'EW',
      topic: 'Career Guidance',
      date: 'Today',
      time: '3:00 PM - 4:00 PM',
      type: 'video' as const,
      status: 'upcoming'
    },
    {
      student: 'John Davis',
      avatar: 'JD',
      topic: 'Resume Review',
      date: 'Tomorrow',
      time: '10:00 AM - 11:00 AM',
      type: 'chat' as const,
      status: 'upcoming'
    },
    {
      student: 'Lisa Park',
      avatar: 'LP',
      topic: 'Technical Interview Prep',
      date: 'Dec 20',
      time: '2:00 PM - 3:00 PM',
      type: 'video' as const,
      status: 'scheduled'
    }
  ];

  const pastSessions = [
    {
      student: 'David Kim',
      avatar: 'DK',
      topic: 'ML Career Path',
      date: 'Dec 10, 2025',
      rating: null,
      feedbackGiven: false
    },
    {
      student: 'Anna Martinez',
      avatar: 'AM',
      topic: 'System Design Basics',
      date: 'Dec 8, 2025',
      rating: 5,
      feedbackGiven: true
    }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Decorative Background */}
      <div className="absolute top-40 right-0 w-56 h-56 rounded-full" style={{
        background: 'radial-gradient(circle, rgba(212, 180, 150, 0.15), transparent)',
        filter: 'blur(70px)'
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
            <h1 className="text-[#4a3f35] text-2xl mb-1">Mentorship</h1>
            <p className="text-[#8b7d6b] text-sm">Manage your mentorship activities</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('pending')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-sm transition-all shadow-sm ${
              activeTab === 'pending'
                ? 'text-white'
                : 'text-[#8b7d6b] glass-card'
            }`}
            style={activeTab === 'pending' ? {
              background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
            } : {}}
          >
            Pending ({pendingRequests.length})
          </button>
          <button
            onClick={() => setActiveTab('scheduled')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-sm transition-all shadow-sm ${
              activeTab === 'scheduled'
                ? 'text-white'
                : 'text-[#8b7d6b] glass-card'
            }`}
            style={activeTab === 'scheduled' ? {
              background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
            } : {}}
          >
            Scheduled ({scheduledSessions.length})
          </button>
          <button
            onClick={() => setActiveTab('past')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-sm transition-all shadow-sm ${
              activeTab === 'past'
                ? 'text-white'
                : 'text-[#8b7d6b] glass-card'
            }`}
            style={activeTab === 'past' ? {
              background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
            } : {}}
          >
            Past
          </button>
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* Pending Requests */}
        {activeTab === 'pending' && (
          <div className="space-y-4">
            {pendingRequests.map((request) => (
              <Card 
                key={request.id}
                className="glass-card border-0 shadow-lg rounded-2xl overflow-hidden"
              >
                <CardContent className="p-5">
                  {/* AI Match Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="text-xs px-3 py-1 text-white border-0 shadow-sm" style={{
                      background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
                    }}>
                      <Sparkles className="w-3 h-3 mr-1" />
                      {request.match}% Match
                    </Badge>
                    <span className="text-xs text-[#8b7d6b]">{request.timeAgo}</span>
                  </div>

                  {/* Student Info */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-md" style={{
                      background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
                    }}>
                      {request.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[#4a3f35] mb-1">{request.name}</h4>
                      <p className="text-sm text-[#8b7d6b] mb-1">{request.major}</p>
                      <p className="text-xs text-[#8b7d6b]">{request.year}</p>
                    </div>
                  </div>

                  {/* Interests */}
                  <div className="mb-4">
                    <p className="text-xs text-[#8b7d6b] mb-2">Looking for help with:</p>
                    <div className="flex flex-wrap gap-2">
                      {request.interests.map((interest, idx) => (
                        <Badge
                          key={idx}
                          className="text-xs px-2 py-1 border-[rgba(166,124,82,0.3)] text-[#a67c52]"
                          variant="outline"
                          style={{ background: 'rgba(166, 124, 82, 0.08)' }}
                        >
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-4 p-3 rounded-xl glass">
                    <p className="text-sm text-[#4a3f35]">{request.message}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      className="flex-1 rounded-xl border-[rgba(166,124,82,0.3)] text-[#8b7d6b] hover:border-[#c44536] hover:text-[#c44536]"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Decline
                    </Button>
                    <Button 
                      className="flex-1 rounded-xl text-white shadow-md"
                      style={{
                        background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
                      }}
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Accept
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Scheduled Sessions */}
        {activeTab === 'scheduled' && (
          <div className="space-y-4">
            {scheduledSessions.map((session, idx) => (
              <Card 
                key={idx}
                className="glass-card border-0 shadow-lg rounded-2xl overflow-hidden"
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-md" style={{
                      background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
                    }}>
                      {session.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[#4a3f35] mb-1">{session.student}</h4>
                      <p className="text-sm text-[#8b7d6b] mb-2">{session.topic}</p>
                      <div className="flex items-center gap-3 text-xs text-[#8b7d6b]">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{session.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{session.time}</span>
                        </div>
                      </div>
                    </div>
                    <Badge className="text-xs px-2 py-1 border-0 shadow-sm" style={{
                      background: session.type === 'video' 
                        ? 'linear-gradient(135deg, rgba(33, 150, 243, 0.9), rgba(3, 169, 244, 0.9))'
                        : 'linear-gradient(135deg, rgba(156, 39, 176, 0.9), rgba(171, 71, 188, 0.9))',
                      color: 'white'
                    }}>
                      {session.type === 'video' ? (
                        <>
                          <Video className="w-3 h-3 mr-1" />
                          Video
                        </>
                      ) : (
                        <>
                          <MessageCircle className="w-3 h-3 mr-1" />
                          Chat
                        </>
                      )}
                    </Badge>
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      className="flex-1 rounded-xl border-[rgba(166,124,82,0.3)] text-[#8b7d6b]"
                    >
                      Reschedule
                    </Button>
                    <Button 
                      className="flex-1 rounded-xl text-white shadow-md"
                      style={{
                        background: session.status === 'upcoming'
                          ? 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
                          : 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
                      }}
                    >
                      {session.status === 'upcoming' ? 'Join Now' : 'View Details'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Past Sessions */}
        {activeTab === 'past' && (
          <div className="space-y-4">
            {pastSessions.map((session, idx) => (
              <Card 
                key={idx}
                className="glass-card border-0 shadow-lg rounded-2xl overflow-hidden"
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-md" style={{
                      background: 'linear-gradient(135deg, rgba(166, 124, 82, 0.6), rgba(201, 168, 118, 0.6))'
                    }}>
                      {session.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[#4a3f35] mb-1">{session.student}</h4>
                      <p className="text-sm text-[#8b7d6b] mb-2">{session.topic}</p>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3 text-[#8b7d6b]" />
                        <span className="text-xs text-[#8b7d6b]">{session.date}</span>
                      </div>
                    </div>
                    {session.rating && (
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-[#ffc107] fill-[#ffc107]" />
                        <span className="text-sm text-[#4a3f35]">{session.rating}</span>
                      </div>
                    )}
                  </div>

                  {!session.feedbackGiven && (
                    <div className="space-y-3">
                      <div className="p-3 rounded-xl glass-card">
                        <p className="text-xs text-[#8b7d6b] mb-2">Provide feedback for this session:</p>
                        <Textarea 
                          placeholder="How did the session go? Any notes about the student's progress..."
                          className="glass border-[rgba(166,124,82,0.2)] rounded-xl text-[#4a3f35] min-h-[80px] resize-none"
                        />
                      </div>
                      <Button 
                        className="w-full rounded-xl text-white shadow-md"
                        style={{
                          background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
                        }}
                      >
                        Submit Feedback
                      </Button>
                    </div>
                  )}

                  {session.feedbackGiven && (
                    <div className="p-3 rounded-xl" style={{
                      background: 'rgba(76, 175, 80, 0.1)'
                    }}>
                      <div className="flex items-center gap-2 text-sm text-[#4caf50]">
                        <Check className="w-4 h-4" />
                        <span>Feedback submitted</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
