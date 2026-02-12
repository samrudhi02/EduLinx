import { AlumniScreen } from '../../App';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { 
  ArrowLeft, Send, Briefcase, Building2, MapPin,
  DollarSign, Clock, CheckCircle2, Eye, TrendingUp
} from 'lucide-react';

interface ReferralScreenProps {
  navigateTo: (screen: AlumniScreen) => void;
}

export function ReferralScreen({ navigateTo }: ReferralScreenProps) {
  const referrals = [
    {
      id: 1,
      position: 'Software Engineering Intern',
      company: 'Google',
      type: 'Internship',
      location: 'Mountain View, CA',
      status: 'active',
      views: 12,
      applications: 3,
      datePosted: '2 days ago'
    },
    {
      id: 2,
      position: 'ML Research Assistant',
      company: 'Stanford AI Lab',
      type: 'Research',
      location: 'Stanford, CA',
      status: 'filled',
      views: 28,
      applications: 8,
      datePosted: '1 week ago',
      selectedStudent: 'Emma Wilson'
    },
    {
      id: 3,
      position: 'Data Science Intern',
      company: 'Meta',
      type: 'Internship',
      location: 'Menlo Park, CA',
      status: 'active',
      views: 19,
      applications: 5,
      datePosted: '3 days ago'
    }
  ];

  const stats = [
    { label: 'Total Referrals', value: 8, icon: Send },
    { label: 'Active Openings', value: 2, icon: TrendingUp },
    { label: 'Successful Placements', value: 3, icon: CheckCircle2 },
    { label: 'Total Applications', value: 16, icon: Eye }
  ];

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Decorative Background */}
      <div className="absolute top-60 left-0 w-56 h-56 rounded-full" style={{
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
            <h1 className="text-[#4a3f35] text-2xl mb-1">Referrals</h1>
            <p className="text-[#8b7d6b] text-sm">Help students find opportunities</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-3 shadow-lg">
              <div className="flex items-center gap-2 mb-1">
                <stat.icon className="w-4 h-4 text-[#a67c52]" />
                <span className="text-xs text-[#8b7d6b]">{stat.label}</span>
              </div>
              <p className="text-[#4a3f35] text-xl">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-6 relative z-10">
        {/* New Referral Form */}
        <Card className="glass-card border-0 shadow-xl rounded-2xl overflow-hidden mb-6">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Send className="w-5 h-5 text-[#a67c52]" />
              <h3 className="text-sm text-[#4a3f35]">Submit New Referral</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-[#4a3f35] mb-1.5 block">Position Title</label>
                <Input 
                  placeholder="e.g., Software Engineering Intern"
                  className="glass border-[rgba(166,124,82,0.2)] h-12 rounded-xl text-[#4a3f35]"
                />
              </div>

              <div>
                <label className="text-sm text-[#4a3f35] mb-1.5 block">Company</label>
                <Input 
                  placeholder="e.g., Google, Microsoft..."
                  className="glass border-[rgba(166,124,82,0.2)] h-12 rounded-xl text-[#4a3f35]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-[#4a3f35] mb-1.5 block">Type</label>
                  <Input 
                    placeholder="Internship / Full-time"
                    className="glass border-[rgba(166,124,82,0.2)] h-12 rounded-xl text-[#4a3f35]"
                  />
                </div>
                <div>
                  <label className="text-sm text-[#4a3f35] mb-1.5 block">Location</label>
                  <Input 
                    placeholder="City, State"
                    className="glass border-[rgba(166,124,82,0.2)] h-12 rounded-xl text-[#4a3f35]"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-[#4a3f35] mb-1.5 block">Description</label>
                <Textarea 
                  placeholder="Brief description of the role and requirements..."
                  className="glass border-[rgba(166,124,82,0.2)] rounded-xl text-[#4a3f35] min-h-[100px] resize-none"
                />
              </div>

              <div>
                <label className="text-sm text-[#4a3f35] mb-1.5 block">Required Skills (comma-separated)</label>
                <Input 
                  placeholder="e.g., Python, Machine Learning, React"
                  className="glass border-[rgba(166,124,82,0.2)] h-12 rounded-xl text-[#4a3f35]"
                />
              </div>

              <Button 
                className="w-full h-12 rounded-xl text-white shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
                }}
              >
                <Send className="w-4 h-4 mr-2" />
                Submit Referral
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* My Referrals */}
        <div className="mb-6">
          <h3 className="text-[#4a3f35] mb-4">My Referrals</h3>
          <div className="space-y-4">
            {referrals.map((referral) => (
              <Card 
                key={referral.id}
                className="glass-card border-0 shadow-lg rounded-2xl overflow-hidden"
              >
                <CardContent className="p-5">
                  {/* Status Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <Badge 
                      className={`text-xs px-3 py-1 border-0 shadow-sm ${
                        referral.status === 'active'
                          ? 'text-white'
                          : 'text-white'
                      }`}
                      style={referral.status === 'active' ? {
                        background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
                      } : {
                        background: 'linear-gradient(135deg, rgba(158, 158, 158, 0.9), rgba(117, 117, 117, 0.9))'
                      }}
                    >
                      {referral.status === 'active' ? 'Active' : 'Filled'}
                    </Badge>
                    <span className="text-xs text-[#8b7d6b]">{referral.datePosted}</span>
                  </div>

                  {/* Job Details */}
                  <div className="mb-4">
                    <h4 className="text-[#4a3f35] mb-2">{referral.position}</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-[#8b7d6b]">
                        <Building2 className="w-4 h-4" />
                        <span>{referral.company}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#8b7d6b]">
                        <MapPin className="w-4 h-4" />
                        <span>{referral.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#8b7d6b]">
                        <Briefcase className="w-4 h-4" />
                        <span>{referral.type}</span>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 mb-4 pb-4 border-t" style={{
                    borderColor: 'rgba(166, 124, 82, 0.15)'
                  }}>
                    <div className="flex items-center gap-1 text-sm text-[#8b7d6b]">
                      <Eye className="w-4 h-4" />
                      <span>{referral.views} views</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-[#8b7d6b]">
                      <Send className="w-4 h-4" />
                      <span>{referral.applications} applications</span>
                    </div>
                  </div>

                  {/* Success Message */}
                  {referral.status === 'filled' && referral.selectedStudent && (
                    <div className="p-3 rounded-xl mb-4" style={{
                      background: 'rgba(76, 175, 80, 0.1)'
                    }}>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-[#4caf50]" />
                        <span className="text-[#4caf50]">
                          {referral.selectedStudent} was selected! 🎉
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3">
                    {referral.status === 'active' ? (
                      <>
                        <Button 
                          variant="outline" 
                          className="flex-1 rounded-xl border-[rgba(166,124,82,0.3)] text-[#8b7d6b]"
                        >
                          View Applications
                        </Button>
                        <Button 
                          className="flex-1 rounded-xl text-white shadow-md"
                          style={{
                            background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
                          }}
                        >
                          Edit
                        </Button>
                      </>
                    ) : (
                      <Button 
                        variant="outline" 
                        className="w-full rounded-xl border-[rgba(166,124,82,0.3)] text-[#8b7d6b]"
                      >
                        View Details
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Impact Highlight */}
        <Card 
          className="glass-card border-0 shadow-xl rounded-2xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(166, 124, 82, 0.1), rgba(212, 180, 150, 0.1))'
          }}
        >
          <CardContent className="p-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-md" style={{
                background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.9), rgba(139, 195, 74, 0.9))'
              }}>
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-[#4a3f35] mb-1">Your Referral Impact</h3>
                <p className="text-sm text-[#8b7d6b]">
                  You've helped 3 students land opportunities through your referrals. 
                  Keep making a difference! 🌟
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
