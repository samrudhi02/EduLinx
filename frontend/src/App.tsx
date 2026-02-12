import { useState, useEffect, useMemo } from 'react';
import { SplashScreen } from './components/global/SplashScreen';
import { LandingScreen } from './components/global/LandingScreen';
import { ModuleSelectionScreen } from './components/global/ModuleSelectionScreen';
import { InstituteLoginScreen } from './components/institute/InstituteLoginScreen';
import { InstituteDashboard } from './components/institute/InstituteDashboard';
import { UserManagementScreen } from './components/institute/UserManagementScreen';
import { AnalyticsReportsScreen } from './components/institute/AnalyticsReportsScreen';
import { AIIntelligenceScreen } from './components/institute/AIIntelligenceScreen';
import { OutcomeTrackingScreen } from './components/institute/OutcomeTrackingScreen';
import { InstituteSettingsScreen } from './components/institute/InstituteSettingsScreen';
import { IndustryLoginScreen } from './components/industry/IndustryLoginScreen';
import { IndustryDashboard } from './components/industry/IndustryDashboard';
import { CompanyProfileScreen } from './components/industry/CompanyProfileScreen';
import { OpportunitiesManagementScreen } from './components/industry/OpportunitiesManagementScreen';
import { ApplicantsInteractionScreen } from './components/industry/ApplicantsInteractionScreen';
import { CandidateIntelligenceScreen } from './components/industry/CandidateIntelligenceScreen';
import { IndustryFeedbackScreen } from './components/industry/IndustryFeedbackScreen';
import { IndustrySettingsScreen } from './components/industry/IndustrySettingsScreen';
import { StudentLoginScreen } from './components/student/StudentLoginScreen';
import { StudentSignupScreen } from './components/student/StudentSignupScreen';
import { StudentDashboard } from './components/student/StudentDashboard';
import { StudentProfileScreen } from './components/student/StudentProfileScreen';
import { StudentResumeScreen } from './components/student/StudentResumeScreen';
import { StudentMentorshipScreen } from './components/student/StudentMentorshipScreen';
import { StudentCareerScreen } from './components/student/StudentCareerScreen';
import { StudentGamificationScreen } from './components/student/StudentGamificationScreen';
import { StudentOpportunitiesScreen } from './components/student/StudentOpportunitiesScreen';
import { AlumniLoginScreen } from './components/alumni/AlumniLoginScreen';
import { AlumniSignupScreen } from './components/alumni/AlumniSignupScreen';
import { AlumniDashboard } from './components/alumni/AlumniDashboard';
import { AlumniProfileScreen } from './components/alumni/AlumniProfileScreen';
import { AlumniMentorshipScreen } from './components/alumni/AlumniMentorshipScreen';
import { AlumniStudentsScreen } from './components/alumni/AlumniStudentsScreen';
import { AlumniReferralsScreen } from './components/alumni/AlumniReferralsScreen';

export type GlobalScreen = 'splash' | 'landing' | 'module-selection';
export type InstituteScreen = 
  | 'login'
  | 'dashboard' 
  | 'user-management' 
  | 'analytics'
  | 'ai-intelligence'
  | 'outcomes'
  | 'profile'
  | 'settings';

export type IndustryScreen =
  | 'login'
  | 'dashboard'
  | 'profile'
  | 'opportunities'
  | 'applicants'
  | 'ai-intelligence'
  | 'feedback'
  | 'settings';

export type StudentScreen =
  | 'login'
  | 'signup'
  | 'dashboard'
  | 'profile'
  | 'resume'
  | 'mentorship'
  | 'mentorship-search'
  | 'mentorship-request'
  | 'career'
  | 'career-tracks'
  | 'gamification'
  | 'opportunities'
  | 'opportunity-detail';

export type AlumniScreen =
  | 'login'
  | 'signup'
  | 'dashboard'
  | 'profile'
  | 'mentorship'
  | 'mentorship-requests'
  | 'students'
  | 'student-detail'
  | 'recognition'
  | 'referrals'
  | 'referral-submission';

export type Theme = 'dark' | 'light';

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

interface StudentProfile {
  id: string;
  name: string;
  batch: string;
  interest: string;
  skills: string[];
  goal: string;
}

interface MentorshipRequest {
  id: string;
  studentId: string;
  mentorId: string;
  status: 'pending' | 'accepted' | 'rejected';
  requestDate: string;
}

