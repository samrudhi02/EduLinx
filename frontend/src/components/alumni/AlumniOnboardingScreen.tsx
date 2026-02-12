import { useState } from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { ChevronRight, Sparkles, Target, Users, TrendingUp, Award } from 'lucide-react';

interface AlumniOnboardingScreenProps {
  onComplete: () => void;
}

export function AlumniOnboardingScreen({ onComplete }: AlumniOnboardingScreenProps) {
  const [step, setStep] = useState(0);
  const [selectedExpertise, setSelectedExpertise] = useState<string[]>([]);
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>([]);

  const expertiseAreas = [
    'Software Engineering', 'Data Science', 'Product Management', 'Design',
    'Marketing', 'Finance', 'Consulting', 'Entrepreneurship',
    'AI/ML', 'DevOps', 'Cloud Computing', 'Cybersecurity'
  ];

  const availabilityOptions = [
    '1-2 hours/week', '3-4 hours/week', '5+ hours/week',
    'Weekend only', 'Flexible schedule', 'Project-based'
  ];

  const toggleExpertise = (item: string) => {
    setSelectedExpertise(prev => 
      prev.includes(item) 
        ? prev.filter(i => i !== item)
        : [...prev, item]
    );
  };

  const toggleAvailability = (item: string) => {
    setSelectedAvailability(prev => 
      prev.includes(item) 
        ? prev.filter(i => i !== item)
        : [...prev, item]
    );
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="flex-1 flex flex-col">
            <div className="text-center mb-8">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg glass-card">
                <Sparkles className="w-10 h-10 text-[#a67c52]" />
              </div>
              <h2 className="text-2xl mb-2 text-[#4a3f35]">Welcome to EduLinX!</h2>
              <p className="text-[#8b7d6b] text-sm px-4">
                Your expertise can shape the next generation of professionals
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 p-4 glass-card rounded-xl">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{
                  background: 'linear-gradient(135deg, rgba(166, 124, 82, 0.2), rgba(212, 180, 150, 0.2))'
                }}>
                  <Target className="w-5 h-5 text-[#a67c52]" />
                </div>
                <div>
                  <h4 className="text-sm mb-1 text-[#4a3f35]">AI-Powered Matching</h4>
                  <p className="text-xs text-[#8b7d6b]">Get matched with students who need your specific expertise</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 glass-card rounded-xl">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{
                  background: 'linear-gradient(135deg, rgba(166, 124, 82, 0.2), rgba(212, 180, 150, 0.2))'
                }}>
                  <Users className="w-5 h-5 text-[#a67c52]" />
                </div>
                <div>
                  <h4 className="text-sm mb-1 text-[#4a3f35]">Flexible Mentoring</h4>
                  <p className="text-xs text-[#8b7d6b]">Mentor on your schedule with virtual sessions and chat</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 glass-card rounded-xl">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{
                  background: 'linear-gradient(135deg, rgba(166, 124, 82, 0.2), rgba(212, 180, 150, 0.2))'
                }}>
                  <TrendingUp className="w-5 h-5 text-[#a67c52]" />
                </div>
                <div>
                  <h4 className="text-sm mb-1 text-[#4a3f35]">Track Your Impact</h4>
                  <p className="text-xs text-[#8b7d6b]">See your mentorship effectiveness and earn recognition</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="flex-1 flex flex-col">
            <div className="mb-6">
              <h2 className="text-2xl mb-2 text-[#4a3f35]">Professional Details</h2>
              <p className="text-[#8b7d6b] text-sm">
                Help us understand your background
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="text-sm text-[#4a3f35] mb-1.5 block">Current Company</label>
                <Input 
                  placeholder="e.g., Google, Microsoft, Startup..."
                  className="glass border-[rgba(166,124,82,0.2)] h-12 rounded-xl text-[#4a3f35]"
                />
              </div>
              
              <div>
                <label className="text-sm text-[#4a3f35] mb-1.5 block">Job Title</label>
                <Input 
                  placeholder="e.g., Senior Software Engineer"
                  className="glass border-[rgba(166,124,82,0.2)] h-12 rounded-xl text-[#4a3f35]"
                />
              </div>
              
              <div>
                <label className="text-sm text-[#4a3f35] mb-1.5 block">Years of Experience</label>
                <Input 
                  type="number"
                  placeholder="e.g., 5"
                  className="glass border-[rgba(166,124,82,0.2)] h-12 rounded-xl text-[#4a3f35]"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="flex-1 flex flex-col">
            <div className="mb-6">
              <h2 className="text-2xl mb-2 text-[#4a3f35]">Your Expertise</h2>
              <p className="text-[#8b7d6b] text-sm">
                Select areas where you can mentor (choose multiple)
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {expertiseAreas.map(area => (
                <Badge
                  key={area}
                  onClick={() => toggleExpertise(area)}
                  variant={selectedExpertise.includes(area) ? 'default' : 'outline'}
                  className={`cursor-pointer px-4 py-2 text-sm transition-all ${
                    selectedExpertise.includes(area)
                      ? 'text-white border-0 shadow-md'
                      : 'border-[rgba(166,124,82,0.3)] text-[#8b7d6b] hover:border-[#a67c52]'
                  }`}
                  style={selectedExpertise.includes(area) ? {
                    background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
                  } : {}}
                >
                  {area}
                </Badge>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="flex-1 flex flex-col">
            <div className="mb-6">
              <h2 className="text-2xl mb-2 text-[#4a3f35]">Availability</h2>
              <p className="text-[#8b7d6b] text-sm">
                How much time can you dedicate to mentoring?
              </p>
            </div>

            <div className="space-y-3 mb-6">
              {availabilityOptions.map(option => (
                <button
                  key={option}
                  onClick={() => toggleAvailability(option)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    selectedAvailability.includes(option)
                      ? 'border-[#a67c52] shadow-md'
                      : 'border-[rgba(166,124,82,0.2)] hover:border-[#a67c52]'
                  }`}
                  style={selectedAvailability.includes(option) ? {
                    background: 'rgba(166, 124, 82, 0.1)'
                  } : {
                    background: 'rgba(255, 255, 255, 0.5)'
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#4a3f35]">{option}</span>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedAvailability.includes(option)
                        ? 'border-[#a67c52] bg-[#a67c52]'
                        : 'border-[#8b7d6b]'
                    }`}>
                      {selectedAvailability.includes(option) && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col p-6 relative">
      {/* Decorative Background */}
      <div className="absolute top-20 right-0 w-40 h-40 rounded-full" style={{
        background: 'radial-gradient(circle, rgba(212, 180, 150, 0.2), transparent)',
        filter: 'blur(60px)'
      }} />

      {/* Progress Indicator */}
      <div className="mb-8 relative z-10">
        <div className="flex gap-2 mb-2">
          {[0, 1, 2, 3].map(i => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all ${
                i <= step ? 'shadow-sm' : ''
              }`}
              style={{
                background: i <= step 
                  ? 'linear-gradient(90deg, #a67c52 0%, #c9a876 100%)'
                  : 'rgba(166, 124, 82, 0.2)'
              }}
            />
          ))}
        </div>
        <p className="text-xs text-[#8b7d6b] text-center">Step {step + 1} of 4</p>
      </div>

      {renderStep()}

      {/* Action Buttons */}
      <div className="mt-auto space-y-3 relative z-10">
        <Button
          onClick={handleNext}
          disabled={
            (step === 2 && selectedExpertise.length === 0) ||
            (step === 3 && selectedAvailability.length === 0)
          }
          className="w-full h-12 text-white rounded-xl disabled:opacity-50 shadow-lg"
          style={{
            background: 'linear-gradient(135deg, #a67c52 0%, #c9a876 100%)'
          }}
        >
          <span>{step === 3 ? 'Complete Setup' : 'Continue'}</span>
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>

        {step > 0 && (
          <Button
            onClick={() => setStep(step - 1)}
            variant="ghost"
            className="w-full text-[#a67c52]"
          >
            Back
          </Button>
        )}
      </div>
    </div>
  );
}
