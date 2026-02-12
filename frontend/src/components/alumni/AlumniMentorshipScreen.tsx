import { useMemo, useState } from 'react';
import { AlumniScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { 
  Users, Clock, Calendar, CheckCircle2,
  X, MessageSquare, Star, Search
} from 'lucide-react';
import { AlumniBottomNav } from './AlumniBottomNav';
import { getThemeClasses } from '../utils/themeUtils';

interface AlumniMentorshipScreenProps {
  navigateTo: (screen: AlumniScreen) => void;
  theme: Theme;
  pendingRequests: MentorRequestSummary[];
  onAcceptRequest: (requestId: string) => Promise<{ ok: boolean; message?: string }>;
  onDeclineRequest: (requestId: string) => Promise<{ ok: boolean; message?: string }>;
}

interface MentorRequestSummary {
  id: string;
  name: string;
  batch: string;
  interest: string;
  skills: string[];
  match: number;
  requestDate: string;
}

export function AlumniMentorshipScreen({
  navigateTo,
  theme,
  pendingRequests,
  onAcceptRequest,
  onDeclineRequest
}: AlumniMentorshipScreenProps) {
  const tc = getThemeClasses(theme);
  const [searchValue, setSearchValue] = useState('');
  const [actionMessage, setActionMessage] = useState('');

  const filteredRequests = useMemo(() => {
    const search = searchValue.trim().toLowerCase();
    if (!search) {
      return pendingRequests;
    }
    return pendingRequests.filter((request) => {
      return [
        request.name,
        request.batch,
        request.interest,
        ...request.skills
      ].some((field) => field.toLowerCase().includes(search));
    });
  }, [pendingRequests, searchValue]);

  const upcomingSessions = [
    {
      studentName: 'Amit Patel',
      topic: 'System Design Interview Prep',
      time: 'Tomorrow, 4:00 PM',
      duration: '60 min',
      sessionNumber: 5
    },
    {
      studentName: 'Lisa Wang',
      topic: 'Career Path Discussion',
      time: 'Friday, 3:00 PM',
      duration: '45 min',
      sessionNumber: 8
    }
  ];

  const recentFeedback = [
    {
      studentName: 'Sarah Chen',
      rating: 5,
      comment: 'Excellent guidance on ML projects. Very helpful!',
      date: '1 week ago'
    },
    {
      studentName: 'John Doe',
      rating: 5,
      comment: 'Great mentor! Helped me land my dream job.',
      date: '2 weeks ago'
    }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      <div className="px-6 pt-8 pb-6 relative z-10">
        <h1 className={`text-2xl mb-6 ${tc.text}`}>Mentorship Requests</h1>

        {/* Pending Requests */}
        <Card className={`${tc.card} border-0 shadow-xl rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" style={{ color: tc.accentPurple }} />
                <h3 className={`text-sm ${tc.text}`}>New Requests</h3>
              </div>
              <Badge className="text-white border-0 shadow-sm" style={{
                background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)'
              }}>
                {filteredRequests.length} New
              </Badge>
            </div>

            <div className="mb-4">
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${tc.textMuted}`} />
                <Input
                  placeholder="Search students, batch, interests..."
                  className={`${tc.input} h-11 rounded-xl pl-10`}
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                />
              </div>
            </div>

            {actionMessage ? (
              <div className={`text-xs mb-4 ${tc.textMuted}`}>{actionMessage}</div>
            ) : null}

            <div className="space-y-4">
              {filteredRequests.map((request, idx) => (
                <Card 
                  key={request.id}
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
                        {request.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={`text-sm ${tc.text}`}>{request.name}</h4>
                          <Badge className="text-xs px-2 py-0.5 text-white border-0 shadow-sm" style={{
                            background: 'linear-gradient(135deg, rgba(156, 39, 176, 0.9), rgba(123, 31, 162, 0.9))'
                          }}>
                            {request.match}% match
                          </Badge>
                        </div>
                        <p className={`text-xs ${tc.textMuted} mb-2`}>Batch {request.batch} • {request.requestDate}</p>
                        <p className={`text-xs ${tc.text} mb-2`}>"{request.interest}"</p>
                        <div className="flex flex-wrap gap-1">
                          {request.skills.map((skill, i) => (
                            <Badge key={i} variant="outline" className={`text-xs px-2 py-0 border ${tc.badge.purple}`}>
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        className="flex-1 text-white rounded-lg shadow-sm h-9"
                        style={{ background: tc.gradient.purple }}
                        onClick={async () => {
                          const result = await onAcceptRequest(request.id);
                          setActionMessage(result.ok ? 'Request accepted.' : (result.message ?? 'Accept failed.'));
                        }}
                      >
                        <CheckCircle2 className="w-4 h-4 mr-1" />
                        Accept
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1 rounded-lg border h-9"
                        style={{ borderColor: tc.accentPurple, color: tc.accentPurple }}
                        onClick={async () => {
                          const result = await onDeclineRequest(request.id);
                          setActionMessage(result.ok ? 'Request declined.' : (result.message ?? 'Decline failed.'));
                        }}
                      >
                        <X className="w-4 h-4 mr-1" />
                        Decline
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {filteredRequests.length === 0 && (
                <Card className={`${tc.card} border-0 shadow-sm rounded-xl overflow-hidden`}>
                  <CardContent className="p-4 text-center">
                    <p className={`text-sm ${tc.text}`}>No requests found</p>
                    <p className={`text-xs ${tc.textMuted} mt-1`}>Try a different name or interest.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Sessions */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5" style={{ color: tc.accentPurple }} />
              <h3 className={`text-sm ${tc.text}`}>Upcoming Sessions</h3>
            </div>

            <div className="space-y-3">
              {upcomingSessions.map((session, idx) => (
                <div key={idx} className={`p-3 rounded-xl border ${tc.background.light}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className={`text-sm ${tc.text} mb-1`}>{session.studentName}</h4>
                      <p className={`text-xs ${tc.textMuted}`}>{session.topic}</p>
                    </div>
                    <Badge className={`text-xs px-2 py-1 border ${tc.badge.blue}`}>
                      Session #{session.sessionNumber}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1">
                      <Clock className={`w-3 h-3 ${tc.textMuted}`} />
                      <span className={tc.textMuted}>{session.time}</span>
                    </div>
                    <span className={tc.textMuted}>Duration: {session.duration}</span>
                  </div>
                  <Button 
                    size="sm"
                    className="w-full mt-3 h-9 rounded-lg text-white"
                    style={{ background: tc.gradient.blue }}
                  >
                    <MessageSquare className="w-4 h-4 mr-1" />
                    Join Session
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Feedback */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5" style={{ color: tc.accentPurple }} />
              <h3 className={`text-sm ${tc.text}`}>Recent Feedback</h3>
            </div>

            <div className="space-y-3">
              {recentFeedback.map((feedback, idx) => (
                <div key={idx} className={`p-3 rounded-xl border ${tc.background.light}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={`text-sm ${tc.text}`}>{feedback.studentName}</h4>
                    <div className="flex items-center gap-1">
                      {[...Array(feedback.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-[#ffc107] fill-[#ffc107]" />
                      ))}
                    </div>
                  </div>
                  <p className={`text-xs ${tc.textMuted} mb-2`}>"{feedback.comment}"</p>
                  <p className={`text-xs ${tc.textMuted}`}>{feedback.date}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <AlumniBottomNav 
        currentScreen="mentorship" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}