export default function App() {
  const [currentGlobalScreen, setCurrentGlobalScreen] = useState<GlobalScreen>('splash');
  const [currentInstituteScreen, setCurrentInstituteScreen] = useState<InstituteScreen>('login');
  const [currentIndustryScreen, setCurrentIndustryScreen] = useState<IndustryScreen>('login');
  const [currentStudentScreen, setCurrentStudentScreen] = useState<StudentScreen>('login');
  const [currentAlumniScreen, setCurrentAlumniScreen] = useState<AlumniScreen>('login');
  const [isInstituteModule, setIsInstituteModule] = useState(false);
  const [isIndustryModule, setIsIndustryModule] = useState(false);
  const [isStudentModule, setIsStudentModule] = useState(false);
  const [isAlumniModule, setIsAlumniModule] = useState(false);
  const [theme, setTheme] = useState<Theme>('light');
  const [mentors, setMentors] = useState<MentorProfile[]>([]);
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [mentorshipRequests, setMentorshipRequests] = useState<MentorshipRequest[]>([]);
  const [currentStudentId, setCurrentStudentId] = useState<string | null>(null);
  const [currentAlumniId, setCurrentAlumniId] = useState<string | null>(null);

  const studentStats: Record<string, {
    progress: number;
    sessionsCompleted: number;
    nextSession: string;
    status: 'excellent' | 'on-track' | 'needs-attention';
    recentActivity: string;
  }> = {};

  useEffect(() => {
    // Auto-advance from splash to landing after 2 seconds
    const timer = setTimeout(() => {
      if (currentGlobalScreen === 'splash') {
        setCurrentGlobalScreen('landing');
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [currentGlobalScreen]);

  useEffect(() => {
    const role = localStorage.getItem('edulinx-role');
    const userId = localStorage.getItem('edulinx-user-id');
    if (!role || !userId) {
      return;
    }

    setCurrentGlobalScreen('module-selection');

    if (role === 'student') {
      setIsStudentModule(true);
      setIsInstituteModule(false);
      setIsIndustryModule(false);
      setIsAlumniModule(false);
      setCurrentStudentId(userId);
      setCurrentStudentScreen('dashboard');
      return;
    }
    if (role === 'alumni') {
      setIsAlumniModule(true);
      setIsInstituteModule(false);
      setIsIndustryModule(false);
      setIsStudentModule(false);
      setCurrentAlumniId(userId);
      setCurrentAlumniScreen('dashboard');
      return;
    }
    if (role === 'industry') {
      setIsIndustryModule(true);
      setIsInstituteModule(false);
      setIsStudentModule(false);
      setIsAlumniModule(false);
      setCurrentIndustryScreen('dashboard');
      return;
    }
    if (role === 'institute') {
      setIsInstituteModule(true);
      setIsIndustryModule(false);
      setIsStudentModule(false);
      setIsAlumniModule(false);
      setCurrentInstituteScreen('dashboard');
    }
  }, []);

  useEffect(() => {
    const sampleMentors: MentorProfile[] = [
      {
        id: 'demo-mentor-1',
        name: 'Dr. Sarah Chen',
        role: 'Senior ML Engineer',
        company: 'Google',
        location: 'Remote',
        experience: '8+ years',
        specialty: 'Machine Learning',
        rating: 4.9,
        sessions: 45,
        match: 95,
        aiRecommended: true,
        about: 'Mentor available for career guidance and ML project reviews.',
        expertise: ['Machine Learning', 'Interview Prep', 'Career Guidance'],
        availability: 'Available on request'
      },
      {
        id: 'demo-mentor-2',
        name: 'Rahul Sharma',
        role: 'Full Stack Developer',
        company: 'Amazon',
        location: 'Remote',
        experience: '5+ years',
        specialty: 'Web Development',
        rating: 4.8,
        sessions: 32,
        match: 89,
        aiRecommended: true,
        about: 'Mentor for full-stack roadmaps and portfolio reviews.',
        expertise: ['React', 'Node.js', 'System Design'],
        availability: 'Weekends'
      },
      {
        id: 'demo-mentor-3',
        name: 'Lisa Wang',
        role: 'Product Manager',
        company: 'Microsoft',
        location: 'Remote',
        experience: '6+ years',
        specialty: 'Product Strategy',
        rating: 4.7,
        sessions: 28,
        match: 82,
        aiRecommended: false,
        about: 'Mentor for product career paths and interview prep.',
        expertise: ['Product Strategy', 'Communication', 'Execution'],
        availability: 'Evenings'
      }
    ];

    const sampleStudents: StudentProfile[] = [
      {
        id: 'demo-student-1',
        name: 'Priya Kumar',
        batch: '2024',
        interest: 'ML Career',
        skills: ['Python', 'Machine Learning'],
        goal: 'ML Engineer'
      },
      {
        id: 'demo-student-2',
        name: 'Amit Patel',
        batch: '2024',
        interest: 'System Design',
        skills: ['DSA', 'System Design'],
        goal: 'Backend Engineer'
      }
    ];

    setMentors(sampleMentors);
    setStudents(sampleStudents);

    try {
      const stored = localStorage.getItem('edulinx-mentorship-requests');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setMentorshipRequests(parsed);
        }
      }
    } catch {
      setMentorshipRequests([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('edulinx-mentorship-requests', JSON.stringify(mentorshipRequests));
    } catch {
      // ignore
    }
  }, [mentorshipRequests]);

  const handleModuleSelect = (module: string) => {
    if (module === 'institute') {
      setIsInstituteModule(true);
      setIsIndustryModule(false);
      setIsStudentModule(false);
      setIsAlumniModule(false);
      setCurrentInstituteScreen('login');
    } else if (module === 'industry') {
      setIsIndustryModule(true);
      setIsInstituteModule(false);
      setIsStudentModule(false);
      setIsAlumniModule(false);
      setCurrentIndustryScreen('login');
    } else if (module === 'student') {
      setIsStudentModule(true);
      setIsInstituteModule(false);
      setIsIndustryModule(false);
      setIsAlumniModule(false);
      setCurrentStudentScreen('login');
    } else if (module === 'alumni') {
      setIsAlumniModule(true);
      setIsInstituteModule(false);
      setIsIndustryModule(false);
      setIsStudentModule(false);
      setCurrentAlumniScreen('login');
    }
  };

  const handleLogout = () => {
    setIsInstituteModule(false);
    setIsIndustryModule(false);
    setIsStudentModule(false);
    setIsAlumniModule(false);
    setCurrentStudentId(null);
    setCurrentAlumniId(null);
    localStorage.removeItem('edulinx-role');
    localStorage.removeItem('edulinx-user-id');
    setCurrentGlobalScreen('module-selection');
  };

  const handleInstituteLogin = async (email: string, password: string) => {
    void email;
    void password;
    localStorage.setItem('edulinx-role', 'institute');
    localStorage.setItem('edulinx-user-id', `demo-institute-${Date.now()}`);
    setIsInstituteModule(true);
    setIsIndustryModule(false);
    setIsStudentModule(false);
    setIsAlumniModule(false);
    setCurrentInstituteScreen('dashboard');
  };

  const handleIndustryLogin = async (email: string, password: string) => {
    void email;
    void password;
    localStorage.setItem('edulinx-role', 'industry');
    localStorage.setItem('edulinx-user-id', `demo-industry-${Date.now()}`);
    setIsIndustryModule(true);
    setIsInstituteModule(false);
    setIsStudentModule(false);
    setIsAlumniModule(false);
    setCurrentIndustryScreen('dashboard');
  };

  const handleStudentLogin = async (email: string, password: string) => {
    void password;
    const userId = `demo-student-${email.trim().toLowerCase() || Date.now()}`;
    localStorage.setItem('edulinx-role', 'student');
    localStorage.setItem('edulinx-user-id', userId);
    setCurrentStudentId(userId);
    setCurrentStudentScreen('dashboard');
  };

  const handleStudentSignup = async (payload: {
    fullName: string;
    email: string;
    phone: string;
    institute: string;
    password: string;
  }) => {
    void payload.phone;
    void payload.institute;
    localStorage.setItem('edulinx-role', 'student');
    const userId = `demo-student-${payload.email.trim().toLowerCase() || Date.now()}`;
    localStorage.setItem('edulinx-user-id', userId);
    setIsStudentModule(true);
    setIsInstituteModule(false);
    setIsIndustryModule(false);
    setIsAlumniModule(false);
    setCurrentStudentId(userId);
    setCurrentStudentScreen('dashboard');
    return { ok: true };
  };

  const handleAlumniLogin = async (email: string, password: string) => {
    void password;
    const userId = `demo-alumni-${email.trim().toLowerCase() || Date.now()}`;
    localStorage.setItem('edulinx-role', 'alumni');
    localStorage.setItem('edulinx-user-id', userId);
    setCurrentAlumniId(userId);
    setCurrentAlumniScreen('dashboard');
  };

  const handleAlumniSignup = async (payload: {
    fullName: string;
    email: string;
    phone: string;
    company: string;
    roleTitle: string;
    password: string;
  }) => {
    void payload.phone;
    void payload.company;
    void payload.roleTitle;
    localStorage.setItem('edulinx-role', 'alumni');
    const userId = `demo-alumni-${payload.email.trim().toLowerCase() || Date.now()}`;
    localStorage.setItem('edulinx-user-id', userId);
    setIsAlumniModule(true);
    setIsInstituteModule(false);
    setIsIndustryModule(false);
    setIsStudentModule(false);
    setCurrentAlumniId(userId);
    setCurrentAlumniScreen('dashboard');
    return { ok: true };
  };

  const handleRequestMentorship = async (mentorId: string) => {
    if (!currentStudentId) {
      return { ok: false, message: 'Please sign in as a student first.' };
    }
    const alreadyRequested = mentorshipRequests.some(
      (req) =>
        req.studentId === currentStudentId &&
        req.mentorId === mentorId &&
        (req.status === 'pending' || req.status === 'accepted')
    );
    if (alreadyRequested) {
      return { ok: false, message: 'Request already sent.' };
    }

    const requestDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    setMentorshipRequests((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        studentId: currentStudentId,
        mentorId,
        status: 'pending',
        requestDate
      },
      ...prev
    ]);
    return { ok: true };
  };

  const handleAcceptMentorship = async (requestId: string) => {
    setMentorshipRequests((prev) =>
      prev.map((request) =>
        request.id === requestId ? { ...request, status: 'accepted' } : request
      )
    );
    return { ok: true };
  };

  const handleDeclineMentorship = async (requestId: string) => {
    setMentorshipRequests((prev) =>
      prev.map((request) =>
        request.id === requestId ? { ...request, status: 'rejected' } : request
      )
    );
    return { ok: true };
  };

  const navigateToInstitute = (screen: InstituteScreen) => {
    setCurrentInstituteScreen(screen);
  };

  const navigateToIndustry = (screen: IndustryScreen) => {
    setCurrentIndustryScreen(screen);
  };

  const navigateToStudent = (screen: StudentScreen) => {
    setCurrentStudentScreen(screen);
  };

  const navigateToAlumni = (screen: AlumniScreen) => {
    setCurrentAlumniScreen(screen);
  };

  const requestStatusByMentorId = useMemo(() => {
    return mentorshipRequests
      .filter((request) => request.studentId === currentStudentId)
      .reduce((acc, request) => {
        acc[request.mentorId] = request.status;
        return acc;
      }, {} as Record<string, 'pending' | 'accepted' | 'rejected'>);
  }, [mentorshipRequests, currentStudentId]);

  const activeMentors = useMemo(() => {
    const approvedMentorIds = mentorshipRequests
      .filter((request) => request.studentId === currentStudentId && request.status === 'accepted')
      .map((request) => request.mentorId);
    return mentors.filter((mentor) => approvedMentorIds.includes(mentor.id));
  }, [mentors, mentorshipRequests, currentStudentId]);

  const pendingRequestsForAlumni = useMemo(() => {
    if (!currentAlumniId) {
      return [];
    }
    return mentorshipRequests
      .filter((request) => request.mentorId === currentAlumniId && request.status === 'pending')
      .map((request) => {
        const student = students.find((item) => item.id === request.studentId);
        const mentor = mentors.find((item) => item.id === request.mentorId);
        return {
          id: request.id,
          name: student?.name ?? 'Student',
          batch: student?.batch ?? 'N/A',
          interest: student?.interest ?? 'Mentorship Request',
          skills: student?.skills ?? [],
          match: mentor?.match ?? 80,
          requestDate: request.requestDate
        };
      });
  }, [mentorshipRequests, currentAlumniId, mentors, students]);

  const activeStudents = useMemo(() => {
    if (!currentAlumniId) {
      return [];
    }
    return mentorshipRequests
      .filter((request) => request.mentorId === currentAlumniId && request.status === 'accepted')
      .map((request) => {
        const student = students.find((item) => item.id === request.studentId);
        const stats = studentStats[request.studentId] ?? {
          progress: 50,
          sessionsCompleted: 1,
          nextSession: 'Next Week',
          status: 'on-track' as const,
          recentActivity: 'Planning mentorship roadmap'
        };
        return {
          id: request.studentId,
          name: student?.name ?? 'Student',
          batch: student?.batch ?? 'N/A',
          goal: student?.goal ?? 'Career Growth',
          ...stats
        };
      });
  }, [mentorshipRequests, currentAlumniId, students, studentStats]);

  const getThemeStyles = () => {
    switch (theme) {
      case 'dark':
        return {
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'
        };
      default: // light
        return {
          background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 50%, #dee2e6 100%)'
        };
    }
  };

  return (
    <div className="min-h-screen" style={getThemeStyles()}>
      {/* Mobile Container */}
      <div className="max-w-md mx-auto min-h-screen" style={{
        background: theme === 'dark' 
          ? 'linear-gradient(to bottom, rgba(26, 26, 46, 0.5), rgba(22, 33, 62, 0.5))'
          : 'linear-gradient(to bottom, rgba(248, 249, 250, 0.5), rgba(233, 236, 239, 0.5))'
      }}>
        {!isInstituteModule && !isIndustryModule && !isStudentModule && !isAlumniModule ? (
          <>
            {currentGlobalScreen === 'splash' && (
              <SplashScreen theme={theme} />
            )}
            {currentGlobalScreen === 'landing' && (
              <LandingScreen 
                onContinue={() => setCurrentGlobalScreen('module-selection')} 
                theme={theme}
                onThemeChange={setTheme}
              />
            )}
            {currentGlobalScreen === 'module-selection' && (
              <ModuleSelectionScreen 
                onSelectModule={handleModuleSelect} 
                theme={theme}
                onThemeChange={setTheme}
              />
            )}
          </>
        ) : isInstituteModule ? (
          <>
            {currentInstituteScreen === 'login' && (
              <InstituteLoginScreen 
                onLogin={handleInstituteLogin} 
                theme={theme}
                onThemeChange={setTheme}
              />
            )}
            {currentInstituteScreen === 'dashboard' && (
              <InstituteDashboard 
                navigateTo={navigateToInstitute} 
                theme={theme}
              />
            )}
            {currentInstituteScreen === 'user-management' && (
              <UserManagementScreen 
                navigateTo={navigateToInstitute} 
                theme={theme}
              />
            )}
            {currentInstituteScreen === 'analytics' && (
              <AnalyticsReportsScreen 
                navigateTo={navigateToInstitute} 
                theme={theme}
              />
            )}
            {currentInstituteScreen === 'ai-intelligence' && (
              <AIIntelligenceScreen 
                navigateTo={navigateToInstitute} 
                theme={theme}
              />
            )}
            {currentInstituteScreen === 'outcomes' && (
              <OutcomeTrackingScreen 
                navigateTo={navigateToInstitute} 
                theme={theme}
              />
            )}
            {currentInstituteScreen === 'profile' && (
              <CompanyProfileScreen 
                navigateTo={navigateToInstitute} 
                theme={theme}
              />
            )}
            {currentInstituteScreen === 'settings' && (
              <InstituteSettingsScreen 
                navigateTo={navigateToInstitute} 
                theme={theme}
                onLogout={handleLogout}
                onThemeChange={setTheme}
              />
            )}
          </>
        ) : isIndustryModule ? (
          <>
            {currentIndustryScreen === 'login' && (
              <IndustryLoginScreen 
                onLogin={handleIndustryLogin} 
                theme={theme}
                onThemeChange={setTheme}
              />
            )}
            {currentIndustryScreen === 'dashboard' && (
              <IndustryDashboard 
                navigateTo={navigateToIndustry} 
                theme={theme}
              />
            )}
            {currentIndustryScreen === 'profile' && (
              <CompanyProfileScreen 
                navigateTo={navigateToIndustry} 
                theme={theme}
              />
            )}
            {currentIndustryScreen === 'opportunities' && (
              <OpportunitiesManagementScreen 
                navigateTo={navigateToIndustry} 
                theme={theme}
              />
            )}
            {currentIndustryScreen === 'applicants' && (
              <ApplicantsInteractionScreen 
                navigateTo={navigateToIndustry} 
                theme={theme}
              />
            )}
            {currentIndustryScreen === 'ai-intelligence' && (
              <CandidateIntelligenceScreen 
                navigateTo={navigateToIndustry} 
                theme={theme}
              />
            )}
            {currentIndustryScreen === 'feedback' && (
              <IndustryFeedbackScreen 
                navigateTo={navigateToIndustry} 
                theme={theme}
              />
            )}
            {currentIndustryScreen === 'settings' && (
              <IndustrySettingsScreen 
                navigateTo={navigateToIndustry} 
                theme={theme}
                onLogout={handleLogout}
                onThemeChange={setTheme}
              />
            )}
          </>
        ) : isStudentModule ? (
          <>
            {currentStudentScreen === 'login' && (
              <StudentLoginScreen 
                onLogin={handleStudentLogin} 
                onCreateAccount={() => setCurrentStudentScreen('signup')}
                theme={theme}
                onThemeChange={setTheme}
              />
            )}
            {currentStudentScreen === 'signup' && (
              <StudentSignupScreen 
                onSignup={handleStudentSignup}
                navigateTo={navigateToStudent}
                theme={theme}
              />
            )}
            {currentStudentScreen === 'dashboard' && (
              <StudentDashboard 
                navigateTo={navigateToStudent} 
                theme={theme}
              />
            )}
            {currentStudentScreen === 'profile' && (
              <StudentProfileScreen 
                navigateTo={navigateToStudent} 
                theme={theme}
                onLogout={handleLogout}
                onThemeChange={setTheme}
              />
            )}
            {currentStudentScreen === 'resume' && (
              <StudentResumeScreen 
                navigateTo={navigateToStudent} 
                theme={theme}
              />
            )}
            {currentStudentScreen === 'mentorship' && (
              <StudentMentorshipScreen 
                navigateTo={navigateToStudent} 
                theme={theme}
                mentors={mentors}
                activeMentors={activeMentors}
                requestStatusByMentorId={requestStatusByMentorId}
                onRequestMentorship={handleRequestMentorship}
              />
            )}
            {currentStudentScreen === 'career' && (
              <StudentCareerScreen 
                navigateTo={navigateToStudent} 
                theme={theme}
              />
            )}
            {currentStudentScreen === 'gamification' && (
              <StudentGamificationScreen 
                navigateTo={navigateToStudent} 
                theme={theme}
              />
            )}
            {currentStudentScreen === 'opportunities' && (
              <StudentOpportunitiesScreen 
                navigateTo={navigateToStudent} 
                theme={theme}
              />
            )}
          </>
        ) : (
          <>
            {currentAlumniScreen === 'login' && (
              <AlumniLoginScreen 
                onLogin={handleAlumniLogin} 
                onCreateAccount={() => setCurrentAlumniScreen('signup')}
                theme={theme}
                onThemeChange={setTheme}
              />
            )}
            {currentAlumniScreen === 'signup' && (
              <AlumniSignupScreen 
                navigateTo={navigateToAlumni} 
                onSignup={handleAlumniSignup}
                theme={theme}
              />
            )}
            {currentAlumniScreen === 'dashboard' && (
              <AlumniDashboard 
                navigateTo={navigateToAlumni} 
                theme={theme}
              />
            )}
            {currentAlumniScreen === 'profile' && (
              <AlumniProfileScreen 
                navigateTo={navigateToAlumni} 
                theme={theme}
                onLogout={handleLogout}
                onThemeChange={setTheme}
              />
            )}
            {currentAlumniScreen === 'mentorship' && (
              <AlumniMentorshipScreen 
                navigateTo={navigateToAlumni} 
                theme={theme}
                pendingRequests={pendingRequestsForAlumni}
                onAcceptRequest={handleAcceptMentorship}
                onDeclineRequest={handleDeclineMentorship}
              />
            )}
            {currentAlumniScreen === 'students' && (
              <AlumniStudentsScreen 
                navigateTo={navigateToAlumni} 
                theme={theme}
                students={activeStudents}
              />
            )}
            {currentAlumniScreen === 'referrals' && (
              <AlumniReferralsScreen 
                navigateTo={navigateToAlumni} 
                theme={theme}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
