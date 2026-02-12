import { useMemo, useState } from 'react';
import { StudentScreen, Theme } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { 
  Search, Filter, Users, Star, Sparkles,
  Briefcase, MapPin, MessageSquare
} from 'lucide-react';
import { StudentBottomNav } from './StudentBottomNav';
import { getThemeClasses } from '../utils/themeUtils';

interface StudentMentorshipScreenProps {
  navigateTo: (screen: StudentScreen) => void;
  theme: Theme;
  mentors: MentorProfile[];
  activeMentors: MentorProfile[];
  requestStatusByMentorId: Record<string, 'pending' | 'accepted' | 'rejected'>;
  onRequestMentorship: (mentorId: string) => Promise<{ ok: boolean; message?: string }>;
}

interface MentorProfile {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  experience: string;
  specialty: string;
  rating: number;
  sessions: number;
  match: number;
  aiRecommended: boolean;
  about: string;
  expertise: string[];
  availability: string;
}

export function StudentMentorshipScreen({
  navigateTo,
  theme,
  mentors,
  activeMentors,
  requestStatusByMentorId,
  onRequestMentorship
}: StudentMentorshipScreenProps) {
  const tc = getThemeClasses(theme);
  const [searchValue, setSearchValue] = useState('');
  const [selectedMentorId, setSelectedMentorId] = useState<string | null>(null);
  const [requestMessage, setRequestMessage] = useState('');

  const filteredMentors = useMemo(() => {
    const search = searchValue.trim().toLowerCase();
    return mentors
      .filter((mentor) => {
        const isAlreadyRequested = requestStatusByMentorId[mentor.id] === 'pending' || requestStatusByMentorId[mentor.id] === 'accepted';
        if (isAlreadyRequested) {
          return false;
        }
        if (!search) {
          return true;
        }
        return [
          mentor.name,
          mentor.company,
          mentor.role,
          mentor.specialty,
          mentor.location
        ].some((field) => field.toLowerCase().includes(search));
      })
      .sort((a, b) => {
        if (a.aiRecommended !== b.aiRecommended) {
          return a.aiRecommended ? -1 : 1;
        }
        if (a.match !== b.match) {
          return b.match - a.match;
        }
        if (a.rating !== b.rating) {
          return b.rating - a.rating;
        }
        if (a.sessions !== b.sessions) {
          return b.sessions - a.sessions;
        }
        return a.name.localeCompare(b.name);
      });
  }, [mentors, requestStatusByMentorId, searchValue]);

  const selectedMentor = selectedMentorId
    ? mentors.find((mentor) => mentor.id === selectedMentorId) || null
    : null;

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 relative z-10">
        <h1 className={`text-2xl mb-6 ${tc.text}`}>Find a Mentor</h1>

        {/* Search & Filter */}
        <div className="flex gap-2 mb-6">
          <div className="flex-1 relative">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${tc.textMuted}`} />
            <Input
              placeholder="Search by name, company, skill..."
              className={`${tc.input} h-11 rounded-xl pl-10`}
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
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

        {requestMessage ? (
          <div className={`text-xs mb-4 ${tc.textMuted}`}>{requestMessage}</div>
        ) : null}

        {/* AI Recommendations Banner */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`} style={{
          background: theme === 'dark' 
            ? 'linear-gradient(135deg, rgba(33, 150, 243, 0.15), rgba(25, 118, 210, 0.1))'
            : 'linear-gradient(135deg, rgba(33, 150, 243, 0.08), rgba(25, 118, 210, 0.05))'
        }}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>AI-Powered Recommendations</h3>
            </div>
            <p className={`text-xs ${tc.textMuted}`}>
              These mentors are specially matched to your skills and career goals using our AI engine
            </p>
          </CardContent>
        </Card>

        {selectedMentor && (
          <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mb-6`}>
            <CardContent className="p-5">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-white text-lg shrink-0 shadow-md" style={{
                  background: tc.gradient.blue
                }}>
                  {selectedMentor.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className={`text-sm ${tc.text}`}>{selectedMentor.name}</h3>
                    {selectedMentor.aiRecommended && (
                      <Badge className="text-xs px-2 py-0.5 text-white border-0 shadow-sm" style={{
                        background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.9), rgba(25, 118, 210, 0.9))'
                      }}>
                        <Sparkles className="w-3 h-3 mr-1" />
                        {selectedMentor.match}%
                      </Badge>
                    )}
                  </div>
                  <p className={`text-xs ${tc.textMuted} mb-2`}>{selectedMentor.role} at {selectedMentor.company}</p>
                  <div className="flex flex-wrap gap-2 text-xs mb-3">
                    <Badge variant="outline" className={`text-xs px-2 py-0.5 border ${tc.badge.blue}`}>
                      {selectedMentor.specialty}
                    </Badge>
                    <Badge variant="outline" className={`text-xs px-2 py-0.5 border ${tc.badge.green}`}>
                      {selectedMentor.experience}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs">
                      <MapPin className={`w-3 h-3 ${tc.textMuted}`} />
                      <span className={tc.textMuted}>{selectedMentor.location}</span>
                    </div>
                  </div>
                  <p className={`text-xs ${tc.textMuted} mb-3`}>{selectedMentor.about}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {selectedMentor.expertise.map((skill) => (
                      <Badge key={skill} variant="outline" className={`text-xs px-2 py-0.5 border ${tc.badge.blue}`}>
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-xs mb-4">
                    <Briefcase className={`w-3 h-3 ${tc.textMuted}`} />
                    <span className={tc.textMuted}>{selectedMentor.availability}</span>
                  </div>
                  <Button
                    className="w-full h-10 rounded-lg text-white shadow-sm"
                    style={{ background: tc.gradient.blue }}
                    onClick={async () => {
                      const result = await onRequestMentorship(selectedMentor.id);
                      setRequestMessage(result.ok ? 'Request sent to mentor.' : (result.message ?? 'Request failed.'));
                      setSelectedMentorId(null);
                    }}
                  >
                    Send Mentorship Request
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          {filteredMentors.map((mentor) => (
            <Card 
              key={mentor.id}
              className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all`}
              onClick={() => setSelectedMentorId(mentor.id)}
            >
              <CardContent className="p-4">
                {/* Header */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-white text-lg shrink-0 shadow-md" style={{
                    background: tc.gradient.blue
                  }}>
                    {mentor.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className={`text-sm ${tc.text} flex-1`}>{mentor.name}</h4>
                      {mentor.aiRecommended && (
                        <Badge className="text-xs px-2 py-0.5 text-white border-0 shadow-sm ml-2" style={{
                          background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.9), rgba(25, 118, 210, 0.9))'
                        }}>
                          <Sparkles className="w-3 h-3 mr-1" />
                          {mentor.match}%
                        </Badge>
                      )}
                    </div>
                    <p className={`text-xs ${tc.textMuted} mb-1`}>{mentor.role} at {mentor.company}</p>
                    <div className="flex items-center gap-3 text-xs">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-[#ffc107] fill-[#ffc107]" />
                        <span className={tc.textMuted}>{mentor.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-3 h-3" style={{ color: tc.accent }} />
                        <span className={tc.textMuted}>{mentor.sessions} sessions</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="outline" className={`text-xs px-2 py-0.5 border ${tc.badge.blue}`}>
                    {mentor.specialty}
                  </Badge>
                  <Badge variant="outline" className={`text-xs px-2 py-0.5 border ${tc.badge.green}`}>
                    {mentor.experience}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs">
                    <MapPin className={`w-3 h-3 ${tc.textMuted}`} />
                    <span className={tc.textMuted}>{mentor.location}</span>
                  </div>
                </div>

                {/* Action Button */}
                <Button 
                  className="w-full h-10 rounded-lg text-white shadow-sm"
                  style={{ background: tc.gradient.blue }}
                  onClick={async (event) => {
                    event.stopPropagation();
                    const result = await onRequestMentorship(mentor.id);
                    setRequestMessage(result.ok ? 'Request sent to mentor.' : (result.message ?? 'Request failed.'));
                  }}
                >
                  Request Mentorship
                </Button>
              </CardContent>
            </Card>
          ))}
          {filteredMentors.length === 0 && (
            <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden`}>
              <CardContent className="p-4 text-center">
                <p className={`text-sm ${tc.text}`}>No mentors match your search right now.</p>
                <p className={`text-xs ${tc.textMuted} mt-1`}>Try a different skill or company name.</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* My Mentors Section */}
        <Card className={`${tc.card} border-0 shadow-lg rounded-2xl overflow-hidden mt-6`}>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5" style={{ color: tc.accent }} />
              <h3 className={`text-sm ${tc.text}`}>My Active Mentors</h3>
            </div>

            <div className="space-y-3">
              {activeMentors.map((mentor) => (
                <div key={mentor.id} className={`p-3 rounded-xl border ${tc.background.light} flex items-center gap-3`}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm shrink-0 shadow-md" style={{
                    background: tc.gradient.purple
                  }}>
                    {mentor.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm ${tc.text}`}>{mentor.name}</h4>
                    <p className={`text-xs ${tc.textMuted}`}>{mentor.specialty} mentorship active</p>
                  </div>
                  <Badge className={`text-xs px-2 py-1 border ${tc.badge.green}`}>
                    Active
                  </Badge>
                </div>
              ))}
              {activeMentors.length === 0 && (
                <div className={`p-3 rounded-xl border ${tc.background.light}`}>
                  <p className={`text-sm ${tc.text}`}>No active mentors yet</p>
                  <p className={`text-xs ${tc.textMuted} mt-1`}>Send a request to start your mentorship journey.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <StudentBottomNav 
        currentScreen="mentorship" 
        navigateTo={navigateTo} 
        theme={theme}
      />
    </div>
  );
}
