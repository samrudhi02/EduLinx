import React, { useEffect, useRef, useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput, Alert, Switch, Modal, Animated, Easing, LayoutAnimation, Platform, UIManager, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './supabaseClient';
import { INSTITUTIONS, DEPARTMENTS } from './src/data/institutions';
import { RoadmapScreen } from './src/components/roadmap/RoadmapScreen';
import { RoadmapDomain, RoadmapNode } from './src/types/roadmap';
import { ROADMAP_DATA } from './src/data/roadmapData';

export type Theme = 'dark' | 'light';
export type GlobalScreen = 'splash' | 'landing' | 'module-selection';
export type StudentScreen = 'login' | 'signup' | 'dashboard' | 'mentorship' | 'career' | 'opportunities' | 'profile' | 'resume' | 'gamification' | 'chat';
export type Module = 'student' | 'alumni' | 'institute' | 'industry' | null;
export type CreateScreen = 'create-account' | 'profile-edu' | 'skills-certs' | 'interests-exp' | 'soft-skills' | 'completion' | 'alumni-create-account' | 'alumni-details' | 'industry-create-account' | 'industry-details' | 'institute-create-account' | 'institute-details' | null;
export type AlumniScreen = 'login' | 'dashboard' | 'mentorship' | 'students' | 'referrals' | 'profile' | 'chat';
export type IndustryScreen = 'login' | 'dashboard' | 'opportunities' | 'applicants' | 'ai-intelligence' | 'settings' | 'profile';
export type InstituteScreen = 'login' | 'dashboard' | 'user-management' | 'analytics' | 'ai-intelligence' | 'outcomes' | 'settings';

function Badge({ text, color }: { text: string; color?: string }) {
  return (
    <View style={{
      backgroundColor: color || '#2563eb',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 10,
    }}>
      <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>{text}</Text>
    </View>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <View style={{ height: 8, backgroundColor: '#e5e7eb', borderRadius: 8 }}>
      <View style={{ width: `${value}%`, height: 8, backgroundColor: '#22c55e', borderRadius: 8 }} />
    </View>
  );
}

const getStudentTheme = (theme: Theme) => {
  const isDark = theme === 'dark';
  return {
    cardBg: isDark ? 'rgba(30,30,50,0.7)' : 'rgba(255,255,255,0.85)',
    cardBorder: isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb',
    text: isDark ? '#f3f4f6' : '#111827',
    textMuted: isDark ? '#9ca3af' : '#6b7280',
    inputBg: isDark ? 'rgba(255,255,255,0.05)' : '#f3f4f6',
    inputBorder: isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb',
    accent: '#2196f3',
    badge: {
      blue: isDark ? 'rgba(33,150,243,0.2)' : 'rgba(33,150,243,0.08)',
      blueText: isDark ? '#93c5fd' : '#1d4ed8',
      green: isDark ? 'rgba(76,175,80,0.1)' : 'rgba(76,175,80,0.08)',
      greenText: isDark ? '#86efac' : '#166534',
      orange: isDark ? 'rgba(255,152,0,0.1)' : 'rgba(255,152,0,0.08)',
      orangeText: isDark ? '#fdba74' : '#c2410c',
      purple: isDark ? 'rgba(156,39,176,0.2)' : 'rgba(156,39,176,0.08)',
      purpleText: isDark ? '#e9d5ff' : '#6b21a8',
      amber: isDark ? 'rgba(255,193,7,0.1)' : 'rgba(255,193,7,0.08)',
      amberText: isDark ? '#fde68a' : '#b45309'
    },
    gradientBlue: ['#2196f3', '#1976d2'] as const,
    gradientGreen: ['#4caf50', '#45a049'] as const,
    gradientOrange: ['#ff9800', '#f57c00'] as const,
    gradientPurple: ['#9c27b0', '#7b1fa2'] as const,
    neutralBg: isDark ? 'rgba(255,255,255,0.03)' : '#f9fafb'
  };
};

type StudentProfileState = ReturnType<typeof createEmptyStudentProfile>;

const createEmptyStudentProfile = () => ({
  fullName: '',
  phone: '',
  loginEmail: '',
  institute: '',
  location: '',
  department: '',
  stream: '',
  currentlyPursuing: true,
  currentAcademicYear: '',
  residentialStatus: '',
  passoutYear: '',
  technicalSkills: '',
  skillLevel: '',
  certifications: [] as { name: string; platform: string }[],
  certificationsText: '',
  interestedDomains: [] as string[],
  interestedDomainsText: '',
  careerPreference: '',
  academicAchievements: [] as string[],
  academicAchievementsText: '',
  projects: [] as { title: string; domain: string }[],
  projectsText: '',
  internshipExperience: null as null | { company: string; role: string },
  internshipCompany: '',
  internshipRole: '',
  softSkills: { communication: 3, teamwork: 3, leadership: 3, problemSolving: 3 }
});

async function fetchProfileRecord(userId: string, email?: string) {
  if (!userId) return null;
  try {
    const { data: byId, error: byIdError } = await supabase.from('profiles').select('*').eq('user_id', userId).limit(1);
    if (byIdError) console.log('profiles by user_id failed', byIdError);
    if (byId && byId.length > 0) return byId[0];
    if (email) {
      const { data: byEmail, error: byEmailError } = await supabase.from('profiles').select('*').eq('email', email).limit(1);
      if (byEmailError) console.log('profiles by email failed', byEmailError);
      if (byEmail && byEmail.length > 0) {
        await supabase.from('profiles').update({ user_id: userId }).eq('email', email);
        return byEmail[0];
      }
    }
    const { data: legacyById, error: legacyByIdError } = await supabase.from('student_profiles').select('*').eq('user_id', userId).limit(1);
    if (legacyByIdError) console.log('student_profiles by user_id failed', legacyByIdError);
    if (legacyById && legacyById.length > 0) {
      const legacy = legacyById[0];
      const payload = {
        user_id: userId,
        email: email || legacy.login_email || legacy.email,
        full_name: legacy.full_name || null,
        phone: legacy.phone || null,
        institute_name: legacy.institute_name || legacy.institute || null,
        location: legacy.location || null,
        department: legacy.department || null,
        currently_pursuing: legacy.currently_pursuing ?? null,
        current_academic_year: legacy.current_academic_year || null,
        passout_year: legacy.passout_year ?? null,
        residential_status: legacy.residential_status || null,
        interests: legacy.interests || legacy.stream || null,
        technical_skills: legacy.technical_skills || null,
        skill_level: legacy.skill_level || null,
        certifications: legacy.certifications || null,
        interested_domains: legacy.interested_domains || null,
        career_preference: legacy.career_preference || null,
        academic_achievements: legacy.academic_achievements || null,
        projects: legacy.projects || null,
        internship_experience: legacy.internship_experience || null,
        soft_skills: legacy.soft_skills || null
      };
      await supabase.from('profiles').upsert(payload, { onConflict: 'user_id' });
      return legacy;
    }
    if (email) {
      let legacyByEmail: any[] | null = null;
      const { data: legacyByLoginEmail, error: legacyByLoginEmailError } = await supabase.from('student_profiles').select('*').eq('login_email', email).limit(1);
      if (legacyByLoginEmailError) console.log('student_profiles by login_email failed', legacyByLoginEmailError);
      if (legacyByLoginEmail && legacyByLoginEmail.length > 0) {
        legacyByEmail = legacyByLoginEmail;
      } else {
        const { data: legacyByEmailRaw, error: legacyByEmailError } = await supabase.from('student_profiles').select('*').eq('email', email).limit(1);
        if (legacyByEmailError) console.log('student_profiles by email failed', legacyByEmailError);
        legacyByEmail = legacyByEmailRaw || null;
      }
      if (legacyByEmail && legacyByEmail.length > 0) {
        const legacy = legacyByEmail[0];
        const payload = {
          user_id: userId,
          email: email || legacy.login_email || legacy.email,
          full_name: legacy.full_name || null,
          phone: legacy.phone || null,
          institute_name: legacy.institute_name || legacy.institute || null,
          location: legacy.location || null,
          department: legacy.department || null,
          currently_pursuing: legacy.currently_pursuing ?? null,
          current_academic_year: legacy.current_academic_year || null,
          passout_year: legacy.passout_year ?? null,
          residential_status: legacy.residential_status || null,
          interests: legacy.interests || legacy.stream || null,
          technical_skills: legacy.technical_skills || null,
          skill_level: legacy.skill_level || null,
          certifications: legacy.certifications || null,
          interested_domains: legacy.interested_domains || null,
          career_preference: legacy.career_preference || null,
          academic_achievements: legacy.academic_achievements || null,
          projects: legacy.projects || null,
          internship_experience: legacy.internship_experience || null,
          soft_skills: legacy.soft_skills || null
        };
        await supabase.from('profiles').upsert(payload, { onConflict: 'user_id' });
        return legacy;
      }
    }
  } catch (e) {
    console.log('fetchProfileRecord failed', e);
  }
  return null;
}

async function fetchModuleProfileByUserId(tableName: string, userId: string) {
  if (!userId) return null;
  try {
    const { data, error } = await supabase.from(tableName).select('*').eq('user_id', userId).limit(1);
    if (error) console.log(`${tableName} by user_id failed`, error);
    if (data && data.length > 0) return data[0];
  } catch (e) {
    console.log(`${tableName} by user_id failed`, e);
  }
  return null;
}

function SplashScreen({ theme }: { theme: Theme }) {
  const gradientColors: [string, string, string] = theme === 'dark'
    ? ['#1a1a2e', '#16213e', '#0f3460']
    : ['#f8f9fa', '#e9ecef', '#dee2e6'];
  return (
    <LinearGradient colors={gradientColors} style={styles.container}>
      <View style={styles.centered}>
        <View style={[styles.logo, theme === 'dark' ? styles.cardDark : styles.cardLight]}>
          <Ionicons name="school" size={48} color={theme === 'dark' ? '#3b82f6' : '#2563eb'} />
        </View>
        <Text style={[styles.title, theme === 'dark' ? styles.textLight : styles.textDark]}>EduLinX</Text>
        <Text style={theme === 'dark' ? styles.textMutedDark : styles.textMutedLight}>Empowering Career Success</Text>
      </View>
    </LinearGradient>
  );
}

function LandingScreen({ onContinue, theme, onThemeChange }: { onContinue: () => void; theme: Theme; onThemeChange: (t: Theme) => void; }) {
  const isDark = theme === 'dark';
  const gradientColors: [string, string] = isDark ? ['#1a1a2e', '#16213e'] : ['#eef2ff', '#ffffff'];
  const features = [
    { icon: 'trending-up', title: 'Career Preparation', description: 'AI-powered learning paths and skill development' },
    { icon: 'people', title: 'Alumni Engagement', description: 'Connect with industry professionals for mentorship' },
    { icon: 'trophy', title: 'Placement Readiness', description: 'Track progress and prepare for opportunities' },
    { icon: 'bar-chart', title: 'Data-Driven Insights', description: 'Analytics for institutes to improve outcomes' },
  ];
  return (
    <LinearGradient colors={gradientColors} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollPad}>
        <View style={styles.headerCentered}>
          <View style={[styles.logoSmall, isDark ? styles.cardDark : styles.cardLight]}>
            <Ionicons name="school" size={40} color={isDark ? '#3b82f6' : '#2563eb'} />
          </View>
          <Text style={[styles.h1, isDark ? styles.textLight : styles.textDark]}>EduLinX</Text>
          <Text style={isDark ? styles.textMutedDark : styles.textMutedLight}>Bridging education and career success</Text>
        </View>

        <Text style={[styles.h2, isDark ? styles.textLight : styles.textDark, { textAlign: 'center', marginBottom: 12 }]}>What We Offer</Text>
        {features.map((f, idx) => (
          <View key={idx} style={[styles.card, isDark ? styles.cardDark : styles.cardLight, styles.cardShadow]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={[styles.iconWrap, { backgroundColor: isDark ? 'rgba(59,130,246,0.15)' : 'rgba(59,130,246,0.1)' }] }>
                <Ionicons name={f.icon as any} size={22} color={isDark ? '#60a5fa' : '#2563eb'} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.h3, isDark ? styles.textLight : styles.textDark]}>{f.title}</Text>
                <Text style={isDark ? styles.textMutedDark : styles.textMutedLight}>{f.description}</Text>
              </View>
            </View>
          </View>
        ))}

        <TouchableOpacity style={[styles.primaryBtn]} onPress={onContinue}>
          <Text style={styles.primaryBtnText}>Get Started</Text>
          <Ionicons name="chevron-forward" size={16} color="#fff" />
        </TouchableOpacity>
        <Text style={[styles.small, isDark ? styles.textMutedDark : styles.textMutedLight, { textAlign: 'center', marginTop: 8 }]}>Empowering students, alumni, and institutions</Text>

        <TouchableOpacity onPress={() => onThemeChange(isDark ? 'light' : 'dark')} style={[styles.themeToggle, isDark ? styles.cardDark : styles.cardLight]}>
          <Text style={isDark ? styles.textLight : styles.textDark}>{isDark ? 'Switch to Light' : 'Switch to Dark'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

function ModuleSelectionScreen({ onSelectModule, theme, onThemeChange }: { onSelectModule: (m: Exclude<Module, null>) => void; theme: Theme; onThemeChange: (t: Theme) => void; }) {
  const isDark = theme === 'dark';
  const gradientColors: [string, string] = isDark ? ['#101828', '#1f2937'] : ['#eef2ff', '#ffffff'];
  
  const getModuleGradient = (id: string): [string, string] => {
    switch(id) {
        case 'student': return ['#3b82f6', '#8b5cf6']; 
        case 'alumni': return ['#d946ef', '#ec4899']; 
        case 'institute': return ['#3b82f6', '#2563eb']; 
        case 'industry': return ['#10b981', '#059669']; 
        default: return ['#6b7280', '#4b5563'];
    }
  };

  const modules = [
    { id: 'student', title: 'Student Module', description: 'Career preparation, mentorship, and skill development', icon: 'school' as const },
    { id: 'alumni', title: 'Alumni Module', description: 'Mentor students and share your career journey', icon: 'people' as const },
    { id: 'institute', title: 'Institute Module', description: 'Monitor engagement, analytics, and placement outcomes', icon: 'business' as const },
    { id: 'industry', title: 'Industry Module', description: 'Post opportunities and connect with talent', icon: 'briefcase' as const },
  ] as const;

  return (
    <LinearGradient colors={gradientColors} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollPad}>
        <View style={styles.headerCentered}>
          <View style={[styles.logoTiny, isDark ? styles.cardDark : styles.cardLight]}>
            <Ionicons name="school" size={32} color={isDark ? '#3b82f6' : '#2563eb'} />
          </View>
          <Text style={[styles.h1, isDark ? styles.textLight : styles.textDark]}>Choose Your Module</Text>
          <Text style={isDark ? styles.textMutedDark : styles.textMutedLight}>Select the module that matches your role</Text>
        </View>

        {modules.map((m) => (
          <TouchableOpacity key={m.id} onPress={() => onSelectModule(m.id)} style={{ marginBottom: 16 }}>
            <View style={[
                styles.card, 
                isDark ? styles.cardDark : styles.cardLight, 
                styles.cardShadow, 
                { padding: 0, overflow: 'hidden', borderRadius: 16, borderWidth: 0 } 
            ]}>
              <LinearGradient 
                colors={getModuleGradient(m.id)} 
                start={{ x: 0, y: 0 }} 
                end={{ x: 1, y: 1 }}
                style={{ padding: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 100 }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
                    <View style={{ width: 48, height: 48, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
                        <Ionicons name={m.icon as any} size={24} color="#fff" />
                    </View>
                    <View>
                        <Text style={{ fontSize: 18, fontWeight: '700', color: '#fff' }}>{m.title}</Text>
                        <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.9)', marginTop: 2 }}>Available</Text>
                    </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#fff" />
              </LinearGradient>

              <View style={{ padding: 20, backgroundColor: isDark ? '#1f2937' : '#fff' }}>
                <Text style={[isDark ? styles.textMutedDark : styles.textMutedLight, { lineHeight: 22 }]}>
                    {m.description}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity onPress={() => onThemeChange(isDark ? 'light' : 'dark')} style={[styles.themeToggle, isDark ? styles.cardDark : styles.cardLight]}>
          <Text style={isDark ? styles.textLight : styles.textDark}>{isDark ? 'Switch to Light' : 'Switch to Dark'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

function ModuleLoginScreen({ module, onLogin, theme, onThemeChange, onCreateAccount, onBack }: { module: Module; onLogin: (userId: string, loginEmail: string, profileData?: any) => void; theme: Theme; onThemeChange: (t: Theme) => void; onCreateAccount: () => void; onBack?: () => void; }) {
  const tc = getStudentTheme(theme);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const paddingTop = Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 10 : 40;

  const getModuleConfig = () => {
    switch (module) {
      case 'alumni': return { title: 'Alumni Portal', icon: 'people', sub: 'Connect and Mentor', color: '#7c3aed', bg: 'rgba(124,58,237,0.1)' };
      case 'industry': return { title: 'Industry Portal', icon: 'business', sub: 'Hire Top Talent', color: '#10b981', bg: 'rgba(16,185,129,0.1)' };
      case 'institute': return { title: 'Institute Portal', icon: 'library', sub: 'Manage & Analytics', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' };
      default: return { title: 'Portal', icon: 'school', sub: 'Welcome', color: tc.accent, bg: tc.badge.blue };
    }
  };
  const config = getModuleConfig();

  const handleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError) {
        setError(authError.message || 'Invalid credentials');
      } else if (data?.user) {
        let profileData = {};
        const tableName = module === 'alumni' ? 'alumni_profiles' : module === 'industry' ? 'industry_profiles' : module === 'institute' ? 'institute_profiles' : null;
        
        if (tableName) {
            const { data: pData, error: pError } = await supabase.from(tableName).select('*').eq('user_id', data.user.id).single();
            if (pData) profileData = pData;
        }
        onLogin(data.user.id, data.user.email || email, profileData);
      }
    } catch (e: any) {
      setError(e?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 24, paddingTop: paddingTop + 20 }}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={{ position: 'absolute', top: paddingTop, left: 16, zIndex: 10, width: 40, height: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: tc.cardBg, borderRadius: 20, borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="arrow-back" size={24} color={tc.text} />
          </TouchableOpacity>
        )}
        <View style={{ position: 'relative' }}>
          <View style={{
            position: 'absolute',
            top: 40,
            right: 20,
            width: 140,
            height: 140,
            borderRadius: 999,
            backgroundColor: config.bg
          }} />

          <View style={{ alignItems: 'center', marginTop: 40, marginBottom: 32 }}>
            <View style={{ width: 80, height: 80, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: tc.cardBg, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16 }}>
              <Ionicons name={config.icon as any} size={42} color={config.color} />
            </View>
            <Text style={{ fontSize: 28, fontWeight: '600', color: tc.text }}>{config.title}</Text>
            <Text style={{ fontSize: 14, color: tc.textMuted }}>{config.sub}</Text>
          </View>

          <View style={{ backgroundColor: tc.cardBg, borderRadius: 24, padding: 20, borderWidth: 1, borderColor: tc.cardBorder }}>
            
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: config.bg,
              borderRadius: 12,
              padding: 10,
              borderWidth: 1,
              borderColor: tc.cardBorder,
              marginBottom: 16
            }}>
              <View style={{
                width: 32,
                height: 32,
                borderRadius: 10,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.5)',
                marginRight: 10
              }}>
                <Ionicons name={config.icon as any} size={18} color={config.color} />
              </View>
              <View>
                <Text style={{ fontSize: 11, color: tc.textMuted }}>Signing in as</Text>
                <Text style={{ fontSize: 13, color: config.color, fontWeight: '600' }}>{module === 'alumni' ? 'Alumni' : module === 'industry' ? 'Recruiter' : 'Institute Admin'}</Text>
              </View>
            </View>

            <View style={{ marginBottom: 16 }}>
              <Text style={{ fontSize: 12, color: tc.text, marginBottom: 6 }}>Email Address</Text>
              <InputRow icon="mail" value={email} onChangeText={setEmail} placeholder="name@example.com" keyboardType="email-address" />
            </View>
            <View style={{ marginBottom: 24 }}>
              <Text style={{ fontSize: 12, color: tc.text, marginBottom: 6 }}>Password</Text>
              <InputRow icon="lock-closed" value={password} onChangeText={setPassword} placeholder="••••••••" secure />
            </View>

            {error ? <Text style={{ color: '#ef4444', fontSize: 12, marginBottom: 12, textAlign: 'center' }}>{error}</Text> : null}

            <TouchableOpacity onPress={handleSignIn} disabled={loading} style={{ marginTop: 16 }}>
              <View style={{ height: 48, borderRadius: 12, backgroundColor: config.color, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#fff', fontWeight: '600' }}>{loading ? 'Signing in...' : 'Sign In'}</Text>
              </View>
            </TouchableOpacity>

            <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 16, gap: 4 }}>
              <Text style={{ color: tc.textMuted }}>Don't have an account?</Text>
              <TouchableOpacity onPress={onCreateAccount}>
                <Text style={{ color: config.color, fontWeight: '600' }}>Create Account</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        
        <TouchableOpacity onPress={() => onThemeChange(theme === 'dark' ? 'light' : 'dark')} style={{ alignSelf: 'center', marginTop: 32 }}>
          <Text style={{ color: tc.textMuted }}>Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function StudentLoginScreen({ onLogin, theme, onThemeChange, onCreateAccount, onBack }: { onLogin: (userId: string, loginEmail: string) => void; theme: Theme; onThemeChange: (t: Theme) => void; onCreateAccount: () => void; onBack?: () => void; }) {
  const tc = getStudentTheme(theme);
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const paddingTop = Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 10 : 40;

  const themes: { id: Theme; name: string; preview: [string, string] }[] = [
    { id: 'dark', name: 'Professional Dark', preview: ['#1a1a2e', '#16213e'] },
    { id: 'light', name: 'Clean Light', preview: ['#f8f9fa', '#e9ecef'] }
  ];

  const handleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError) {
        setError(authError.message || 'Invalid credentials');
      } else if (data?.user) {
        const userId = data.user.id || `demo-user-id-${Math.random().toString(36).slice(2, 9)}`;
        onLogin(userId, data.user.email || email);
      } else {
        const { data: userData } = await supabase.auth.getUser();
        const userId = userData?.user?.id || `demo-user-id-${Math.random().toString(36).slice(2, 9)}`;
        onLogin(userId, userData?.user?.email || email);
      }
    } catch (e: any) {
      setError(e?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      Alert.alert('Enter email', 'Please enter your student email to receive reset link.');
      return;
    }
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email);
      if (resetError) {
        Alert.alert('Reset failed', resetError.message);
      } else {
        Alert.alert('Reset email sent', 'Check your inbox for the password reset link.');
      }
    } catch (e: any) {
      Alert.alert('Reset error', e?.message || 'Something went wrong');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 24, paddingTop: paddingTop + 20 }}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={{ position: 'absolute', top: paddingTop, left: 16, zIndex: 10, width: 40, height: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: tc.cardBg, borderRadius: 20, borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="arrow-back" size={24} color={tc.text} />
          </TouchableOpacity>
        )}
        <View style={{ position: 'relative' }}>
          <View style={{
            position: 'absolute',
            top: 40,
            right: 20,
            width: 140,
            height: 140,
            borderRadius: 999,
            backgroundColor: theme === 'dark' ? 'rgba(33,150,243,0.2)' : 'rgba(33,150,243,0.15)'
          }} />

        <View style={{ alignItems: 'center', marginTop: 40, marginBottom: 24 }}>
          <View style={{
            width: 80,
            height: 80,
            borderRadius: 24,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: tc.cardBg,
            borderWidth: 1,
            borderColor: tc.cardBorder,
            marginBottom: 16
          }}>
            <Ionicons name="school" size={42} color={tc.accent} />
          </View>
          <Text style={{ fontSize: 28, fontWeight: '600', color: tc.text }}>EduLinX</Text>
          <Text style={{ fontSize: 14, color: tc.textMuted }}>Student Portal</Text>
        </View>

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 24, padding: 20, borderWidth: 1, borderColor: tc.cardBorder }}>
          
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: tc.badge.blue,
            borderRadius: 12,
            padding: 10,
            borderWidth: 1,
            borderColor: tc.cardBorder,
            marginBottom: 16
          }}>
            <View style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: theme === 'dark' ? 'rgba(33,150,243,0.2)' : 'rgba(33,150,243,0.15)',
              marginRight: 10
            }}>
              <Ionicons name="school" size={18} color={tc.accent} />
            </View>
            <View>
              <Text style={{ fontSize: 11, color: tc.textMuted }}>Signing in as</Text>
              <Text style={{ fontSize: 13, color: tc.accent, fontWeight: '600' }}>Student</Text>
            </View>
          </View>

          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 12, color: tc.text, marginBottom: 6 }}>Student Email</Text>
            <InputRow icon="mail" value={email} onChangeText={setEmail} placeholder="student@college.edu" keyboardType="email-address" />
          </View>

          <View style={{ marginBottom: 8 }}>
            <Text style={{ fontSize: 12, color: tc.text, marginBottom: 6 }}>Password</Text>
            <InputRow icon="lock-closed" value={password} onChangeText={setPassword} placeholder="••••••••" secure />
          </View>

          {error ? (
            <Text style={{ fontSize: 12, color: '#ef4444', marginTop: 6 }}>{error}</Text>
          ) : null}

          <TouchableOpacity onPress={handleForgotPassword} style={{ alignSelf: 'flex-end', marginTop: 6 }}>
            <Text style={{ fontSize: 12, color: tc.accent }}>Forgot password?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleSignIn} disabled={loading} style={{ marginTop: 16 }}>
            <View style={{ height: 48, borderRadius: 12, backgroundColor: tc.accent, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontWeight: '600' }}>{loading ? 'Signing In...' : 'Sign In'}</Text>
            </View>
          </TouchableOpacity>

          <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 12 }}>
            <Text style={{ fontSize: 12, color: tc.textMuted }}>New to EduLinX? </Text>
            <Text style={{ fontSize: 12, color: tc.accent }} onPress={onCreateAccount}>Create Account</Text>
          </View>

          <View style={{ marginTop: 18, borderTopWidth: 1, borderTopColor: tc.cardBorder, paddingTop: 14 }}>
            <TouchableOpacity onPress={() => setShowThemeSelector(!showThemeSelector)} style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="color-palette" size={16} color={tc.textMuted} />
              <Text style={{ fontSize: 12, color: tc.textMuted, marginLeft: 8 }}>
                Theme: {themes.find(t => t.id === theme)?.name}
              </Text>
            </TouchableOpacity>

            {showThemeSelector && (
              <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
                {themes.map((t) => (
                  <TouchableOpacity
                    key={t.id}
                    onPress={() => {
                      onThemeChange(t.id);
                      setShowThemeSelector(false);
                    }}
                    style={{
                      flex: 1,
                      borderRadius: 10,
                      borderWidth: 2,
                      borderColor: theme === t.id ? tc.accent : 'transparent',
                      opacity: theme === t.id ? 1 : 0.6,
                      padding: 6
                    }}
                  >
                    <LinearGradient colors={t.preview} style={{ height: 50, borderRadius: 8, marginBottom: 6 }} />
                    <Text style={{ fontSize: 11, color: tc.textMuted, textAlign: 'center' }}>{t.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>
      </View>
    </ScrollView>
    </View>
  );
}

function StudentSignupScreen({ theme, onBackToLogin, onStartCreateFlow }: { theme: Theme; onBackToLogin: () => void; onStartCreateFlow: () => void }) {
  const tc = getStudentTheme(theme);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [college, setCollege] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 24 }}>
      <View style={{
        position: 'absolute',
        top: 50,
        right: 20,
        width: 140,
        height: 140,
        borderRadius: 999,
        backgroundColor: theme === 'dark' ? 'rgba(33,150,243,0.2)' : 'rgba(33,150,243,0.15)'
      }} />

      <View style={{ alignItems: 'center', marginTop: 24, marginBottom: 18 }}>
        <View style={{
          width: 64,
          height: 64,
          borderRadius: 20,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: tc.cardBg,
          borderWidth: 1,
          borderColor: tc.cardBorder
        }}>
          <Ionicons name="school" size={34} color={tc.accent} />
        </View>
        <Text style={{ fontSize: 24, fontWeight: '600', color: tc.text, marginTop: 10 }}>Create Account</Text>
        <Text style={{ fontSize: 12, color: tc.textMuted }}>Join EduLinX as a Student</Text>
      </View>

      <View style={{
        backgroundColor: tc.cardBg,
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        borderColor: tc.cardBorder
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: tc.badge.blue,
          borderRadius: 12,
          padding: 10,
          borderWidth: 1,
          borderColor: tc.cardBorder,
          marginBottom: 16
        }}>
          <View style={{
            width: 32,
            height: 32,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: theme === 'dark' ? 'rgba(33,150,243,0.2)' : 'rgba(33,150,243,0.15)',
            marginRight: 10
          }}>
            <Ionicons name="school" size={18} color={tc.accent} />
          </View>
          <View>
            <Text style={{ fontSize: 11, color: tc.textMuted }}>Signing up as</Text>
            <Text style={{ fontSize: 13, color: tc.accent, fontWeight: '600' }}>Student</Text>
          </View>
        </View>

        <View style={{ marginBottom: 12 }}>
          <Text style={{ fontSize: 12, color: tc.text, marginBottom: 6 }}>Full Name</Text>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderRadius: 12,
            backgroundColor: tc.inputBg,
            borderWidth: 1,
            borderColor: tc.inputBorder,
            paddingHorizontal: 12,
            height: 48
          }}>
            <Ionicons name="person" size={18} color={tc.textMuted} />
            <TextInput
              placeholder="John Doe"
              placeholderTextColor={tc.textMuted}
              style={{ flex: 1, marginLeft: 10, color: tc.text }}
              value={fullName}
              onChangeText={setFullName}
            />
          </View>
        </View>

        <View style={{ marginBottom: 12 }}>
          <Text style={{ fontSize: 12, color: tc.text, marginBottom: 6 }}>Student Email</Text>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderRadius: 12,
            backgroundColor: tc.inputBg,
            borderWidth: 1,
            borderColor: tc.inputBorder,
            paddingHorizontal: 12,
            height: 48
          }}>
            <Ionicons name="mail" size={18} color={tc.textMuted} />
            <TextInput
              placeholder="student@college.edu"
              placeholderTextColor={tc.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              style={{ flex: 1, marginLeft: 10, color: tc.text }}
              value={email}
              onChangeText={setEmail}
            />
          </View>
        </View>

        <View style={{ marginBottom: 12 }}>
          <Text style={{ fontSize: 12, color: tc.text, marginBottom: 6 }}>Phone Number</Text>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderRadius: 12,
            backgroundColor: tc.inputBg,
            borderWidth: 1,
            borderColor: tc.inputBorder,
            paddingHorizontal: 12,
            height: 48
          }}>
            <Ionicons name="call" size={18} color={tc.textMuted} />
            <TextInput
              placeholder="+1 (555) 000-0000"
              placeholderTextColor={tc.textMuted}
              keyboardType="phone-pad"
              style={{ flex: 1, marginLeft: 10, color: tc.text }}
              value={phone}
              onChangeText={setPhone}
            />
          </View>
        </View>

        <View style={{ marginBottom: 12 }}>
          <Text style={{ fontSize: 12, color: tc.text, marginBottom: 6 }}>College/University</Text>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderRadius: 12,
            backgroundColor: tc.inputBg,
            borderWidth: 1,
            borderColor: tc.inputBorder,
            paddingHorizontal: 12,
            height: 48
          }}>
            <Ionicons name="business" size={18} color={tc.textMuted} />
            <TextInput
              placeholder="MIT"
              placeholderTextColor={tc.textMuted}
              style={{ flex: 1, marginLeft: 10, color: tc.text }}
              value={college}
              onChangeText={setCollege}
            />
          </View>
        </View>

        <View style={{ marginBottom: 12 }}>
          <Text style={{ fontSize: 12, color: tc.text, marginBottom: 6 }}>Password</Text>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderRadius: 12,
            backgroundColor: tc.inputBg,
            borderWidth: 1,
            borderColor: tc.inputBorder,
            paddingHorizontal: 12,
            height: 48
          }}>
            <Ionicons name="lock-closed" size={18} color={tc.textMuted} />
            <TextInput
              placeholder="••••••••"
              placeholderTextColor={tc.textMuted}
              secureTextEntry
              style={{ flex: 1, marginLeft: 10, color: tc.text }}
              value={password}
              onChangeText={setPassword}
            />
          </View>
        </View>

        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 12, color: tc.text, marginBottom: 6 }}>Confirm Password</Text>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderRadius: 12,
            backgroundColor: tc.inputBg,
            borderWidth: 1,
            borderColor: tc.inputBorder,
            paddingHorizontal: 12,
            height: 48
          }}>
            <Ionicons name="lock-closed" size={18} color={tc.textMuted} />
            <TextInput
              placeholder="••••••••"
              placeholderTextColor={tc.textMuted}
              secureTextEntry
              style={{ flex: 1, marginLeft: 10, color: tc.text }}
              value={confirm}
              onChangeText={setConfirm}
            />
          </View>
        </View>

        <TouchableOpacity onPress={onStartCreateFlow}>
          <LinearGradient colors={tc.gradientBlue} style={{ height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#fff', fontWeight: '600' }}>Create Account</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 12 }}>
          <Text style={{ fontSize: 12, color: tc.textMuted }}>Already have an account? </Text>
          <Text style={{ fontSize: 12, color: tc.accent }} onPress={onBackToLogin}>Sign In</Text>
        </View>
      </View>
    </ScrollView>
  );
}

// Create Account Step 1: Basic Auth
function CreateAccountScreen({ onNext }: { onNext: (userId: string, email: string) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!email || !password || !confirm) {
      Alert.alert('Missing fields', 'Please fill all fields');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Password mismatch', 'Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({ email, password });
      let userId = data?.user?.id;
      if (!userId) {
        const { data: userData } = await supabase.auth.getUser();
        userId = userData?.user?.id;
      }
      if (!userId) {
        userId = `demo-user-id-${Math.random().toString(36).slice(2, 9)}`;
      }
      if (error && !userId.startsWith('demo-user-id-')) {
        userId = `demo-user-id-${Math.random().toString(36).slice(2, 9)}`;
      }
      if (userId && !userId.startsWith('demo-user-id-')) {
        await supabase.from('profiles').upsert({ user_id: userId, email }, { onConflict: 'user_id' });
      }
      onNext(userId, email);
    } catch (e: any) {
      Alert.alert('Error', e?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={[styles.scrollPad, { paddingBottom: 90 }]}>      
      <View style={[styles.card, styles.cardLight, styles.cardShadow]}>        
        <Text style={styles.h2}>Create Account</Text>
        <InputRow icon="mail" value={email} onChangeText={setEmail} placeholder="student@college.edu" keyboardType="email-address" />
        <InputRow icon="lock-closed" value={password} onChangeText={setPassword} placeholder="Password" secure />
        <InputRow icon="lock-closed" value={confirm} onChangeText={setConfirm} placeholder="Confirm Password" secure />
        <TouchableOpacity style={styles.primaryBtn} onPress={handleSignUp} disabled={loading}>
          <Text style={styles.primaryBtnText}>{loading ? 'Creating…' : 'Continue'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Step 2: Educational Profile
function SelectDropdown({
  icon,
  placeholder,
  value,
  onChange,
  options,
  allowFreeText = true,
}: {
  icon: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  allowFreeText?: boolean;
}) {
  const [query, setQuery] = useState(value || '');
  const [open, setOpen] = useState(false);
  const filtered = options.filter(o => o.toLowerCase().includes(query.toLowerCase())).slice(0, 10);
  useEffect(() => { setQuery(value || ''); }, [value]);
  return (
    <View>
      <View style={[styles.inputRow, { backgroundColor: 'rgba(243,244,246,1)', borderColor: 'rgba(0,0,0,0.08)' }] }>
        <Ionicons name={icon as any} size={18} color={'#6b7280'} style={styles.inputIcon} />
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={'#6b7280'}
          style={styles.textInput}
          value={query}
          onFocus={() => setOpen(true)}
          onChangeText={(t) => { setQuery(t); setOpen(true); if (allowFreeText) onChange(t); }}
        />
        <TouchableOpacity onPress={() => setOpen(!open)}>
          <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={'#6b7280'} />
        </TouchableOpacity>
      </View>
      {open && (
        <View style={[styles.card, styles.cardLight, styles.cardShadow, { marginTop: 4 }] }>
          {filtered.length === 0 ? (
            <Text style={styles.textMutedLight}>No matches</Text>
          ) : (
            filtered.map((opt, idx) => (
              <TouchableOpacity key={idx} onPress={() => { onChange(opt); setQuery(opt); setOpen(false); }} style={{ paddingVertical: 8 }}>
                <Text style={styles.textDark}>{opt}</Text>
              </TouchableOpacity>
            ))
          )}
        </View>
      )}
    </View>
  );
}

function MultiSelectDropdown({
  icon,
  placeholder,
  selectedValues,
  onChange,
  options,
}: {
  icon: string;
  placeholder: string;
  selectedValues: string[];
  onChange: (v: string[]) => void;
  options: string[];
}) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const filtered = options.filter(o => o.toLowerCase().includes(query.toLowerCase())).slice(0, 12);

  const toggleValue = (value: string) => {
    if (selectedValues.includes(value)) {
      onChange(selectedValues.filter(v => v !== value));
    } else {
      onChange([...selectedValues, value]);
    }
  };

  return (
    <View>
      <TouchableOpacity onPress={() => setOpen(!open)} activeOpacity={0.8}>
        <View style={[styles.inputRow, { backgroundColor: 'rgba(243,244,246,1)', borderColor: 'rgba(0,0,0,0.08)' }] }>
          <Ionicons name={icon as any} size={18} color={'#6b7280'} style={styles.inputIcon} />
          {open ? (
            <TextInput
              placeholder={placeholder}
              placeholderTextColor={'#6b7280'}
              style={styles.textInput}
              value={query}
              onChangeText={(t) => { setQuery(t); }}
            />
          ) : (
            <Text style={[styles.textDark, { flex: 1 }, selectedValues.length === 0 && styles.textMutedLight]} numberOfLines={1}>
              {selectedValues.length ? selectedValues.join(', ') : placeholder}
            </Text>
          )}
          <TouchableOpacity onPress={() => setOpen(!open)}>
            <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={'#6b7280'} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
      {open && (
        <View style={[styles.card, styles.cardLight, styles.cardShadow, { marginTop: 4 }] }>
          {filtered.length === 0 ? (
            <Text style={styles.textMutedLight}>No matches</Text>
          ) : (
            filtered.map((opt, idx) => (
              <TouchableOpacity key={idx} onPress={() => toggleValue(opt)} style={{ paddingVertical: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={styles.textDark}>{opt}</Text>
                {selectedValues.includes(opt) ? (
                  <Ionicons name="checkmark-circle" size={16} color="#16a34a" />
                ) : null}
              </TouchableOpacity>
            ))
          )}
        </View>
      )}
    </View>
  );
}

function EducationalProfileScreen({ userId, onNext, onUpdate, loginEmail }: { userId: string; onNext: () => void; onUpdate: (data: any) => void; loginEmail: string }) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [institute, setInstitute] = useState('');
  const [location, setLocation] = useState('');
  const [department, setDepartment] = useState('');
  const [stream, setStream] = useState('');
  const [pursuing, setPursuing] = useState(true);
  const [currentAcademicYear, setCurrentAcademicYear] = useState('');
  const [residentialStatus, setResidentialStatus] = useState('');
  const [passoutYear, setPassoutYear] = useState('');
  const [loading, setLoading] = useState(false);

  const deptNames = DEPARTMENTS.map(d => d.name);
  const streamOptions = (DEPARTMENTS.find(d => d.name === department)?.streams) || [];
  const yearOptions = ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year'];
  const residentialOptions = ['Hostel', 'Day Scholar', 'PG', 'Other'];

  const submit = async () => {
    if (!fullName || !institute || !location || !department || !currentAcademicYear || !residentialStatus) {
      Alert.alert('Missing fields', 'Please fill required details');
      return;
    }
    onUpdate({
      fullName,
      phone,
      institute,
      location,
      department,
      stream,
      currentlyPursuing: pursuing,
      currentAcademicYear,
      residentialStatus,
      passoutYear
    });
    if (!userId || userId.startsWith('demo-user-id-')) { onNext(); return; }
    setLoading(true);
    try {
      const payload = {
        user_id: userId,
        email: loginEmail || undefined,
        full_name: fullName,
        phone,
        institute_name: institute,
        location,
        department,
        currently_pursuing: pursuing,
        current_academic_year: currentAcademicYear,
        residential_status: residentialStatus,
        passout_year: passoutYear ? parseInt(passoutYear, 10) : null,
        interests: stream || null,
      };
      const { error } = await supabase.from('profiles').upsert(payload, { onConflict: 'user_id' });
      if (error) {
        const fallbackPayload = {
          ...payload,
          current_academic_year: undefined,
          residential_status: undefined,
        };
        await supabase.from('profiles').upsert(fallbackPayload, { onConflict: 'user_id' });
      }
      onNext();
    } catch {
      onNext();
    } finally { setLoading(false); }
  };

  return (
    <ScrollView contentContainerStyle={[styles.scrollPad, { paddingBottom: 90 }]}>      
      <View style={[styles.card, styles.cardLight, styles.cardShadow]}>        
        <Text style={styles.h2}>Educational Details</Text>
        <InputRow icon="person" value={fullName} onChangeText={setFullName} placeholder="Full Name" />
        <InputRow icon="call" value={phone} onChangeText={setPhone} placeholder="Phone Number" keyboardType="phone-pad" />
        <InputRow icon="business" value={institute} onChangeText={setInstitute} placeholder="Institute Name" />
        <InputRow icon="location" value={location} onChangeText={setLocation} placeholder="Location" />
        <SelectDropdown icon="library" placeholder="Department" value={department} onChange={setDepartment} options={deptNames} />
        {department ? (
          <SelectDropdown icon="sparkles" placeholder="Stream" value={stream} onChange={setStream} options={streamOptions} />
        ) : null}
        <View style={[styles.inputRow, { backgroundColor: 'rgba(243,244,246,1)', borderColor: 'rgba(0,0,0,0.08)' }] }>
          <Ionicons name="checkmark-circle" size={18} color={'#16a34a'} style={styles.inputIcon} />
          <Text style={styles.textDark}>Currently Pursuing</Text>
          <Switch value={pursuing} onValueChange={setPursuing} style={{ marginLeft: 'auto' }} />
        </View>
        <SelectDropdown icon="calendar" placeholder="Current Academic Year" value={currentAcademicYear} onChange={setCurrentAcademicYear} options={yearOptions} allowFreeText={false} />
        <SelectDropdown icon="home" placeholder="Residential Status" value={residentialStatus} onChange={setResidentialStatus} options={residentialOptions} allowFreeText={false} />
        <InputRow icon="calendar" value={passoutYear} onChangeText={setPassoutYear} placeholder="Pass Out Year" keyboardType="numeric" />
        <TouchableOpacity style={styles.primaryBtn} onPress={submit} disabled={loading}>
          <Text style={styles.primaryBtnText}>{loading ? 'Saving…' : 'Continue'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function SkillsCertificationsScreen({ userId, onNext, onUpdate }: { userId: string; onNext: () => void; onUpdate: (data: any) => void }) {
  const [techSkills, setTechSkills] = useState('');
  const [skillLevel, setSkillLevel] = useState('');
  const [certName, setCertName] = useState('');
  const [certPlatform, setCertPlatform] = useState('');
  const [certs, setCerts] = useState<{ name: string; platform: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const skillLevels = ['Beginner', 'Intermediate', 'Advanced'];
  const platforms = ['Coursera', 'Udemy', 'NPTEL', 'Others'];

  const addCert = () => {
    if (certName && certPlatform) {
      setCerts([...certs, { name: certName, platform: certPlatform }]);
      setCertName('');
      setCertPlatform('');
    }
  };

  const removeCert = (index: number) => {
    setCerts(certs.filter((_, i) => i !== index));
  };

  const submit = async () => {
    if (!techSkills || !skillLevel) {
      Alert.alert('Missing fields', 'Please enter Technical Skills and Skill Level');
      return;
    }
    onUpdate({
      technicalSkills: techSkills,
      skillLevel,
      certifications: certs,
      certificationsText: certs.map((c) => `${c.name}${c.platform ? ` | ${c.platform}` : ''}`).join(', ')
    });
    if (!userId || userId.startsWith('demo-user-id-')) { onNext(); return; }
    setLoading(true);
    try {
      await supabase.from('profiles').update({
        technical_skills: techSkills,
        skill_level: skillLevel,
        certifications: certs,
      }).eq('user_id', userId);
      onNext();
    } catch (e: any) {
      onNext();
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={[styles.scrollPad, { paddingBottom: 90 }]}>
      <View style={[styles.card, styles.cardLight, styles.cardShadow]}>
        <Text style={styles.h2}>Skills & Certifications</Text>
        <Text style={[styles.h3, styles.textDark, { marginTop: 12 }]}>Technical Skills</Text>
        <InputRow icon="code-slash" value={techSkills} onChangeText={setTechSkills} placeholder="Java, Python, React (comma-separated)" />
        <Text style={[styles.h3, styles.textDark, { marginTop: 12 }]}>Skill Level</Text>
        <SelectDropdown icon="bar-chart" placeholder="Select Level" value={skillLevel} onChange={setSkillLevel} options={skillLevels} allowFreeText={false} />
        <Text style={[styles.h3, styles.textDark, { marginTop: 16 }]}>Certifications (Optional)</Text>
        <InputRow icon="ribbon" value={certName} onChangeText={setCertName} placeholder="Course Name" />
        <SelectDropdown icon="globe" placeholder="Platform" value={certPlatform} onChange={setCertPlatform} options={platforms} allowFreeText={false} />
        <TouchableOpacity style={[styles.secondaryBtn, { marginTop: 8 }]} onPress={addCert}>
          <Text style={styles.secondaryBtnText}>+ Add Certification</Text>
        </TouchableOpacity>
        {certs.length > 0 && (
          <View style={{ marginTop: 12 }}>
            {certs.map((c, i) => (
              <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f3f4f6', padding: 8, borderRadius: 8, marginBottom: 4 }}>
                <View>
                  <Text style={{ fontWeight: '600', color: '#1f2937' }}>{c.name}</Text>
                  <Text style={{ fontSize: 12, color: '#6b7280' }}>{c.platform}</Text>
                </View>
                <TouchableOpacity onPress={() => removeCert(i)}>
                  <Ionicons name="trash" size={18} color="#ef4444" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
        <TouchableOpacity style={styles.primaryBtn} onPress={submit} disabled={loading}>
          <Text style={styles.primaryBtnText}>{loading ? 'Saving…' : 'Continue'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function InterestsExperienceScreen({ userId, onNext, onUpdate }: { userId: string; onNext: () => void; onUpdate: (data: any) => void }) {
  const [domains, setDomains] = useState<string[]>([]);
  const [careerPref, setCareerPref] = useState('');
  const [achievements, setAchievements] = useState<string[]>([]);
  const [projTitle, setProjTitle] = useState('');
  const [projDomain, setProjDomain] = useState('');
  const [projects, setProjects] = useState<{ title: string; domain: string }[]>([]);
  const [hasInternship, setHasInternship] = useState(false);
  const [internCompany, setInternCompany] = useState('');
  const [internRole, setInternRole] = useState('');
  const [loading, setLoading] = useState(false);

  const domainOptions = ['AI/ML', 'Web', 'Mobile App', 'Data Science', 'Core CS', 'GATE'];
  const careerOptions = ['Job', 'Internship', 'Higher Studies', 'Entrepreneurship'];
  const achieveOptions = ['Hackathons', 'Scholarships', 'Rankings'];

  const addProject = () => {
    if (projTitle && projDomain) {
      setProjects([...projects, { title: projTitle, domain: projDomain }]);
      setProjTitle('');
      setProjDomain('');
    }
  };

  const removeProject = (index: number) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  const submit = async () => {
    if (domains.length === 0 || !careerPref) {
      Alert.alert('Missing fields', 'Please select Interested Domains and Career Preference');
      return;
    }
    onUpdate({
      interestedDomains: domains,
      interestedDomainsText: domains.join(', '),
      careerPreference: careerPref,
      academicAchievements: achievements,
      academicAchievementsText: achievements.join(', '),
      projects,
      projectsText: projects.map((p) => `${p.title} | ${p.domain}`).join(', '),
      internshipExperience: hasInternship ? { company: internCompany, role: internRole } : null
    });
    if (!userId || userId.startsWith('demo-user-id-')) { onNext(); return; }
    setLoading(true);
    try {
      await supabase.from('profiles').update({
        interested_domains: domains,
        career_preference: careerPref,
        academic_achievements: achievements,
        projects,
        internship_experience: hasInternship ? { company: internCompany, role: internRole } : null,
      }).eq('user_id', userId);
      onNext();
    } catch (e: any) {
      onNext();
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={[styles.scrollPad, { paddingBottom: 90 }]}>
      <View style={[styles.card, styles.cardLight, styles.cardShadow]}>
        <Text style={styles.h2}>Interests & Experience</Text>
        <Text style={[styles.h3, styles.textDark, { marginTop: 12 }]}>Interested Domains</Text>
        <MultiSelectDropdown icon="grid" placeholder="Select Domains" selectedValues={domains} onChange={setDomains} options={domainOptions} />
        <Text style={[styles.h3, styles.textDark, { marginTop: 12 }]}>Career Preference</Text>
        <SelectDropdown icon="compass" placeholder="Select Preference" value={careerPref} onChange={setCareerPref} options={careerOptions} allowFreeText={false} />
        <Text style={[styles.h3, styles.textDark, { marginTop: 12 }]}>Academic Achievements</Text>
        <MultiSelectDropdown icon="trophy" placeholder="Select Achievements" selectedValues={achievements} onChange={setAchievements} options={achieveOptions} />
        <Text style={[styles.h3, styles.textDark, { marginTop: 16 }]}>Project Experience</Text>
        <InputRow icon="folder" value={projTitle} onChangeText={setProjTitle} placeholder="Project Title" />
        <SelectDropdown icon="grid" placeholder="Domain" value={projDomain} onChange={setProjDomain} options={domainOptions} />
        <TouchableOpacity style={[styles.secondaryBtn, { marginTop: 8 }]} onPress={addProject}>
          <Text style={styles.secondaryBtnText}>+ Add Project</Text>
        </TouchableOpacity>
        {projects.length > 0 && (
          <View style={{ marginTop: 12 }}>
            {projects.map((p, i) => (
              <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f3f4f6', padding: 8, borderRadius: 8, marginBottom: 4 }}>
                <View>
                  <Text style={{ fontWeight: '600', color: '#1f2937' }}>{p.title}</Text>
                  <Text style={{ fontSize: 12, color: '#6b7280' }}>{p.domain}</Text>
                </View>
                <TouchableOpacity onPress={() => removeProject(i)}>
                  <Ionicons name="trash" size={18} color="#ef4444" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
        <View style={[styles.inputRow, { backgroundColor: 'rgba(243,244,246,1)', borderColor: 'rgba(0,0,0,0.08)', marginTop: 16 }] }>
          <Ionicons name="briefcase" size={18} color={'#2563eb'} style={styles.inputIcon} />
          <Text style={styles.textDark}>Internship Experience</Text>
          <Switch value={hasInternship} onValueChange={setHasInternship} style={{ marginLeft: 'auto' }} />
        </View>
        {hasInternship && (
          <View style={{ marginTop: 8 }}>
            <InputRow icon="business" value={internCompany} onChangeText={setInternCompany} placeholder="Company Name" />
            <InputRow icon="person" value={internRole} onChangeText={setInternRole} placeholder="Role" />
          </View>
        )}
        <TouchableOpacity style={styles.primaryBtn} onPress={submit} disabled={loading}>
          <Text style={styles.primaryBtnText}>{loading ? 'Saving…' : 'Continue'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function SoftSkillsScreen({ userId, onNext, onUpdate }: { userId: string; onNext: () => void; onUpdate: (data: any) => void }) {
  const [comm, setComm] = useState(3);
  const [team, setTeam] = useState(3);
  const [lead, setLead] = useState(3);
  const [prob, setProb] = useState(3);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    onUpdate({
      softSkills: { communication: comm, teamwork: team, leadership: lead, problemSolving: prob }
    });
    if (!userId || userId.startsWith('demo-user-id-')) { onNext(); return; }
    setLoading(true);
    try {
      await supabase.from('profiles').update({
        soft_skills: { communication: comm, teamwork: team, leadership: lead, problem_solving: prob }
      }).eq('user_id', userId);
      onNext();
    } catch (e: any) {
      onNext();
    } finally {
      setLoading(false);
    }
  };

  const renderSlider = (label: string, value: number, onValChange: (v: number) => void) => (
    <View style={{ marginBottom: 16 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
        <Text style={styles.textDark}>{label}</Text>
        <Text style={{ fontWeight: '600', color: '#2563eb' }}>{value}/5</Text>
      </View>
      <Slider
        style={{ width: '100%', height: 40 }}
        minimumValue={1}
        maximumValue={5}
        step={1}
        value={value}
        onValueChange={onValChange}
        minimumTrackTintColor="#2563eb"
        maximumTrackTintColor="#d1d5db"
        thumbTintColor="#2563eb"
      />
    </View>
  );

  return (
    <ScrollView contentContainerStyle={[styles.scrollPad, { paddingBottom: 90 }]}>
      <View style={[styles.card, styles.cardLight, styles.cardShadow]}>
        <Text style={styles.h2}>Soft Skills Self-Assessment</Text>
        <Text style={[styles.textMutedLight, { marginBottom: 16 }]}>Rate yourself on a scale of 1 to 5</Text>
        {renderSlider('Communication Skills', comm, setComm)}
        {renderSlider('Teamwork', team, setTeam)}
        {renderSlider('Leadership', lead, setLead)}
        {renderSlider('Problem Solving', prob, setProb)}
        <TouchableOpacity style={styles.primaryBtn} onPress={submit} disabled={loading}>
          <Text style={styles.primaryBtnText}>{loading ? 'Saving…' : 'Finish'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function CompletionScreen({ onFinish }: { onFinish: () => void }) {
  const scaleAnim = useRef(new Animated.Value(0.6)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const sparkleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scaleAnim, { toValue: 1, duration: 650, easing: Easing.out(Easing.ease), useNativeDriver: true }),
          Animated.timing(glowAnim, { toValue: 1, duration: 650, easing: Easing.out(Easing.ease), useNativeDriver: true })
        ]),
        Animated.parallel([
          Animated.timing(scaleAnim, { toValue: 0.9, duration: 650, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
          Animated.timing(glowAnim, { toValue: 0.6, duration: 650, easing: Easing.inOut(Easing.ease), useNativeDriver: true })
        ])
      ])
    );
    const sparkle = Animated.loop(
      Animated.timing(sparkleAnim, { toValue: 1, duration: 1400, easing: Easing.linear, useNativeDriver: true })
    );
    pulse.start();
    sparkle.start();
    const timer = setTimeout(() => onFinish(), 2200);
    return () => {
      pulse.stop();
      sparkle.stop();
      clearTimeout(timer);
    };
  }, [glowAnim, onFinish, scaleAnim, sparkleAnim]);

  const sparkleRotate = sparkleAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const glowScale = glowAnim.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1.2] });

  return (
    <View style={[styles.container, styles.centered, { backgroundColor: '#fff', padding: 24 }]}>
      <View style={{ width: 160, height: 160, alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
        <Animated.View style={{ position: 'absolute', width: 150, height: 150, borderRadius: 75, backgroundColor: 'rgba(34,197,94,0.12)', transform: [{ scale: glowScale }], opacity: glowAnim }} />
        <Animated.View style={{ position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: '#dcfce7', alignItems: 'center', justifyContent: 'center', transform: [{ scale: scaleAnim }] }}>
          <Ionicons name="checkmark-circle" size={78} color="#16a34a" />
        </Animated.View>
        <Animated.View style={{ position: 'absolute', width: 150, height: 150, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: sparkleRotate }] }}>
          <View style={{ position: 'absolute', top: 6, left: 70, width: 6, height: 6, borderRadius: 3, backgroundColor: '#f59e0b' }} />
          <View style={{ position: 'absolute', bottom: 8, right: 30, width: 8, height: 8, borderRadius: 4, backgroundColor: '#60a5fa' }} />
          <View style={{ position: 'absolute', top: 40, right: 8, width: 5, height: 5, borderRadius: 2.5, backgroundColor: '#34d399' }} />
        </Animated.View>
      </View>
      <Text style={[styles.title, { color: '#111827', textAlign: 'center', marginTop: 8 }]}>Congratulations!</Text>
      <Text style={[styles.textMutedLight, { textAlign: 'center', marginBottom: 32, fontSize: 16 }]}>
        Welcome to EduLinX. Your journey starts now.
      </Text>
      <TouchableOpacity style={[styles.primaryBtn, { width: '100%' }]} onPress={onFinish}>
        <Text style={styles.primaryBtnText}>Go to Student Home</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>('light');
  const [currentGlobalScreen, setCurrentGlobalScreen] = useState<GlobalScreen>('splash');
  const [currentModule, setCurrentModule] = useState<Module>(null);
  const [currentStudentScreen, setCurrentStudentScreen] = useState<StudentScreen>('login');
  const [createScreen, setCreateScreen] = useState<CreateScreen>(null);
  const [createUserId, setCreateUserId] = useState<string>('');
  const [studentUserId, setStudentUserId] = useState<string>('');
  const [studentLoginEmail, setStudentLoginEmail] = useState<string>('');
  
  const [currentAlumniScreen, setCurrentAlumniScreen] = useState<AlumniScreen>('login');
  const [currentIndustryScreen, setCurrentIndustryScreen] = useState<IndustryScreen>('login');
  const [currentInstituteScreen, setCurrentInstituteScreen] = useState<InstituteScreen>('login');
  
  const [alumniUserId, setAlumniUserId] = useState<string>('');
  const [industryUserId, setIndustryUserId] = useState<string>('');
  const [instituteUserId, setInstituteUserId] = useState<string>('');
  const [alumniChatTarget, setAlumniChatTarget] = useState<null | { requestId: string; studentId: string; studentName: string; initialTab?: 'chat' | 'schedule' }>(null);
  const [studentChatTarget, setStudentChatTarget] = useState<null | { requestId: string; mentorId: string; mentorName: string }>(null);

  // Profile Data States
  const [alumniProfile, setAlumniProfile] = useState<any>({});
  const [industryProfile, setIndustryProfile] = useState<any>({});
  const [instituteProfile, setInstituteProfile] = useState<any>({});

  const [studentProfileDraft, setStudentProfileDraft] = useState(createEmptyStudentProfile());
  const currentModuleRef = useRef<Module>(null);
  const createScreenRef = useRef<CreateScreen>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentGlobalScreen === 'splash') setCurrentGlobalScreen('landing');
    }, 1500);
    return () => clearTimeout(timer);
  }, [currentGlobalScreen]);

  useEffect(() => {
    currentModuleRef.current = currentModule;
  }, [currentModule]);

  useEffect(() => {
    createScreenRef.current = createScreen;
  }, [createScreen]);

  const handleModuleSelect = (module: Exclude<Module, null>) => {
    setCurrentModule(module);
    if (module === 'student') setCurrentStudentScreen('login');
    if (module === 'alumni') { setCurrentAlumniScreen('login'); setCreateScreen(null); }
    if (module === 'industry') { setCurrentIndustryScreen('login'); setCreateScreen(null); }
    if (module === 'institute') { setCurrentInstituteScreen('login'); setCreateScreen(null); }
  };

  const resetAppState = () => {
    setCurrentModule(null);
    setCurrentGlobalScreen('module-selection');
    setCurrentStudentScreen('login');
    setCurrentAlumniScreen('login');
    setCurrentIndustryScreen('login');
    setCurrentInstituteScreen('login');
    setCreateScreen(null);
    setCreateUserId('');
    setStudentUserId('');
    setStudentLoginEmail('');
    setAlumniUserId('');
    setIndustryUserId('');
    setInstituteUserId('');
    setAlumniProfile({});
    setIndustryProfile({});
    setInstituteProfile({});
    setStudentProfileDraft(createEmptyStudentProfile());
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.log('signOut failed', e);
    }
    resetAppState();
  };

  const hydrateStudentProfile = async (userId: string, loginEmail: string) => {
    if (!userId || userId.startsWith('demo-user-id-')) return;
    try {
      const { data: authData } = await supabase.auth.getUser();
      const authUserId = authData?.user?.id || userId;
      const authEmail = authData?.user?.email || loginEmail;
      const data = await fetchProfileRecord(authUserId, authEmail || undefined);
      if (!data) {
        if (authUserId && !authUserId.startsWith('demo-user-id-')) {
          await supabase.from('profiles').upsert({ user_id: authUserId, email: authEmail || loginEmail || undefined }, { onConflict: 'user_id' });
          setStudentProfileDraft((prev) => ({ ...prev, loginEmail: authEmail || loginEmail || prev.loginEmail }));
        }
        return;
      }
      const certifications = Array.isArray(data.certifications) ? data.certifications : (data.certifications || []);
      const interestedDomains = Array.isArray(data.interested_domains) ? data.interested_domains : (data.interested_domains || []);
      const academicAchievements = Array.isArray(data.academic_achievements) ? data.academic_achievements : (data.academic_achievements || []);
      const projects = Array.isArray(data.projects) ? data.projects : (data.projects || []);
      const internshipExperience = data.internship_experience || null;
      const softSkills = data.soft_skills || { communication: 3, teamwork: 3, leadership: 3, problemSolving: 3 };
      const certificationsText = certifications.map((c: any) => `${c?.name || ''}${c?.platform ? ` | ${c.platform}` : ''}`.trim()).filter(Boolean).join(', ');
      const interestedDomainsText = interestedDomains.join(', ');
      const academicAchievementsText = academicAchievements.join(', ');
      const projectsText = projects.map((p: any) => `${p?.title || ''}${p?.domain ? ` | ${p.domain}` : ''}`.trim()).filter(Boolean).join(', ');
      setStudentProfileDraft((prev) => ({
        ...prev,
        fullName: data.full_name || prev.fullName,
        phone: data.phone || prev.phone,
        loginEmail: authEmail || prev.loginEmail,
        institute: data.institute_name || prev.institute,
        location: data.location || prev.location,
        department: data.department || prev.department,
        stream: data.interests || prev.stream,
        passoutYear: data.passout_year ? String(data.passout_year) : prev.passoutYear,
        currentlyPursuing: data.currently_pursuing ?? prev.currentlyPursuing,
        currentAcademicYear: data.current_academic_year || prev.currentAcademicYear,
        residentialStatus: data.residential_status || prev.residentialStatus,
        technicalSkills: data.technical_skills || prev.technicalSkills,
        skillLevel: data.skill_level || prev.skillLevel,
        certifications,
        certificationsText,
        interestedDomains,
        interestedDomainsText,
        careerPreference: data.career_preference || prev.careerPreference,
        academicAchievements,
        academicAchievementsText,
        projects,
        projectsText,
        internshipExperience,
        internshipCompany: internshipExperience?.company || prev.internshipCompany,
        internshipRole: internshipExperience?.role || prev.internshipRole,
        softSkills
      }));
    } catch (e) {
      console.log('hydrateStudentProfile failed', e);
      setStudentProfileDraft((prev) => ({ ...prev, loginEmail: loginEmail || prev.loginEmail }));
    }
  };

  useEffect(() => {
    let isMounted = true;
    const applySession = async (session: any) => {
      const user = session?.user;
      if (!user) return;
      const userId = user.id;
      const email = user.email || '';

      const alumniProfileData = await fetchModuleProfileByUserId('alumni_profiles', userId);
      if (!isMounted) return;
      if (alumniProfileData) {
        setCurrentModule('alumni');
        setCurrentAlumniScreen('dashboard');
        setAlumniUserId(userId);
        setAlumniProfile(alumniProfileData);
        setCreateScreen(null);
        setCurrentGlobalScreen('module-selection');
        return;
      }

      const industryProfileData = await fetchModuleProfileByUserId('industry_profiles', userId);
      if (!isMounted) return;
      if (industryProfileData) {
        setCurrentModule('industry');
        setCurrentIndustryScreen('dashboard');
        setIndustryUserId(userId);
        setIndustryProfile(industryProfileData);
        setCreateScreen(null);
        setCurrentGlobalScreen('module-selection');
        return;
      }

      const instituteProfileData = await fetchModuleProfileByUserId('institute_profiles', userId);
      if (!isMounted) return;
      if (instituteProfileData) {
        setCurrentModule('institute');
        setCurrentInstituteScreen('dashboard');
        setInstituteUserId(userId);
        setInstituteProfile(instituteProfileData);
        setCreateScreen(null);
        setCurrentGlobalScreen('module-selection');
        return;
      }

      const pendingCreate = createScreenRef.current === 'alumni-create-account'
        || createScreenRef.current === 'alumni-details'
        || createScreenRef.current === 'industry-create-account'
        || createScreenRef.current === 'industry-details'
        || createScreenRef.current === 'institute-create-account'
        || createScreenRef.current === 'institute-details';

      if (pendingCreate && currentModuleRef.current && currentModuleRef.current !== 'student') {
        setCurrentGlobalScreen('module-selection');
        return;
      }

      setCurrentModule('student');
      setCurrentStudentScreen('dashboard');
      setStudentUserId(userId);
      setStudentLoginEmail(email);
      setCreateScreen(null);
      setCurrentGlobalScreen('module-selection');
      await hydrateStudentProfile(userId, email);
    };

    const restoreSession = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (data?.session) await applySession(data.session);
      } catch (e) {
        console.log('restoreSession failed', e);
      }
    };

    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!isMounted) return;
      if (event === 'SIGNED_OUT') {
        resetAppState();
        return;
      }
      if (session?.user) {
        await applySession(session);
      }
    });

    restoreSession();
    return () => {
      isMounted = false;
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  const navigateStudent = (s: StudentScreen) => setCurrentStudentScreen(s);

  return (
    <SafeAreaView style={[styles.container]}>
      {!currentModule ? (
        <>
          {currentGlobalScreen === 'splash' && <SplashScreen theme={theme} />}
          {currentGlobalScreen === 'landing' && (
            <LandingScreen onContinue={() => setCurrentGlobalScreen('module-selection')} theme={theme} onThemeChange={setTheme} />
          )}
          {currentGlobalScreen === 'module-selection' && (
            <ModuleSelectionScreen onSelectModule={handleModuleSelect} theme={theme} onThemeChange={setTheme} />
          )}
        </>
      ) : currentModule === 'student' ? (
        <>
          {createScreen ? (
            <LinearGradient colors={['#f1f5f9', '#ffffff'] as const} style={styles.container}>
              {createScreen === 'create-account' && (
                <CreateAccountScreen onNext={(uid, email) => { setCreateUserId(uid); setStudentLoginEmail(email); setStudentProfileDraft((prev) => ({ ...prev, loginEmail: email })); setCreateScreen('profile-edu'); }} />
              )}
              {createScreen === 'profile-edu' && (
                <EducationalProfileScreen userId={createUserId} loginEmail={studentLoginEmail} onNext={() => setCreateScreen('skills-certs')} onUpdate={(data) => setStudentProfileDraft((prev) => ({ ...prev, ...data }))} />
              )}
              {createScreen === 'skills-certs' && (
                <SkillsCertificationsScreen userId={createUserId} onNext={() => setCreateScreen('interests-exp')} onUpdate={(data) => setStudentProfileDraft((prev) => ({ ...prev, ...data }))} />
              )}
              {createScreen === 'interests-exp' && (
                <InterestsExperienceScreen userId={createUserId} onNext={() => setCreateScreen('soft-skills')} onUpdate={(data) => setStudentProfileDraft((prev) => ({ ...prev, ...data }))} />
              )}
              {createScreen === 'soft-skills' && (
                <SoftSkillsScreen userId={createUserId} onNext={() => setCreateScreen('completion')} onUpdate={(data) => setStudentProfileDraft((prev) => ({ ...prev, ...data }))} />
              )}
              {createScreen === 'completion' && (
                <CompletionScreen onFinish={() => { setCreateScreen(null); setStudentUserId(createUserId); hydrateStudentProfile(createUserId, studentLoginEmail); setCurrentStudentScreen('dashboard'); }} />
              )}
              {createScreen === 'alumni-create-account' && (
                <AlumniCreateAccountScreen onNext={(uid) => { setCreateUserId(uid); setCreateScreen('alumni-details'); }} />
              )}
              {createScreen === 'alumni-details' && (
                <AlumniDetailsScreen userId={createUserId} onFinish={() => { setCreateScreen(null); /* navigate to alumni dashboard later */ }} />
              )}
              {createScreen === 'industry-create-account' && (
                <IndustryCreateAccountScreen onNext={(uid) => { setCreateUserId(uid); setCreateScreen('industry-details'); }} />
              )}
              {createScreen === 'industry-details' && (
                <IndustryDetailsScreen userId={createUserId} onFinish={() => { setCreateScreen(null); /* navigate to industry dashboard later */ }} />
              )}
              {createScreen === 'institute-create-account' && (
                <InstituteCreateAccountScreen onNext={(uid) => { setCreateUserId(uid); setCreateScreen('institute-details'); }} />
              )}
              {createScreen === 'institute-details' && (
                <InstituteDetailsScreen userId={createUserId} onFinish={() => { setCreateScreen(null); /* navigate to institute dashboard later */ }} />
              )}
            </LinearGradient>
          ) : (
            <>
              {currentStudentScreen === 'login' && (
                <StudentLoginScreen onLogin={(uid, loginEmail) => { setStudentUserId(uid); setStudentLoginEmail(loginEmail); hydrateStudentProfile(uid, loginEmail); setCurrentStudentScreen('dashboard'); }} theme={theme} onThemeChange={setTheme} onCreateAccount={() => setCurrentStudentScreen('signup')} onBack={() => setCurrentModule(null)} />
              )}
              {currentStudentScreen === 'signup' && (
                <StudentSignupScreen theme={theme} onBackToLogin={() => setCurrentStudentScreen('login')} onStartCreateFlow={() => setCreateScreen('create-account')} />
              )}
              {currentStudentScreen === 'dashboard' && (
                <StudentDashboardScreen navigateTo={navigateStudent} theme={theme} userName={studentProfileDraft.fullName} userId={studentUserId} />
              )}
              {currentStudentScreen === 'mentorship' && (
                <StudentMentorshipScreen navigateTo={navigateStudent} theme={theme} userId={studentUserId} />
              )}
              {currentStudentScreen === 'career' && (
                <StudentCareerScreen navigateTo={navigateStudent} theme={theme} />
              )}
              {currentStudentScreen === 'opportunities' && (
                <StudentOpportunitiesScreen navigateTo={navigateStudent} theme={theme} />
              )}
              {currentStudentScreen === 'profile' && (
                <StudentProfileScreen
                  navigateTo={navigateStudent}
                  theme={theme}
                  onLogout={handleLogout}
                  onThemeChange={setTheme}
                  userId={studentUserId}
                  loginEmail={studentLoginEmail}
                  draftProfile={studentProfileDraft}
                  onOpenChat={(target) => { setStudentChatTarget(target); setCurrentStudentScreen('chat'); }}
                />
              )}
              {currentStudentScreen === 'resume' && (
                <StudentResumeScreen navigateTo={navigateStudent} theme={theme} />
              )}
              {currentStudentScreen === 'gamification' && (
                <StudentGamificationScreen navigateTo={navigateStudent} theme={theme} />
              )}
              {currentStudentScreen === 'chat' && studentChatTarget && (
                <MentorshipChatScreen
                  theme={theme}
                  role="student"
                  requestId={studentChatTarget.requestId}
                  mentorId={studentChatTarget.mentorId}
                  mentorName={studentChatTarget.mentorName}
                  studentId={studentUserId}
                  studentName={studentProfileDraft.fullName || 'Student'}
                  onBack={() => { setStudentChatTarget(null); setCurrentStudentScreen('profile'); }}
                />
              )}
            </>
          )}
        </>
      ) : currentModule === 'alumni' ? (
        <>
          {createScreen === 'alumni-create-account' && (
            <AlumniCreateAccountScreen onNext={(uid) => { setCreateUserId(uid); setCreateScreen('alumni-details'); }} onBack={() => { setCreateScreen(null); setCurrentAlumniScreen('login'); }} />
          )}
          {createScreen === 'alumni-details' && (
            <AlumniDetailsScreen userId={createUserId} onFinish={(data) => { setCreateScreen(null); setAlumniUserId(createUserId); setAlumniProfile(data); setCurrentAlumniScreen('dashboard'); }} />
          )}
          {!createScreen && (
            <>
              {currentAlumniScreen === 'login' && (
                <ModuleLoginScreen module="alumni" onLogin={(uid, email, profile) => { setAlumniUserId(uid); setAlumniProfile(profile || {}); setCurrentAlumniScreen('dashboard'); }} theme={theme} onThemeChange={setTheme} onCreateAccount={() => setCreateScreen('alumni-create-account')} onBack={() => setCurrentModule(null)} />
              )}
              {currentAlumniScreen !== 'login' && (
                <>
                  {currentAlumniScreen === 'dashboard' && <AlumniDashboardScreen navigateTo={setCurrentAlumniScreen} theme={theme} />}
                  {currentAlumniScreen === 'mentorship' && <AlumniMentorshipScreen navigateTo={setCurrentAlumniScreen} theme={theme} userId={alumniUserId} />}
                  {currentAlumniScreen === 'students' && (
                    <AlumniStudentsScreen
                      navigateTo={setCurrentAlumniScreen}
                      theme={theme}
                      userId={alumniUserId}
                      onOpenChat={(target) => { setAlumniChatTarget(target); setCurrentAlumniScreen('chat'); }}
                    />
                  )}
                  {currentAlumniScreen === 'referrals' && <AlumniReferralsScreen navigateTo={setCurrentAlumniScreen} theme={theme} />}
                  {currentAlumniScreen === 'profile' && <AlumniProfileScreen navigateTo={setCurrentAlumniScreen} theme={theme} onLogout={handleLogout} profile={alumniProfile} />}
                  {currentAlumniScreen === 'chat' && alumniChatTarget && (
                    <MentorshipChatScreen
                      theme={theme}
                      role="mentor"
                      initialTab={alumniChatTarget.initialTab}
                      requestId={alumniChatTarget.requestId}
                      mentorId={alumniUserId}
                      mentorName={alumniProfile?.full_name || 'Mentor'}
                      studentId={alumniChatTarget.studentId}
                      studentName={alumniChatTarget.studentName}
                      onBack={() => { setAlumniChatTarget(null); setCurrentAlumniScreen('students'); }}
                    />
                  )}
                </>
              )}
            </>
          )}
        </>
      ) : currentModule === 'industry' ? (
        <>
          {createScreen === 'industry-create-account' && (
            <IndustryCreateAccountScreen onNext={(uid) => { setCreateUserId(uid); setCreateScreen('industry-details'); }} onBack={() => { setCreateScreen(null); setCurrentIndustryScreen('login'); }} />
          )}
          {createScreen === 'industry-details' && (
            <IndustryDetailsScreen userId={createUserId} onFinish={(data) => { setCreateScreen(null); setIndustryUserId(createUserId); setIndustryProfile(data); setCurrentIndustryScreen('dashboard'); }} />
          )}
          {!createScreen && (
            <>
              {currentIndustryScreen === 'login' && (
                <ModuleLoginScreen module="industry" onLogin={(uid, email, profile) => { setIndustryUserId(uid); setIndustryProfile(profile || {}); setCurrentIndustryScreen('dashboard'); }} theme={theme} onThemeChange={setTheme} onCreateAccount={() => setCreateScreen('industry-create-account')} onBack={() => setCurrentModule(null)} />
              )}
              {currentIndustryScreen !== 'login' && (
                <>
                  {currentIndustryScreen === 'dashboard' && <IndustryDashboardScreen navigateTo={setCurrentIndustryScreen} theme={theme} />}
                  {currentIndustryScreen === 'opportunities' && <IndustryOpportunitiesScreen navigateTo={setCurrentIndustryScreen} theme={theme} />}
                  {currentIndustryScreen === 'applicants' && <IndustryApplicantsScreen navigateTo={setCurrentIndustryScreen} theme={theme} />}
                  {currentIndustryScreen === 'ai-intelligence' && <IndustryInsightsScreen navigateTo={setCurrentIndustryScreen} theme={theme} />}
                  {currentIndustryScreen === 'settings' && <IndustrySettingsScreen navigateTo={setCurrentIndustryScreen} theme={theme} onLogout={handleLogout} profile={industryProfile} />}
                </>
              )}
            </>
          )}
        </>
      ) : currentModule === 'institute' ? (
        <>
          {createScreen === 'institute-create-account' && (
            <InstituteCreateAccountScreen onNext={(uid) => { setCreateUserId(uid); setCreateScreen('institute-details'); }} onBack={() => { setCreateScreen(null); setCurrentInstituteScreen('login'); }} />
          )}
          {createScreen === 'institute-details' && (
            <InstituteDetailsScreen userId={createUserId} onFinish={(data) => { setCreateScreen(null); setInstituteUserId(createUserId); setInstituteProfile(data); setCurrentInstituteScreen('dashboard'); }} />
          )}
          {!createScreen && (
            <>
              {currentInstituteScreen === 'login' && (
                <ModuleLoginScreen module="institute" onLogin={(uid, email, profile) => { setInstituteUserId(uid); setInstituteProfile(profile || {}); setCurrentInstituteScreen('dashboard'); }} theme={theme} onThemeChange={setTheme} onCreateAccount={() => setCreateScreen('institute-create-account')} onBack={() => setCurrentModule(null)} />
              )}
              {currentInstituteScreen !== 'login' && (
                <>
                  {currentInstituteScreen === 'dashboard' && <InstituteDashboardScreen navigateTo={setCurrentInstituteScreen} theme={theme} />}
                  {currentInstituteScreen === 'user-management' && <InstituteUserManagementScreen navigateTo={setCurrentInstituteScreen} theme={theme} />}
                  {currentInstituteScreen === 'analytics' && <InstituteAnalyticsScreen navigateTo={setCurrentInstituteScreen} theme={theme} />}
                  {currentInstituteScreen === 'outcomes' && <InstituteOutcomesScreen navigateTo={setCurrentInstituteScreen} theme={theme} />}
                  {currentInstituteScreen === 'settings' && <InstituteSettingsScreen navigateTo={setCurrentInstituteScreen} theme={theme} onLogout={handleLogout} profile={instituteProfile} />}
                </>
              )}
            </>
          )}
        </>
      ) : (
        <View style={styles.centered}> 
          <Text>Module not found</Text>
          <TouchableOpacity style={styles.secondaryBtn} onPress={handleLogout}>
            <Text style={styles.secondaryBtnText}>Back</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) + 8 : 0 },
  scrollPad: { padding: 16 },
  textDark: { color: '#1f2937' },
  textLight: { color: '#f5f5f5' },
  textMutedLight: { color: '#6b7280' },
  textMutedDark: { color: '#9ca3af' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  headerCentered: { alignItems: 'center', marginVertical: 16 },
  headerBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, marginVertical: 16 },
  logo: { width: 96, height: 96, borderRadius: 24, marginBottom: 12, alignItems: 'center', justifyContent: 'center' },
  logoSmall: { width: 80, height: 80, borderRadius: 20, marginBottom: 8, alignItems: 'center', justifyContent: 'center' },
  logoTiny: { width: 64, height: 64, borderRadius: 16, marginBottom: 8, alignItems: 'center', justifyContent: 'center' },
  iconWrap: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  card: { borderRadius: 16, padding: 16, marginBottom: 12 },
  cardLight: { backgroundColor: 'rgba(255,255,255,0.9)', borderWidth: 1, borderColor: 'rgba(0,0,0,0.08)' },
  cardDark: { backgroundColor: 'rgba(30,30,50,0.7)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  cardShadow: { elevation: 3, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  title: { fontSize: 32, fontWeight: '600', marginBottom: 4 },
  h1: { fontSize: 24, fontWeight: '600' },
  h2: { fontSize: 20, fontWeight: '600' },
  h3: { fontSize: 16, fontWeight: '600' },
  small: { fontSize: 12 },
  inputRow: { height: 48, borderRadius: 12, borderWidth: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, marginTop: 8 },
  inputIcon: { marginRight: 8 },
  textInput: { flex: 1, color: '#111827' },
  primaryBtn: { height: 48, borderRadius: 12, backgroundColor: '#2563eb', flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  primaryBtnText: { color: '#fff', fontWeight: '600' },
  secondaryBtn: { height: 44, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1, borderColor: '#2563eb', alignItems: 'center', justifyContent: 'center' },
  secondaryBtnText: { color: '#2563eb', fontWeight: '600' },
  linkText: { color: '#2563eb' },
  linkRight: { alignSelf: 'flex-end', marginTop: 8 },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  themeToggle: { alignSelf: 'center', marginTop: 12, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12 },
  notifyBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});

function AlumniBottomNav({ current, navigateTo }: { current: AlumniScreen; navigateTo: (s: AlumniScreen) => void }) {
  const items: { id: AlumniScreen; icon: string; label: string }[] = [
    { id: 'dashboard', icon: 'home', label: 'Home' },
    { id: 'mentorship', icon: 'people', label: 'Mentorship' },
    { id: 'students', icon: 'people-circle', label: 'Students' },
    { id: 'referrals', icon: 'star', label: 'Referrals' },
    { id: 'profile', icon: 'person', label: 'Profile' },
  ];
  return (
    <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e5e7eb', paddingBottom: 25, paddingTop: 5 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10 }}>
        {items.map(it => (
          <TouchableOpacity key={it.id} onPress={() => navigateTo(it.id)} style={{ alignItems: 'center' }}>
            <View style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: current === it.id ? '#7c3aed' : 'transparent', borderWidth: current === it.id ? 0 : 1, borderColor: '#e5e7eb' }}>
              <Ionicons name={it.icon as any} size={20} color={current === it.id ? '#fff' : '#7c3aed'} />
            </View>
            <Text style={{ fontSize: 12, color: current === it.id ? '#7c3aed' : '#6b7280' }}>{it.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function IndustryBottomNav({ current, navigateTo }: { current: IndustryScreen; navigateTo: (s: IndustryScreen) => void }) {
  const items: { id: IndustryScreen; icon: string; label: string }[] = [
    { id: 'dashboard', icon: 'home', label: 'Home' },
    { id: 'opportunities', icon: 'briefcase', label: 'Opportunities' },
    { id: 'applicants', icon: 'people', label: 'Candidates' },
    { id: 'ai-intelligence', icon: 'sparkles', label: 'Insights' },
    { id: 'settings', icon: 'settings', label: 'Settings' },
  ];
  return (
    <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e5e7eb', paddingBottom: 25, paddingTop: 5 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10 }}>
        {items.map(it => (
          <TouchableOpacity key={it.id} onPress={() => navigateTo(it.id)} style={{ alignItems: 'center' }}>
            <View style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: current === it.id ? '#10b981' : 'transparent', borderWidth: current === it.id ? 0 : 1, borderColor: '#e5e7eb' }}>
              <Ionicons name={it.icon as any} size={20} color={current === it.id ? '#fff' : '#10b981'} />
            </View>
            <Text style={{ fontSize: 12, color: current === it.id ? '#10b981' : '#6b7280' }}>{it.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function InstituteBottomNav({ current, navigateTo }: { current: InstituteScreen; navigateTo: (s: InstituteScreen) => void }) {
  const items: { id: InstituteScreen; icon: string; label: string }[] = [
    { id: 'dashboard', icon: 'home', label: 'Home' },
    { id: 'user-management', icon: 'people', label: 'Users' },
    { id: 'analytics', icon: 'analytics', label: 'Analytics' },
    { id: 'outcomes', icon: 'trophy', label: 'Outcomes' },
    { id: 'settings', icon: 'settings', label: 'Settings' },
  ];
  return (
    <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e5e7eb', paddingBottom: 25, paddingTop: 5 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10 }}>
        {items.map(it => (
          <TouchableOpacity key={it.id} onPress={() => navigateTo(it.id)} style={{ alignItems: 'center' }}>
            <View style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: current === it.id ? '#f59e0b' : 'transparent', borderWidth: current === it.id ? 0 : 1, borderColor: '#e5e7eb' }}>
              <Ionicons name={it.icon as any} size={20} color={current === it.id ? '#fff' : '#f59e0b'} />
            </View>
            <Text style={{ fontSize: 12, color: current === it.id ? '#f59e0b' : '#6b7280' }}>{it.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function StudentBottomNav({ current, navigateTo, theme }: { current: StudentScreen; navigateTo: (s: StudentScreen) => void; theme: Theme }) {
  const tc = getStudentTheme(theme);
  const items: { id: StudentScreen; icon: string; label: string }[] = [
    { id: 'dashboard', icon: 'home', label: 'Home' },
    { id: 'mentorship', icon: 'people', label: 'Mentorship' },
    { id: 'career', icon: 'trending-up', label: 'Career' },
    { id: 'opportunities', icon: 'document-text', label: 'Resume' },
    { id: 'profile', icon: 'person', label: 'Profile' }
  ];

  return (
    <View style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: tc.cardBg,
      borderTopWidth: 1,
      paddingBottom: 40,
      paddingTop: 5,
      borderTopColor: tc.cardBorder,
      paddingVertical: 10
    }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
        {items.map((item) => (
          <TouchableOpacity key={item.id} onPress={() => navigateTo(item.id)} style={{ alignItems: 'center' }}>
            {current === item.id ? (
              <LinearGradient colors={tc.gradientBlue} style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name={item.icon as any} size={20} color="#fff" />
              </LinearGradient>
            ) : (
              <View style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: tc.cardBg }}>
                <Ionicons name={item.icon as any} size={20} color={tc.accent} />
              </View>
            )}
            <Text style={{ fontSize: 11, marginTop: 4, color: current === item.id ? tc.accent : tc.textMuted }}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function InputRow({ icon, value, onChangeText, placeholder, secure = false, keyboardType = 'default' }: { icon: string; value: string; onChangeText: (t: string) => void; placeholder: string; secure?: boolean; keyboardType?: any }) {
  const inputBg = 'rgba(243,244,246,1)';
  const inputBorder = 'rgba(0,0,0,0.08)';
  const [isSecure, setIsSecure] = useState(secure);
  return (
    <View style={[styles.inputRow, { backgroundColor: inputBg, borderColor: inputBorder }] }>
      <Ionicons name={icon as any} size={18} color={'#6b7280'} style={styles.inputIcon} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={'#6b7280'}
        secureTextEntry={isSecure}
        keyboardType={keyboardType}
        autoCapitalize={'none'}
        style={styles.textInput}
        value={value}
        onChangeText={onChangeText}
      />
      {secure ? (
        <TouchableOpacity onPress={() => setIsSecure(!isSecure)}>
          <Ionicons name={isSecure ? 'eye-off' : 'eye'} size={18} color={'#6b7280'} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

function StudentDashboardScreen({ navigateTo, theme, userName, userId }: { navigateTo: (s: StudentScreen) => void; theme: Theme; userName: string; userId: string }) {
  const tc = getStudentTheme(theme);
  const [displayName, setDisplayName] = useState(userName || 'Student');
  const [upcomingSessions, setUpcomingSessions] = useState<Array<{ id: string; scheduledAt: string; status: string; mentorId: string }>>([]);
  const careerReadinessScore = 78;
  const [roadmapDomains, setRoadmapDomains] = useState<RoadmapDomain[]>([]);
  const [roadmapLoaded, setRoadmapLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const loadRoadmap = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem('roadmap_progress');
        if (jsonValue) {
          const stored: RoadmapDomain[] = JSON.parse(jsonValue);
          if (isMounted) setRoadmapDomains(stored);
        } else {
          if (isMounted) setRoadmapDomains(ROADMAP_DATA);
        }
      } catch {
        if (isMounted) setRoadmapDomains(ROADMAP_DATA);
      } finally {
        if (isMounted) setRoadmapLoaded(true);
      }
    };
    loadRoadmap();
    return () => { isMounted = false; };
  }, []);

  const currentTracks = roadmapDomains.filter(d => d.status === 'in_progress' || (d.progress ?? 0) > 0);

  const findTopics = (node: RoadmapNode) => {
    let lastCompleted: string | null = null;
    let currentTopic: string | null = null;
    const traverse = (n: RoadmapNode): boolean => {
      if (n.isCompleted) {
        lastCompleted = n.title;
      } else if (!currentTopic && (!n.children || n.children.length === 0)) {
        currentTopic = n.title;
        return true;
      }
      if (n.children) {
        for (const child of n.children) {
          if (traverse(child)) return true;
        }
      }
      return false;
    };
    traverse(node);
    return { lastCompleted, currentTopic };
  };
  const quickStats = [
    { label: 'Skills Completed', value: '12/20', icon: 'ribbon' },
    { label: 'Active Mentors', value: '2', icon: 'people' },
    { label: 'Job Matches', value: '8', icon: 'briefcase' }
  ];
  const aiMentorRecommendations = [
    { name: 'Dr. Sarah Chen', role: 'Senior ML Engineer @ TechCorp', specialty: 'Machine Learning', match: 95, experience: '8+ years' },
    { name: 'Rahul Sharma', role: 'Full Stack Developer @ StartupXYZ', specialty: 'Web Development', match: 89, experience: '5+ years' }
  ];
  const learningTracks = [
    { title: 'Data Structures & Algorithms', progress: 65, level: 'Intermediate' },
    { title: 'Machine Learning Fundamentals', progress: 45, level: 'Beginner' },
    { title: 'Full Stack Development', progress: 80, level: 'Advanced' }
  ];
  const recentOpportunities = [
    { title: 'Software Engineer Intern', company: 'TechCorp Solutions', type: 'Internship', match: 92 },
    { title: 'Junior Data Analyst', company: 'DataFlow Inc', type: 'Full-time', match: 88 }
  ];
  const gamificationStats = {
    points: 1250,
    streak: 7,
    level: 'Rising Star',
    rank: '12th in batch'
  };

  useEffect(() => {
    if (userName) {
      setDisplayName(userName);
      return;
    }
    if (!userId || userId.startsWith('demo-user-id-')) return;
    let isMounted = true;
    const loadName = async () => {
      try {
        const { data } = await supabase.from('profiles').select('full_name').eq('user_id', userId).single();
        if (isMounted && data?.full_name) setDisplayName(data.full_name);
      } catch {
        if (isMounted) setDisplayName('Student');
      }
    };
    loadName();
    return () => { isMounted = false; };
  }, [userName, userId]);

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  };

  const refreshUpcomingSessions = async () => {
    if (!userId || userId.startsWith('demo-user-id-')) {
      setUpcomingSessions([]);
      return;
    }
    const nowIso = new Date().toISOString();
    const { data } = await supabase
      .from('mentorship_sessions')
      .select('id, scheduled_at, status, mentor_id')
      .eq('student_id', userId)
      .gte('scheduled_at', nowIso)
      .order('scheduled_at', { ascending: true })
      .limit(5);

    const mapped = (data ?? []).map((row: any) => ({ id: row.id, scheduledAt: row.scheduled_at, status: row.status, mentorId: row.mentor_id }));
    setUpcomingSessions(mapped);
  };

  useEffect(() => {
    refreshUpcomingSessions();
  }, [userId]);

  useEffect(() => {
    if (!userId || userId.startsWith('demo-user-id-')) return;
    const channel = supabase
      .channel(`student-sessions-${userId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'mentorship_sessions', filter: `student_id=eq.${userId}` },
        () => {
          refreshUpcomingSessions();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId]);

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 110 }}>
        <View style={{ marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <View>
              <Text style={{ fontSize: 28, fontWeight: '600', color: tc.text }} numberOfLines={1} ellipsizeMode="tail">
                Welcome, {displayName || 'Student'}! 👋
              </Text>
              <Text style={{ fontSize: 12, color: tc.textMuted }}>Let's achieve your career goals</Text>
            </View>
            <View style={{ width: 48, height: 48 }}>
              <View style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: tc.cardBg,
                borderWidth: 1,
                borderColor: tc.cardBorder,
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Ionicons name="notifications" size={20} color={tc.accent} />
              </View>
              <LinearGradient colors={['#f44336', '#d32f2f'] as const} style={{
                position: 'absolute',
                top: -4,
                right: -4,
                width: 20,
                height: 20,
                borderRadius: 10,
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 2,
                borderColor: theme === 'dark' ? '#0f172a' : '#f8fafc'
              }}>
                <Text style={{ color: '#fff', fontSize: 10, fontWeight: '600' }}>5</Text>
              </LinearGradient>
            </View>
          </View>

        {roadmapLoaded && currentTracks.length > 0 && (
          <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="scan-circle" size={18} color={tc.accent} />
                <Text style={{ fontSize: 13, color: tc.text, marginLeft: 8 }}>Current Track</Text>
              </View>
              <Text style={{ fontSize: 11, color: tc.accent }} onPress={() => navigateTo('career')}>View All →</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 8 }}>
              {currentTracks.map((track) => {
                const { lastCompleted, currentTopic } = findTopics(track.rootNode);
                return (
                  <TouchableOpacity
                    key={track.id}
                    onPress={() => navigateTo('career')}
                    style={{
                      width: 280,
                      borderRadius: 16,
                      padding: 14,
                      marginRight: 12,
                      borderWidth: 1,
                      borderColor: tc.cardBorder,
                      backgroundColor: tc.cardBg
                    }}
                  >
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Ionicons name={track.icon || 'trending-up' as any} size={20} color={track.color} />
                        <Text style={{ fontSize: 12, color: tc.textMuted, marginLeft: 8 }}>Ongoing</Text>
                      </View>
                      <Ionicons name="arrow-forward-circle-outline" size={20} color={tc.accent} />
                    </View>
                    <Text style={{ fontSize: 16, fontWeight: '700', color: tc.text }} numberOfLines={1}>{track.title}</Text>
                    <View style={{ marginTop: 8, padding: 10, borderRadius: 12, backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.04)' : '#f3f4f6' }}>
                      {lastCompleted && (
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
                          <Ionicons name="checkmark-circle" size={16} color="#4caf50" style={{ marginRight: 6 }} />
                          <Text style={{ fontSize: 12, color: tc.textMuted }}>Done: </Text>
                          <Text style={{ fontSize: 12, color: tc.text, fontWeight: '600', flex: 1 }} numberOfLines={1}>{lastCompleted}</Text>
                        </View>
                      )}
                      {currentTopic && (
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Ionicons name="play-circle" size={16} color={tc.accent} style={{ marginRight: 6 }} />
                          <Text style={{ fontSize: 12, color: tc.textMuted }}>Now: </Text>
                          <Text style={{ fontSize: 12, color: tc.text, fontWeight: '600', flex: 1 }} numberOfLines={1}>{currentTopic}</Text>
                        </View>
                      )}
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
                      <Text style={{ fontSize: 12, color: tc.textMuted }}>{track.completedModules}/{track.totalModules} modules</Text>
                      <Text style={{ fontSize: 12, color: tc.text, fontWeight: '700' }}>{track.progress}%</Text>
                    </View>
                    <View style={{ height: 6, backgroundColor: '#E5E7EB', borderRadius: 3, marginTop: 6, overflow: 'hidden' }}>
                      <View style={{ width: `${track.progress}%`, height: '100%', backgroundColor: track.color }} />
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        )}

          <View style={{ flexDirection: 'row', gap: 10 }}>
            {quickStats.map((stat, idx) => (
              <View key={idx} style={{ flex: 1, backgroundColor: tc.cardBg, borderRadius: 16, padding: 12, borderWidth: 1, borderColor: tc.cardBorder }}>
                <Ionicons name={stat.icon as any} size={16} color={tc.accent} style={{ marginBottom: 6 }} />
                <Text style={{ fontSize: 16, fontWeight: '600', color: tc.accent }}>{stat.value}</Text>
                <Text style={{ fontSize: 10, color: tc.textMuted }}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="calendar" size={18} color={tc.accent} />
              <Text style={{ fontSize: 13, color: tc.text, marginLeft: 8 }}>Upcoming Mentorship Sessions</Text>
            </View>
            <Text style={{ fontSize: 11, color: tc.accent }} onPress={() => navigateTo('mentorship')}>View All →</Text>
          </View>
          {upcomingSessions.length === 0 ? (
            <Text style={{ fontSize: 11, color: tc.textMuted }}>No upcoming sessions.</Text>
          ) : (
            upcomingSessions.map((s) => (
              <View key={s.id} style={{ padding: 12, borderRadius: 14, borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: tc.neutralBg, marginBottom: 10 }}>
                <Text style={{ fontSize: 12, color: tc.text }}>{formatTime(s.scheduledAt)}</Text>
                <Text style={{ fontSize: 10, color: tc.textMuted, marginTop: 4 }}>{String(s.status || 'scheduled').toUpperCase()}</Text>
              </View>
            ))
          )}
        </View>

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="sparkles" size={18} color={tc.accent} />
              <Text style={{ fontSize: 13, color: tc.text, marginLeft: 8 }}>AI Mentor Recommendations</Text>
            </View>
            <Text style={{ fontSize: 11, color: tc.accent }} onPress={() => navigateTo('mentorship')}>View All →</Text>
          </View>
          {aiMentorRecommendations.map((mentor, idx) => (
            <TouchableOpacity key={idx} onPress={() => navigateTo('mentorship')} style={{ backgroundColor: tc.cardBg, borderRadius: 16, padding: 12, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: idx === aiMentorRecommendations.length - 1 ? 0 : 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                <LinearGradient colors={tc.gradientBlue} style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 10 }}>
                  <Text style={{ color: '#fff', fontWeight: '600' }}>{mentor.name.charAt(0)}</Text>
                </LinearGradient>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                    <Text style={{ fontSize: 13, color: tc.text }}>{mentor.name}</Text>
                    <LinearGradient colors={['rgba(33,150,243,0.9)', 'rgba(25,118,210,0.9)'] as const} style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 }}>
                      <Text style={{ color: '#fff', fontSize: 10 }}>{mentor.match}%</Text>
                    </LinearGradient>
                  </View>
                  <Text style={{ fontSize: 11, color: tc.textMuted, marginBottom: 4 }}>{mentor.role}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, backgroundColor: tc.badge.blue, borderWidth: 1, borderColor: tc.cardBorder }}>
                      <Text style={{ fontSize: 10, color: tc.badge.blueText }}>{mentor.specialty}</Text>
                    </View>
                    <Text style={{ fontSize: 10, color: tc.textMuted }}>{mentor.experience}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="book" size={18} color={tc.accent} />
              <Text style={{ fontSize: 13, color: tc.text, marginLeft: 8 }}>Learning & Career Tracks</Text>
            </View>
            <Text style={{ fontSize: 11, color: tc.accent }} onPress={() => navigateTo('career')}>View All →</Text>
          </View>
          {learningTracks.map((track, idx) => (
            <View key={idx} style={{ marginBottom: idx === learningTracks.length - 1 ? 0 : 12 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: tc.text }}>{track.title}</Text>
                  <View style={{ alignSelf: 'flex-start', marginTop: 4, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, backgroundColor: tc.badge.orange, borderWidth: 1, borderColor: tc.cardBorder }}>
                    <Text style={{ fontSize: 10, color: tc.badge.orangeText }}>{track.level}</Text>
                  </View>
                </View>
                <Text style={{ fontSize: 12, color: tc.text }}>{track.progress}%</Text>
              </View>
              <View style={{ height: 6, backgroundColor: tc.neutralBg, borderRadius: 999, overflow: 'hidden' }}>
                <View style={{ width: `${track.progress}%`, height: '100%', backgroundColor: tc.accent }} />
              </View>
            </View>
          ))}
        </View>

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="briefcase" size={18} color={tc.accent} />
              <Text style={{ fontSize: 13, color: tc.text, marginLeft: 8 }}>Top Job Matches</Text>
            </View>
            <Text style={{ fontSize: 11, color: tc.accent }} onPress={() => navigateTo('opportunities')}>View All →</Text>
          </View>
          {recentOpportunities.map((job, idx) => (
            <View key={idx} style={{ padding: 12, borderRadius: 14, borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: tc.neutralBg, marginBottom: idx === recentOpportunities.length - 1 ? 0 : 10 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: tc.text }}>{job.title}</Text>
                  <Text style={{ fontSize: 10, color: tc.textMuted }}>{job.company}</Text>
                </View>
                <LinearGradient colors={['rgba(76,175,80,0.9)', 'rgba(139,195,74,0.9)'] as const} style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 }}>
                  <Text style={{ fontSize: 10, color: '#fff' }}>{job.match}% match</Text>
                </LinearGradient>
              </View>
              <View style={{ alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, backgroundColor: tc.badge.blue, borderWidth: 1, borderColor: tc.cardBorder }}>
                <Text style={{ fontSize: 10, color: tc.badge.blueText }}>{job.type}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Ionicons name="flash" size={18} color={tc.accent} />
            <Text style={{ fontSize: 13, color: tc.text, marginLeft: 8 }}>Your Achievements</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginBottom: 10 }}>
            <View style={{ flex: 1, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: tc.badge.amber }}>
              <Text style={{ fontSize: 20, fontWeight: '600', color: '#ffc107', textAlign: 'center' }}>{gamificationStats.points}</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted, textAlign: 'center' }}>Total Points</Text>
            </View>
            <View style={{ flex: 1, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: tc.badge.green }}>
              <Text style={{ fontSize: 20, fontWeight: '600', color: '#4caf50', textAlign: 'center' }}>{gamificationStats.streak} 🔥</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted, textAlign: 'center' }}>Day Streak</Text>
            </View>
          </View>
          <View style={{ padding: 12, borderRadius: 14, backgroundColor: theme === 'dark' ? 'rgba(33,150,243,0.1)' : 'rgba(33,150,243,0.08)' }}>
            <Text style={{ fontSize: 12, color: tc.text, textAlign: 'center' }}>
              Level: <Text style={{ color: tc.accent, fontWeight: '600' }}>{gamificationStats.level}</Text>
            </Text>
            <Text style={{ fontSize: 10, color: tc.textMuted, textAlign: 'center', marginTop: 4 }}>Rank: {gamificationStats.rank}</Text>
          </View>
        </View>
      </ScrollView>
      <StudentBottomNav current="dashboard" navigateTo={navigateTo} theme={theme} />
    </View>
  );
}

function StudentMentorshipScreen({ navigateTo, theme, userId }: { navigateTo: (s: StudentScreen) => void; theme: Theme; userId: string }) {
  const tc = getStudentTheme(theme);
  const [mentors, setMentors] = useState<Array<{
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
  }>>([]);
  const [requestStatusByMentorId, setRequestStatusByMentorId] = useState<Record<string, 'pending' | 'accepted' | 'rejected'>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [notice, setNotice] = useState<string>('');

  const isDemoUser = !userId || userId.startsWith('demo-user-id-');

  const refreshMentorshipData = async () => {
    setIsLoading(true);
    setNotice('');
    try {
      const { data: mentorRows, error: mentorError } = await supabase
        .from('alumni_profiles')
        .select('user_id, full_name, company, role_title, years_experience, skills, willing_to_mentor');

      if (mentorError) {
        setNotice(mentorError.message);
      }

      const rawMentors = mentorRows ?? [];
      const eligibleMentors = rawMentors.filter((mentor) => mentor.willing_to_mentor);
      const mentorSource = eligibleMentors.length > 0 ? eligibleMentors : rawMentors;

      const mappedMentors = mentorSource
        .filter((mentor) => Boolean(mentor.user_id))
        .map((mentor) => {
          const skills = (mentor.skills ?? '')
            .split(',')
            .map((skill: string) => skill.trim())
            .filter(Boolean);
          const years = mentor.years_experience ?? 0;
          const rating = Math.min(5, 4 + years / 10);
          return {
            id: mentor.user_id,
            name: mentor.full_name ?? 'Alumni Mentor',
            role: mentor.role_title ?? 'Mentor',
            company: mentor.company ?? 'Organization',
            location: 'Remote',
            experience: years ? `${years}+ years` : 'Mentor',
            specialty: skills[0] ?? 'Mentorship',
            rating,
            sessions: years ? years * 6 : 12,
            match: 80,
            aiRecommended: years >= 5
          };
        });

      setMentors(mappedMentors);

      if (!isDemoUser) {
        const { data: requestRows, error: requestError } = await supabase
          .from('mentorship_requests')
          .select('mentor_id, status')
          .eq('student_id', userId);

        if (requestError) {
          setNotice((prev) => (prev ? `${prev}\n${requestError.message}` : requestError.message));
        }

        const nextStatus = (requestRows ?? []).reduce((acc, row) => {
          if (row.mentor_id && row.status) {
            acc[row.mentor_id] = row.status as 'pending' | 'accepted' | 'rejected';
          }
          return acc;
        }, {} as Record<string, 'pending' | 'accepted' | 'rejected'>);

        setRequestStatusByMentorId(nextStatus);
      } else {
        setRequestStatusByMentorId({});
      }
    } catch (e: any) {
      setNotice(e?.message ?? 'Failed to load mentorship data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshMentorshipData();
  }, [userId]);

  useEffect(() => {
    if (isDemoUser) return;
    if (!userId) return;
    const channel = supabase
      .channel(`mentorship-requests-student-${userId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'mentorship_requests', filter: `student_id=eq.${userId}` },
        async (payload: any) => {
          const next = payload?.new;
          if (!next?.mentor_id || !next?.status) return;
          setRequestStatusByMentorId((prev) => ({ ...prev, [next.mentor_id]: next.status }));
          if (next.status === 'accepted') {
            Alert.alert('Mentorship accepted', 'Your mentorship request was accepted.');
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, isDemoUser]);

  const requestMentorship = async (mentorId: string) => {
    if (isDemoUser) {
      Alert.alert('Sign in required', 'Please log in as a student to request mentorship.');
      return;
    }
    try {
      setIsLoading(true);
      const { data: authData } = await supabase.auth.getUser();
      const authEmail = authData?.user?.email || undefined;
      await supabase.from('profiles').upsert({ user_id: userId, email: authEmail }, { onConflict: 'user_id' });
      await supabase.from('student_profiles').upsert({ user_id: userId, login_email: authEmail }, { onConflict: 'user_id' });
      const { data, error } = await supabase
        .from('mentorship_requests')
        .insert({
          student_id: userId,
          mentor_id: mentorId,
          status: 'pending'
        })
        .select('mentor_id, status')
        .single();

      if (error || !data) {
        const isDuplicate = (error as any)?.code === '23505';
        Alert.alert('Request failed', isDuplicate ? 'You already have a pending request for this mentor.' : (error?.message ?? 'Mentorship request failed.'));
        return;
      }

      setRequestStatusByMentorId((prev) => ({ ...prev, [data.mentor_id]: data.status as any }));
      Alert.alert('Request sent', 'Your mentorship request has been sent.');
    } catch (e: any) {
      Alert.alert('Request failed', e?.message ?? 'Mentorship request failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const activeMentors = mentors.filter((mentor) => requestStatusByMentorId[mentor.id] === 'accepted');

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 110 }}>
        <Text style={{ fontSize: 24, fontWeight: '600', color: tc.text, marginBottom: 16 }}>Find a Mentor</Text>

        {notice ? (
          <View style={{ marginBottom: 12, padding: 10, borderRadius: 12, backgroundColor: theme === 'dark' ? 'rgba(239,68,68,0.12)' : 'rgba(239,68,68,0.08)', borderWidth: 1, borderColor: tc.cardBorder }}>
            <Text style={{ fontSize: 11, color: tc.textMuted }}>{notice}</Text>
          </View>
        ) : null}

        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 16 }}>
          <View style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            borderRadius: 12,
            backgroundColor: tc.inputBg,
            borderWidth: 1,
            borderColor: tc.inputBorder,
            paddingHorizontal: 12,
            height: 44
          }}>
            <Ionicons name="search" size={16} color={tc.textMuted} />
            <TextInput placeholder="Search by name, company, skill..." placeholderTextColor={tc.textMuted} style={{ flex: 1, marginLeft: 8, color: tc.text }} />
          </View>
          <TouchableOpacity style={{ width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: tc.cardBg, borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="options" size={20} color={tc.accent} />
          </TouchableOpacity>
        </View>

        <LinearGradient colors={theme === 'dark' ? (['rgba(33,150,243,0.2)', 'rgba(25,118,210,0.1)'] as const) : (['rgba(33,150,243,0.12)', 'rgba(25,118,210,0.06)'] as const)} style={{ padding: 14, borderRadius: 16, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
            <Ionicons name="sparkles" size={18} color={tc.accent} />
            <Text style={{ fontSize: 13, color: tc.text, marginLeft: 8 }}>AI-Powered Recommendations</Text>
          </View>
          <Text style={{ fontSize: 11, color: tc.textMuted }}>
            These mentors are specially matched to your skills and career goals using our AI engine
          </Text>
        </LinearGradient>

        {mentors.map((mentor, idx) => (
          <View key={idx} style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 14, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 }}>
              <LinearGradient colors={tc.gradientBlue} style={{ width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                <Text style={{ color: '#fff', fontSize: 18, fontWeight: '600' }}>{mentor.name.charAt(0)}</Text>
              </LinearGradient>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                  <Text style={{ fontSize: 13, color: tc.text }}>{mentor.name}</Text>
                  {mentor.aiRecommended ? (
                    <LinearGradient colors={['rgba(33,150,243,0.9)', 'rgba(25,118,210,0.9)'] as const} style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 }}>
                      <Text style={{ fontSize: 10, color: '#fff' }}>{mentor.match}%</Text>
                    </LinearGradient>
                  ) : null}
                </View>
                <Text style={{ fontSize: 11, color: tc.textMuted, marginBottom: 6 }}>{mentor.role} at {mentor.company}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Ionicons name="star" size={12} color="#ffc107" />
                    <Text style={{ fontSize: 10, color: tc.textMuted, marginLeft: 4 }}>{mentor.rating}</Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Ionicons name="chatbubble-ellipses" size={12} color={tc.accent} />
                    <Text style={{ fontSize: 10, color: tc.textMuted, marginLeft: 4 }}>{mentor.sessions} sessions</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
              <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, backgroundColor: tc.badge.blue, borderWidth: 1, borderColor: tc.cardBorder }}>
                <Text style={{ fontSize: 10, color: tc.badge.blueText }}>{mentor.specialty}</Text>
              </View>
              <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, backgroundColor: tc.badge.green, borderWidth: 1, borderColor: tc.cardBorder }}>
                <Text style={{ fontSize: 10, color: tc.badge.greenText }}>{mentor.experience}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="location" size={12} color={tc.textMuted} />
                <Text style={{ fontSize: 10, color: tc.textMuted, marginLeft: 4 }}>{mentor.location}</Text>
              </View>
            </View>

            <TouchableOpacity
              disabled={isLoading || requestStatusByMentorId[mentor.id] === 'pending' || requestStatusByMentorId[mentor.id] === 'accepted'}
              onPress={() => requestMentorship(mentor.id)}
              style={{ opacity: isLoading || requestStatusByMentorId[mentor.id] === 'pending' || requestStatusByMentorId[mentor.id] === 'accepted' ? 0.7 : 1 }}
            >
              <LinearGradient colors={tc.gradientBlue} style={{ height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#fff', fontWeight: '600', fontSize: 12 }}>
                  {requestStatusByMentorId[mentor.id] === 'pending'
                    ? 'Request Pending'
                    : requestStatusByMentorId[mentor.id] === 'accepted'
                      ? 'Mentor Accepted'
                      : 'Request Mentorship'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        ))}

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder, marginTop: 6 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Ionicons name="people" size={18} color={tc.accent} />
            <Text style={{ fontSize: 13, color: tc.text, marginLeft: 8 }}>My Active Mentors</Text>
          </View>
          {activeMentors.length === 0 ? (
            <View style={{ padding: 12, borderRadius: 14, borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: tc.neutralBg }}>
              <Text style={{ fontSize: 11, color: tc.textMuted }}>No active mentors yet.</Text>
            </View>
          ) : (
            activeMentors.map((mentor) => (
              <View key={mentor.id} style={{ padding: 12, borderRadius: 14, borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: tc.neutralBg, flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
                <LinearGradient colors={tc.gradientPurple} style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 10 }}>
                  <Text style={{ color: '#fff', fontWeight: '600' }}>{mentor.name.split(' ').slice(0, 2).map((p) => p[0]).join('').toUpperCase()}</Text>
                </LinearGradient>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: tc.text }}>{mentor.name}</Text>
                  <Text style={{ fontSize: 10, color: tc.textMuted }}>{mentor.role} • {mentor.company}</Text>
                </View>
                <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, backgroundColor: tc.badge.green, borderWidth: 1, borderColor: tc.cardBorder }}>
                  <Text style={{ fontSize: 10, color: tc.badge.greenText }}>Active</Text>
                </View>
              </View>
            ))
          )}

          <TouchableOpacity onPress={refreshMentorshipData} disabled={isLoading} style={{ marginTop: 6, alignSelf: 'flex-start', opacity: isLoading ? 0.7 : 1 }}>
            <Text style={{ fontSize: 11, color: tc.accent }}>{isLoading ? 'Refreshing…' : 'Refresh'}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <StudentBottomNav current="mentorship" navigateTo={navigateTo} theme={theme} />
    </View>
  );
}

function StudentCareerScreen({ navigateTo, theme }: { navigateTo: (s: StudentScreen) => void; theme: Theme }) {
  return (
    <RoadmapScreen 
      navigateTo={navigateTo} 
      theme={theme} 
      BottomNavComponent={StudentBottomNav}
    />
  );
}

function StudentOpportunitiesScreen({ navigateTo, theme }: { navigateTo: (s: StudentScreen) => void; theme: Theme }) {
  const tc = getStudentTheme(theme);
  const [activeTab, setActiveTab] = useState<'live' | 'mentorship' | 'growth'>('live');
  const [timelineVersion, setTimelineVersion] = useState(2); // 2 = Current
  const [roadmapSkills, setRoadmapSkills] = useState<{ id: string; name: string; level: string; verified: boolean }[]>([]);
  const [mentorshipComments] = useState([
    { id: 1, section: 'skills', text: 'Consider adding TypeScript to your core stack.', mentor: 'Sarah (Google)', role: 'Senior Dev' },
    { id: 2, section: 'projects', text: 'Quantify the user impact here (e.g., +20% retention).', mentor: 'David (Amazon)', role: 'Product Mgr' }
  ]);

  // Template & Editing State
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showResumePreview, setShowResumePreview] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [isEditingTemplate, setIsEditingTemplate] = useState(false);
  
  // Comprehensive Resume Data
  const [personalInfo, setPersonalInfo] = useState({
    name: 'Student Name',
    email: 'student@university.edu',
    phone: '+1 234 567 8900',
    address: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/student',
    github: 'github.com/student'
  });
  
  const [resumeEducation, setResumeEducation] = useState([
    { id: '1', school: 'University of Technology', degree: 'B.S. Computer Science', year: '2024 - Present' }
  ]);
  
  const [resumeExperience, setResumeExperience] = useState([
    { id: '1', role: 'Software Engineering Intern', company: 'Tech Solutions Inc.', duration: 'Summer 2023', description: 'Developed React Native components and optimized app performance by 20%.' }
  ]);

  const [resumeSkills, setResumeSkills] = useState('React Native, TypeScript, JavaScript, Node.js, Git, UI/UX Design');
  const [resumeAchievements, setResumeAchievements] = useState('1st Place University Hackathon 2023\nDean\'s List: Fall 2022, Spring 2023');
  const [resumeInterests, setResumeInterests] = useState('Open Source Contributing, AI/ML, Hiking, Photography');

  // Project Editing State
  const [editingProject, setEditingProject] = useState<string | null>(null);
  const [projects, setProjects] = useState([
    {
      id: 'p1',
      title: 'EduLinX Mobile App',
      date: 'Jan 2024 - Present',
      description: 'Built a comprehensive career readiness platform using React Native. Implemented dynamic roadmap tracking and resume generation.',
      tech: ['React Native', 'TypeScript']
    }
  ]);

  useEffect(() => {
    const loadRoadmap = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem('roadmap_progress');
        if (jsonValue) {
          const stored: RoadmapDomain[] = JSON.parse(jsonValue);
          const skills: { id: string; name: string; level: string; verified: boolean }[] = [];
          
          stored.forEach(domain => {
            const traverse = (node: RoadmapNode) => {
              if (node.isCompleted) {
                skills.push({ 
                  id: node.id, 
                  name: node.title, 
                  level: 'Intermediate', 
                  verified: true 
                });
              }
              node.children?.forEach(traverse);
            };
            traverse(domain.rootNode);
          });
          
          // Add some mock skills if empty for demo
          if (skills.length === 0) {
            skills.push({ id: 'mock1', name: 'React Native', level: 'Advanced', verified: true });
            skills.push({ id: 'mock2', name: 'TypeScript', level: 'Intermediate', verified: true });
            skills.push({ id: 'mock3', name: 'Node.js', level: 'Intermediate', verified: false });
          }
          
          setRoadmapSkills(skills);
        } else {
           // Default mock if no storage
           setRoadmapSkills([
            { id: 'mock1', name: 'React Native', level: 'Advanced', verified: true },
            { id: 'mock2', name: 'TypeScript', level: 'Intermediate', verified: true },
            { id: 'mock3', name: 'Node.js', level: 'Intermediate', verified: false }
           ]);
        }
      } catch (e) {
        console.error("Failed to load roadmap for resume", e);
      }
    };
    loadRoadmap();
  }, []);

  const ResumeSection = ({ title, children, hasComment }: { title: string; children: React.ReactNode; hasComment?: boolean }) => (
    <View style={{ marginBottom: 20, position: 'relative' }}>
      <Text style={{ fontSize: 18, fontWeight: '600', color: tc.text, marginBottom: 10 }}>{title}</Text>
      <View style={{ backgroundColor: tc.cardBg, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: hasComment && activeTab === 'mentorship' ? '#fbbf24' : tc.cardBorder }}>
        {children}
      </View>
      {hasComment && activeTab === 'mentorship' && (
        <View style={{ position: 'absolute', right: -4, top: -4, backgroundColor: '#fbbf24', width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
           <Ionicons name="chatbubble" size={14} color="#fff" />
        </View>
      )}
    </View>
  );

  const CommentOverlay = ({ section }: { section: string }) => {
    if (activeTab !== 'mentorship') return null;
    const comment = mentorshipComments.find(c => c.section === section);
    if (!comment) return null;
    return (
      <View style={{ marginTop: 8, backgroundColor: 'rgba(251, 191, 36, 0.15)', padding: 12, borderRadius: 12, borderLeftWidth: 3, borderLeftColor: '#fbbf24' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
           <Ionicons name="person-circle" size={16} color="#d97706" />
           <Text style={{ fontSize: 11, fontWeight: '600', color: '#d97706', marginLeft: 4 }}>{comment.mentor} • {comment.role}</Text>
        </View>
        <Text style={{ fontSize: 12, color: tc.text }}>{comment.text}</Text>
      </View>
    );
  };

  const displayedSkills = timelineVersion === 1 ? roadmapSkills.slice(0, 1) : timelineVersion === 3 ? [...roadmapSkills, { id: 'fut1', name: 'System Design', level: 'Advanced', verified: true }] : roadmapSkills;

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 110 }}>
        
        {/* Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
              <Ionicons name="document-text" size={20} color={tc.accent} style={{ marginRight: 8 }} />
              <Text style={{ fontSize: 22, fontWeight: '800', color: tc.text }}>Smart Resume</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#22c55e', marginRight: 6 }} />
              <Text style={{ fontSize: 12, color: tc.textMuted, fontWeight: '500' }}>Live • Verified • Evolving</Text>
            </View>
          </View>
          
          <TouchableOpacity 
            onPress={() => setShowTemplateModal(true)}
            style={{ 
              flexDirection: 'row', alignItems: 'center', 
              backgroundColor: tc.cardBg, paddingHorizontal: 12, paddingVertical: 8, 
              borderRadius: 20, borderWidth: 1, borderColor: tc.accent,
              shadowColor: tc.accent, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2
            }}
          >
            <Ionicons name="create-outline" size={16} color={tc.accent} style={{ marginRight: 6 }} />
            <Text style={{ fontSize: 12, fontWeight: '600', color: tc.accent }}>Edit Resume</Text>
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: 'row', backgroundColor: tc.cardBg, borderRadius: 12, padding: 4, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 20 }}>
           {(['live', 'mentorship', 'growth'] as const).map(tab => (
             <TouchableOpacity 
               key={tab} 
               onPress={() => setActiveTab(tab)}
               style={{ 
                 flex: 1,
                 alignItems: 'center',
                 paddingVertical: 8, 
                 borderRadius: 8, 
                 backgroundColor: activeTab === tab ? tc.accent : 'transparent' 
               }}
             >
               <Text style={{ fontSize: 12, fontWeight: '600', color: activeTab === tab ? '#fff' : tc.textMuted, textTransform: 'capitalize' }}>
                 {tab}
               </Text>
             </TouchableOpacity>
           ))}
        </View>

        {/* Timeline Slider (Growth Tab Only) */}
        {activeTab === 'growth' && (
           <View style={{ marginBottom: 24, padding: 16, backgroundColor: tc.cardBg, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
             <Text style={{ fontSize: 14, fontWeight: '600', color: tc.text, marginBottom: 12 }}>Career Trajectory</Text>
             <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', position: 'relative', paddingHorizontal: 10 }}>
                <View style={{ position: 'absolute', top: 10, left: 10, right: 10, height: 2, backgroundColor: tc.border }} />
                {[1, 2, 3].map(v => (
                  <TouchableOpacity key={v} onPress={() => setTimelineVersion(v)} style={{ alignItems: 'center', zIndex: 1 }}>
                    <View style={{ 
                      width: 20, height: 20, borderRadius: 10, 
                      backgroundColor: timelineVersion === v ? tc.accent : tc.cardBg,
                      borderWidth: 2, borderColor: timelineVersion === v ? tc.accent : tc.textMuted
                    }} />
                    <Text style={{ marginTop: 8, fontSize: 10, color: timelineVersion === v ? tc.text : tc.textMuted }}>
                      {v === 1 ? 'Start' : v === 2 ? 'Now' : 'Goal'}
                    </Text>
                  </TouchableOpacity>
                ))}
             </View>
           </View>
        )}

        {/* Resume Content */}
        <ResumeSection title="Verified Skills" hasComment={true}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {displayedSkills.map(skill => (
              <View key={skill.id} style={{ 
                flexDirection: 'row', alignItems: 'center', 
                backgroundColor: activeTab === 'growth' && timelineVersion === 3 && skill.id.startsWith('fut') ? 'transparent' : tc.inputBg, 
                borderWidth: 1, borderColor: activeTab === 'growth' && timelineVersion === 3 && skill.id.startsWith('fut') ? tc.accent : tc.inputBorder,
                borderStyle: activeTab === 'growth' && timelineVersion === 3 && skill.id.startsWith('fut') ? 'dashed' : 'solid',
                borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6 
              }}>
                <Text style={{ fontSize: 12, color: tc.text, marginRight: 6 }}>{skill.name}</Text>
                {skill.verified && (
                   <View style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', borderRadius: 4, padding: 2 }}>
                     <Ionicons name="checkmark-circle" size={10} color="#22c55e" />
                   </View>
                )}
              </View>
            ))}
          </View>
          <CommentOverlay section="skills" />
        </ResumeSection>

        <ResumeSection title="Projects" hasComment={true}>
          {projects.map((proj) => (
            <View key={proj.id} style={{ marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                 {editingProject === proj.id ? (
                   <TextInput 
                     value={proj.title}
                     onChangeText={(t) => setProjects(prev => prev.map(p => p.id === proj.id ? { ...p, title: t } : p))}
                     style={{ fontSize: 14, fontWeight: '600', color: tc.text, flex: 1, borderBottomWidth: 1, borderBottomColor: tc.accent }}
                   />
                 ) : (
                   <Text style={{ fontSize: 14, fontWeight: '600', color: tc.text }}>{proj.title}</Text>
                 )}
                 
                 <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontSize: 10, color: tc.textMuted, marginRight: 8 }}>{proj.date}</Text>
                    {(activeTab === 'live' || activeTab === 'growth') && (
                      <TouchableOpacity onPress={() => setEditingProject(editingProject === proj.id ? null : proj.id)}>
                        <Ionicons name={editingProject === proj.id ? "checkmark-circle" : "create-outline"} size={16} color={tc.accent} />
                      </TouchableOpacity>
                    )}
                 </View>
              </View>
              
              {editingProject === proj.id ? (
                 <TextInput 
                   value={proj.description}
                   multiline
                   onChangeText={(t) => setProjects(prev => prev.map(p => p.id === proj.id ? { ...p, description: t } : p))}
                   style={{ fontSize: 12, color: tc.textMuted, borderBottomWidth: 1, borderBottomColor: tc.accent, marginBottom: 8 }}
                 />
              ) : (
                <Text style={{ fontSize: 12, color: tc.textMuted, lineHeight: 18 }}>
                  {proj.description}
                </Text>
              )}

              <View style={{ flexDirection: 'row', marginTop: 8, gap: 6 }}>
                 {proj.tech.map((t, i) => (
                   <View key={i} style={{ backgroundColor: i % 2 === 0 ? tc.badge.blue : tc.badge.purple, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>
                     <Text style={{ fontSize: 10, color: i % 2 === 0 ? tc.badge.blueText : tc.badge.purpleText }}>{t}</Text>
                   </View>
                 ))}
              </View>
            </View>
          ))}
          <CommentOverlay section="projects" />
        </ResumeSection>
        
        {/* Recommended Growth Projects */}
        {activeTab === 'growth' && timelineVersion === 3 && (
           <View style={{ marginTop: 20 }}>
             <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
               <Ionicons name="bulb" size={18} color={tc.accent} />
               <Text style={{ fontSize: 14, fontWeight: '600', color: tc.text, marginLeft: 8 }}>Recommended Projects</Text>
             </View>
             
             {[
               { title: 'E-Commerce Microservices', desc: 'Build a scalable backend with Node.js and Docker.', tech: ['Node.js', 'Docker', 'Redis'] },
               { title: 'Real-time Chat App', desc: 'Implement WebSockets for live messaging.', tech: ['Socket.io', 'React'] }
             ].map((rec, idx) => (
               <View key={idx} style={{ backgroundColor: 'rgba(33,150,243,0.05)', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: 'rgba(33,150,243,0.2)', marginBottom: 10, borderStyle: 'dashed' }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                    <Text style={{ fontSize: 13, fontWeight: '600', color: tc.text }}>{rec.title}</Text>
                    <View style={{ backgroundColor: tc.cardBg, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, borderWidth: 1, borderColor: tc.cardBorder }}>
                      <Text style={{ fontSize: 9, color: tc.textMuted }}>+Growth</Text>
                    </View>
                  </View>
                  <Text style={{ fontSize: 11, color: tc.textMuted, marginBottom: 8 }}>{rec.desc}</Text>
                  <View style={{ flexDirection: 'row', gap: 6 }}>
                     {rec.tech.map((t, i) => (
                       <View key={i} style={{ backgroundColor: tc.inputBg, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>
                         <Text style={{ fontSize: 9, color: tc.text }}>{t}</Text>
                       </View>
                     ))}
                  </View>
               </View>
             ))}
           </View>
        )}

      </ScrollView>

      {/* Template Selection Modal */}
      <Modal visible={showTemplateModal} transparent animationType="slide" onRequestClose={() => setShowTemplateModal(false)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: tc.cardBg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, height: '90%' }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: tc.text }}>Resume Builder</Text>
              <TouchableOpacity onPress={() => setShowTemplateModal(false)}>
                <Ionicons name="close-circle" size={24} color={tc.textMuted} />
              </TouchableOpacity>
            </View>
            
            <Text style={{ fontSize: 14, fontWeight: '600', color: tc.textMuted, marginBottom: 10 }}>1. Choose Template</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20, flexGrow: 0 }}>
              {[
                { id: 'modern', name: 'Modern', color: '#3b82f6' },
                { id: 'classic', name: 'Classic', color: '#64748b' },
                { id: 'creative', name: 'Creative', color: '#ec4899' },
                { id: 'tech', name: 'Tech', color: '#10b981' },
                { id: 'minimal', name: 'Minimal', color: '#0f172a' },
                { id: 'executive', name: 'Executive', color: '#f59e0b' }
              ].map(tmpl => (
                <TouchableOpacity 
                  key={tmpl.id} 
                  onPress={() => { setSelectedTemplate(tmpl.id); setIsEditingTemplate(true); }}
                  style={{ marginRight: 16, width: 100, height: 140, borderRadius: 12, borderWidth: 2, borderColor: selectedTemplate === tmpl.id ? tc.accent : tc.cardBorder, padding: 8, backgroundColor: tc.inputBg }}
                >
                  <View style={{ flex: 1, backgroundColor: '#fff', borderRadius: 6, marginBottom: 6, overflow: 'hidden', borderWidth: 1, borderColor: '#e2e8f0' }}>
                     <View style={{ height: 20, backgroundColor: tmpl.color }} />
                     <View style={{ padding: 4 }}>
                       <View style={{ height: 4, width: '60%', backgroundColor: '#e2e8f0', marginBottom: 2 }} />
                       <View style={{ height: 2, width: '90%', backgroundColor: '#f1f5f9', marginBottom: 2 }} />
                       <View style={{ height: 2, width: '80%', backgroundColor: '#f1f5f9' }} />
                     </View>
                  </View>
                  <Text style={{ fontSize: 11, fontWeight: '600', color: tc.text, textAlign: 'center' }}>{tmpl.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {isEditingTemplate && (
              <ScrollView style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: tc.textMuted, marginBottom: 12 }}>2. Edit Details</Text>
                
                <View style={{ marginBottom: 20 }}>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: tc.text, marginBottom: 8 }}>Personal Info</Text>
                  <View style={{ gap: 10 }}>
                    <TextInput value={personalInfo.name} onChangeText={t => setPersonalInfo(p => ({...p, name: t}))} placeholder="Full Name" placeholderTextColor={tc.textMuted} style={{ backgroundColor: tc.inputBg, borderRadius: 12, padding: 12, color: tc.text }} />
                    <TextInput value={personalInfo.email} onChangeText={t => setPersonalInfo(p => ({...p, email: t}))} placeholder="Email" placeholderTextColor={tc.textMuted} style={{ backgroundColor: tc.inputBg, borderRadius: 12, padding: 12, color: tc.text }} />
                    <TextInput value={personalInfo.phone} onChangeText={t => setPersonalInfo(p => ({...p, phone: t}))} placeholder="Phone" placeholderTextColor={tc.textMuted} style={{ backgroundColor: tc.inputBg, borderRadius: 12, padding: 12, color: tc.text }} />
                    <TextInput value={personalInfo.linkedin} onChangeText={t => setPersonalInfo(p => ({...p, linkedin: t}))} placeholder="LinkedIn URL" placeholderTextColor={tc.textMuted} style={{ backgroundColor: tc.inputBg, borderRadius: 12, padding: 12, color: tc.text }} />
                    <TextInput value={personalInfo.github} onChangeText={t => setPersonalInfo(p => ({...p, github: t}))} placeholder="GitHub/Portfolio URL" placeholderTextColor={tc.textMuted} style={{ backgroundColor: tc.inputBg, borderRadius: 12, padding: 12, color: tc.text }} />
                  </View>
                </View>

                <View style={{ marginBottom: 20 }}>
                   <Text style={{ fontSize: 14, fontWeight: '600', color: tc.text, marginBottom: 8 }}>Education</Text>
                   {resumeEducation.map((edu, i) => (
                     <View key={edu.id} style={{ marginBottom: 10, padding: 10, backgroundColor: tc.inputBg, borderRadius: 8 }}>
                       <TextInput value={edu.school} onChangeText={t => setResumeEducation(prev => prev.map((e, idx) => idx === i ? {...e, school: t} : e))} placeholder="School" placeholderTextColor={tc.textMuted} style={{ backgroundColor: tc.cardBg, borderRadius: 8, padding: 10, color: tc.text, marginBottom: 8, borderWidth: 1, borderColor: tc.cardBorder }} />
                       <TextInput value={edu.degree} onChangeText={t => setResumeEducation(prev => prev.map((e, idx) => idx === i ? {...e, degree: t} : e))} placeholder="Degree" placeholderTextColor={tc.textMuted} style={{ backgroundColor: tc.cardBg, borderRadius: 8, padding: 10, color: tc.text, marginBottom: 8, borderWidth: 1, borderColor: tc.cardBorder }} />
                       <TextInput value={edu.year} onChangeText={t => setResumeEducation(prev => prev.map((e, idx) => idx === i ? {...e, year: t} : e))} placeholder="Year" placeholderTextColor={tc.textMuted} style={{ backgroundColor: tc.cardBg, borderRadius: 8, padding: 10, color: tc.text, borderWidth: 1, borderColor: tc.cardBorder }} />
                     </View>
                   ))}
                </View>

                <View style={{ marginBottom: 20 }}>
                   <Text style={{ fontSize: 14, fontWeight: '600', color: tc.text, marginBottom: 8 }}>Skills</Text>
                   <TextInput value={resumeSkills} onChangeText={setResumeSkills} multiline placeholder="List your skills..." placeholderTextColor={tc.textMuted} style={{ backgroundColor: tc.inputBg, borderRadius: 12, padding: 12, color: tc.text, height: 80, textAlignVertical: 'top' }} />
                </View>

                <View style={{ marginBottom: 20 }}>
                   <Text style={{ fontSize: 14, fontWeight: '600', color: tc.text, marginBottom: 8 }}>Achievements</Text>
                   <TextInput value={resumeAchievements} onChangeText={setResumeAchievements} multiline placeholder="List your achievements..." placeholderTextColor={tc.textMuted} style={{ backgroundColor: tc.inputBg, borderRadius: 12, padding: 12, color: tc.text, height: 80, textAlignVertical: 'top' }} />
                </View>

                <TouchableOpacity 
                  onPress={() => { setShowTemplateModal(false); setShowResumePreview(true); }}
                  style={{ marginTop: 10, marginBottom: 40, backgroundColor: tc.accent, borderRadius: 12, padding: 16, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' }}
                >
                   <Ionicons name="document-text" size={20} color="#fff" style={{ marginRight: 8 }} />
                   <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16 }}>Generate & Preview</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      {/* Full Screen Resume Preview Modal */}
      <Modal visible={showResumePreview} animationType="slide" onRequestClose={() => setShowResumePreview(false)}>
        <View style={{ flex: 1, backgroundColor: '#f1f5f9' }}>
          {/* Preview Header */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e2e8f0', paddingTop: Platform.OS === 'ios' ? 50 : 16 }}>
             <TouchableOpacity onPress={() => setShowResumePreview(false)} style={{ padding: 8 }}>
               <Ionicons name="close" size={24} color="#64748b" />
             </TouchableOpacity>
             <Text style={{ fontSize: 16, fontWeight: '600', color: '#0f172a' }}>{selectedTemplate ? selectedTemplate.charAt(0).toUpperCase() + selectedTemplate.slice(1) : 'Modern'} Preview</Text>
             <TouchableOpacity onPress={() => { alert('Resume Downloaded!'); setShowResumePreview(false); }} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: tc.accent, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 }}>
               <Ionicons name="download-outline" size={18} color="#fff" style={{ marginRight: 4 }} />
               <Text style={{ color: '#fff', fontWeight: '600', fontSize: 12 }}>Download</Text>
             </TouchableOpacity>
          </View>

          {/* Resume Paper View */}
          <ScrollView contentContainerStyle={{ padding: 20, alignItems: 'center' }}>
            <View style={{ width: '100%', maxWidth: 500, minHeight: 700, backgroundColor: '#fff', borderRadius: 0, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 5, padding: 30 }}>
              
              {/* Header Section */}
              <View style={{ borderBottomWidth: 2, borderBottomColor: selectedTemplate === 'creative' ? '#ec4899' : '#0f172a', paddingBottom: 20, marginBottom: 20 }}>
                <Text style={{ fontSize: 28, fontWeight: '800', color: '#0f172a', textTransform: 'uppercase', letterSpacing: 1 }}>{personalInfo.name}</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 8 }}>
                  <Text style={{ fontSize: 12, color: '#64748b' }}>{personalInfo.email}</Text>
                  <Text style={{ fontSize: 12, color: '#64748b' }}>•</Text>
                  <Text style={{ fontSize: 12, color: '#64748b' }}>{personalInfo.phone}</Text>
                  <Text style={{ fontSize: 12, color: '#64748b' }}>•</Text>
                  <Text style={{ fontSize: 12, color: '#64748b' }}>{personalInfo.address}</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 12, marginTop: 4 }}>
                  <Text style={{ fontSize: 12, color: '#3b82f6' }}>{personalInfo.linkedin}</Text>
                  <Text style={{ fontSize: 12, color: '#3b82f6' }}>{personalInfo.github}</Text>
                </View>
              </View>

              {/* Education */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#0f172a', marginBottom: 8, textTransform: 'uppercase' }}>Education</Text>
                {resumeEducation.map((edu, i) => (
                  <View key={i} style={{ marginBottom: 8 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                      <Text style={{ fontSize: 14, fontWeight: '600', color: '#334155' }}>{edu.school}</Text>
                      <Text style={{ fontSize: 12, fontWeight: '600', color: '#334155' }}>{edu.year}</Text>
                    </View>
                    <Text style={{ fontSize: 13, color: '#64748b' }}>{edu.degree}</Text>
                  </View>
                ))}
              </View>

              {/* Experience */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#0f172a', marginBottom: 8, textTransform: 'uppercase' }}>Experience</Text>
                {resumeExperience.map((exp, i) => (
                  <View key={i} style={{ marginBottom: 12 }}>
                     <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text style={{ fontSize: 14, fontWeight: '600', color: '#334155' }}>{exp.company}</Text>
                        <Text style={{ fontSize: 12, fontWeight: '600', color: '#334155' }}>{exp.duration}</Text>
                     </View>
                     <Text style={{ fontSize: 13, fontStyle: 'italic', color: '#475569', marginBottom: 2 }}>{exp.role}</Text>
                     <Text style={{ fontSize: 12, color: '#64748b', lineHeight: 18 }}>• {exp.description}</Text>
                  </View>
                ))}
              </View>

              {/* Skills */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#0f172a', marginBottom: 8, textTransform: 'uppercase' }}>Technical Skills</Text>
                <Text style={{ fontSize: 13, color: '#64748b', lineHeight: 20 }}>{resumeSkills}</Text>
              </View>

               {/* Projects */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#0f172a', marginBottom: 8, textTransform: 'uppercase' }}>Key Projects</Text>
                {projects.map((proj, i) => (
                  <View key={i} style={{ marginBottom: 10 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                       <Text style={{ fontSize: 13, fontWeight: '600', color: '#334155' }}>{proj.title}</Text>
                       <Text style={{ fontSize: 11, color: '#64748b' }}>{proj.date}</Text>
                    </View>
                    <Text style={{ fontSize: 12, color: '#64748b' }}>{proj.description}</Text>
                  </View>
                ))}
              </View>

              {/* Achievements */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#0f172a', marginBottom: 8, textTransform: 'uppercase' }}>Achievements</Text>
                <Text style={{ fontSize: 13, color: '#64748b', lineHeight: 20 }}>{resumeAchievements}</Text>
              </View>

            </View>
          </ScrollView>
        </View>
      </Modal>

      <StudentBottomNav current="opportunities" navigateTo={navigateTo} theme={theme} />
    </View>
  );
}

function StudentProfileScreen({ navigateTo, theme, onLogout, onThemeChange, userId, loginEmail, draftProfile, onOpenChat }: { navigateTo: (s: StudentScreen) => void; theme: Theme; onLogout?: () => void; onThemeChange?: (t: Theme) => void; userId: string; loginEmail: string; draftProfile: any; onOpenChat?: (t: { requestId: string; mentorId: string; mentorName: string }) => void }) {
  const tc = getStudentTheme(theme);
  const textScale = 1.2;
  const cardScale = 1.15;
  const scaleText = (size: number) => Math.round(size * textScale);
  const scaleCard = (size: number) => Math.round(size * cardScale);
  const [isEditing, setIsEditing] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<StudentProfileState>(() => ({
    ...draftProfile,
    loginEmail: loginEmail || draftProfile?.loginEmail || ''
  }));
  const [draft, setDraft] = useState<StudentProfileState>(profile);
  const [pendingMentorshipCount, setPendingMentorshipCount] = useState(0);
  const [acceptedMentorships, setAcceptedMentorships] = useState<Array<{ requestId: string; mentorId: string; mentorName: string; mentorCompany: string | null; mentorRole: string | null }>>([]);
  const [mentorshipNotice, setMentorshipNotice] = useState('');
  const acceptedAlertedRef = useRef<Record<string, true>>({});
  const isDemoUser = !userId || userId.startsWith('demo-user-id-');

  const refreshMentorshipSummary = async () => {
    if (isDemoUser) {
      setPendingMentorshipCount(0);
      setAcceptedMentorships([]);
      setMentorshipNotice('');
      return;
    }
    try {
      setMentorshipNotice('');
      const { count: pendingCount, error: pendingError } = await supabase
        .from('mentorship_requests')
        .select('id', { count: 'exact', head: true })
        .eq('student_id', userId)
        .eq('status', 'pending');

      if (pendingError) {
        setMentorshipNotice(pendingError.message);
      } else {
        setPendingMentorshipCount(pendingCount ?? 0);
      }

      const { data: acceptedRows, error: acceptedError } = await supabase
        .from('mentorship_requests')
        .select('id, mentor_id, mentor:alumni_profiles!mentorship_requests_mentor_id_fkey(full_name, company, role_title)')
        .eq('student_id', userId)
        .eq('status', 'accepted')
        .order('updated_at', { ascending: false });

      if (acceptedError) {
        setMentorshipNotice((prev) => (prev ? `${prev}\n${acceptedError.message}` : acceptedError.message));
        setAcceptedMentorships([]);
      } else {
        const mapped = (acceptedRows ?? []).map((row: any) => {
          const mentor = Array.isArray(row.mentor) ? row.mentor[0] : row.mentor;
          return {
            requestId: row.id,
            mentorId: row.mentor_id,
            mentorName: mentor?.full_name ?? 'Mentor',
            mentorCompany: mentor?.company ?? null,
            mentorRole: mentor?.role_title ?? null
          };
        });
        setAcceptedMentorships(mapped);
      }
    } catch (e: any) {
      setMentorshipNotice(e?.message ?? 'Failed to load mentorship updates');
    }
  };

  useEffect(() => {
    if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
      UIManager.setLayoutAnimationEnabledExperimental(true);
    }
    const loadProfile = async () => {
      setLoading(true);
      try {
        const { data: authData } = await supabase.auth.getUser();
        const authUserId = authData?.user?.id || userId;
        const authEmail = authData?.user?.email || loginEmail || draftProfile?.loginEmail || '';
        const baseProfile = { ...draftProfile, loginEmail: authEmail };
        if (!userId || userId.startsWith('demo-user-id-')) {
          setProfile(baseProfile);
          setDraft(baseProfile);
          return;
        }
        const data = await fetchProfileRecord(authUserId, authEmail || undefined);
        if (data) {
          const fieldsOfInterest = Array.isArray(data.interested_domains) ? data.interested_domains.join(', ') : (data.interested_domains || '');
          const certifications = Array.isArray(data.certifications) ? data.certifications : (data.certifications || []);
          const interestedDomains = Array.isArray(data.interested_domains) ? data.interested_domains : (data.interested_domains || []);
          const academicAchievements = Array.isArray(data.academic_achievements) ? data.academic_achievements : (data.academic_achievements || []);
          const projects = Array.isArray(data.projects) ? data.projects : (data.projects || []);
          const internshipExperience = data.internship_experience || null;
          const softSkills = data.soft_skills || baseProfile.softSkills;
          const certificationsText = certifications.map((c: any) => `${c?.name || ''}${c?.platform ? ` | ${c.platform}` : ''}`.trim()).filter(Boolean).join(', ');
          const interestedDomainsText = interestedDomains.join(', ');
          const academicAchievementsText = academicAchievements.join(', ');
          const projectsText = projects.map((p: any) => `${p?.title || ''}${p?.domain ? ` | ${p.domain}` : ''}`.trim()).filter(Boolean).join(', ');
          const nextProfile = {
            ...baseProfile,
            fullName: data.full_name || baseProfile.fullName,
            phone: data.phone || baseProfile.phone,
            loginEmail: authEmail || baseProfile.loginEmail,
            institute: data.institute_name || baseProfile.institute,
            location: data.location || baseProfile.location,
            department: data.department || baseProfile.department,
            stream: data.interests || baseProfile.stream,
            passoutYear: data.passout_year ? String(data.passout_year) : baseProfile.passoutYear,
            technicalSkills: data.technical_skills || baseProfile.technicalSkills,
            skillLevel: data.skill_level || baseProfile.skillLevel,
            certifications,
            certificationsText,
            interestedDomains,
            interestedDomainsText,
            fieldsOfInterest,
            careerPreference: data.career_preference || baseProfile.careerPreference,
            academicAchievements,
            academicAchievementsText,
            projects,
            projectsText,
            internshipExperience,
            internshipCompany: internshipExperience?.company || baseProfile.internshipCompany,
            internshipRole: internshipExperience?.role || baseProfile.internshipRole,
            softSkills,
            currentlyPursuing: data.currently_pursuing ?? baseProfile.currentlyPursuing,
            currentAcademicYear: data.current_academic_year || baseProfile.currentAcademicYear,
            residentialStatus: data.residential_status || baseProfile.residentialStatus
          };
          setProfile(nextProfile);
          setDraft(nextProfile);
        }
      } catch (e) {
        console.log('Profile load failed', e);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [userId, loginEmail, draftProfile]);

  useEffect(() => {
    refreshMentorshipSummary();
  }, [userId]);

  useEffect(() => {
    if (isDemoUser) return;
    if (!userId) return;
    const channel = supabase
      .channel(`mentorship-requests-student-profile-${userId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'mentorship_requests', filter: `student_id=eq.${userId}` },
        (payload: any) => {
          const next = payload?.new;
          if (next?.id && next?.status === 'accepted' && !acceptedAlertedRef.current[next.id]) {
            acceptedAlertedRef.current[next.id] = true;
            Alert.alert('Mentorship accepted', 'Your mentor accepted your request. Check Profile → Mentorship.');
          }
          refreshMentorshipSummary();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, isDemoUser]);

  useEffect(() => {
    if (!loginEmail) return;
    setProfile((prev: StudentProfileState) => {
      if (prev.loginEmail === loginEmail) return prev;
      return { ...prev, loginEmail };
    });
    setDraft((prev: StudentProfileState) => {
      if (prev.loginEmail === loginEmail) return prev;
      return { ...prev, loginEmail };
    });
  }, [loginEmail]);

  const toggleEdit = (next: boolean) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsEditing(next);
    if (!next) setDraft(profile);
  };

  const handleSave = async () => {
    if (!draft.fullName || !draft.institute || !draft.location || !draft.currentAcademicYear || !draft.residentialStatus) {
      Alert.alert('Missing fields', 'Please fill all required profile fields');
      return;
    }
    const parseList = (text: string) => text.split(',').map(s => s.trim()).filter(Boolean);
    const interestedDomainsSource = draft.interestedDomainsText || (draft.interestedDomains || []).join(', ');
    const interestedDomains = parseList(interestedDomainsSource);
    const certificationsSource = draft.certificationsText || (draft.certifications || []).map((c: any) => `${c?.name || ''}${c?.platform ? ` | ${c.platform}` : ''}`.trim()).filter(Boolean).join(', ');
    const certifications = parseList(certificationsSource).map((item) => {
      let name = item;
      let platform = '';
      if (item.includes('|')) {
        const parts = item.split('|');
        name = parts[0] || '';
        platform = parts.slice(1).join('|');
      } else if (item.includes('-')) {
        const parts = item.split('-');
        name = parts[0] || '';
        platform = parts.slice(1).join('-');
      }
      return { name: name.trim(), platform: platform.trim() };
    }).filter((c) => c.name);
    const achievementsSource = draft.academicAchievementsText || (draft.academicAchievements || []).join(', ');
    const academicAchievements = parseList(achievementsSource);
    const projectsSource = draft.projectsText || (draft.projects || []).map((p: any) => `${p?.title || ''}${p?.domain ? ` | ${p.domain}` : ''}`.trim()).filter(Boolean).join(', ');
    const projects = parseList(projectsSource).map((item) => {
      let title = item;
      let domain = '';
      if (item.includes('|')) {
        const parts = item.split('|');
        title = parts[0] || '';
        domain = parts.slice(1).join('|');
      } else if (item.includes('-')) {
        const parts = item.split('-');
        title = parts[0] || '';
        domain = parts.slice(1).join('-');
      }
      return { title: title.trim(), domain: domain.trim() };
    }).filter((p) => p.title);
    const internshipExperience = draft.internshipCompany || draft.internshipRole ? { company: draft.internshipCompany || '', role: draft.internshipRole || '' } : null;
    const nextProfile = {
      ...draft,
      certifications,
      certificationsText: certificationsSource,
      interestedDomains,
      interestedDomainsText: interestedDomainsSource,
      academicAchievements,
      academicAchievementsText: achievementsSource,
      projects,
      projectsText: projectsSource,
      internshipExperience
    };
    if (!userId || userId.startsWith('demo-user-id-')) {
      setProfile(nextProfile);
      setDraft(nextProfile);
      setIsEditing(false);
      return;
    }
    setLoading(true);
    try {
      const payload = {
        full_name: nextProfile.fullName,
        phone: nextProfile.phone,
        email: nextProfile.loginEmail || undefined,
        institute_name: nextProfile.institute,
        location: nextProfile.location,
        department: nextProfile.department,
        interests: nextProfile.stream || null,
        passout_year: nextProfile.passoutYear ? parseInt(nextProfile.passoutYear, 10) : null,
        technical_skills: nextProfile.technicalSkills,
        skill_level: nextProfile.skillLevel,
        certifications: nextProfile.certifications,
        interested_domains: nextProfile.interestedDomains,
        career_preference: nextProfile.careerPreference,
        academic_achievements: nextProfile.academicAchievements,
        projects: nextProfile.projects,
        internship_experience: nextProfile.internshipExperience,
        soft_skills: nextProfile.softSkills,
        currently_pursuing: nextProfile.currentlyPursuing,
        current_academic_year: nextProfile.currentAcademicYear,
        residential_status: nextProfile.residentialStatus
      };
      const { error } = await supabase.from('profiles').update(payload).eq('user_id', userId);
      if (error) {
        const fallbackPayload = { ...payload, current_academic_year: undefined, residential_status: undefined };
        await supabase.from('profiles').update(fallbackPayload).eq('user_id', userId);
      }
      setProfile(nextProfile);
      setDraft(nextProfile);
      setIsEditing(false);
    } catch (e: any) {
      setProfile(nextProfile);
      setDraft(nextProfile);
      setIsEditing(false);
    } finally {
      setLoading(false);
    }
  };

  const ProfileField = ({ icon, label, value, onChangeText }: { icon: string; label: string; value: string; onChangeText: (t: string) => void }) => (
    <View style={{ marginBottom: scaleCard(10) }}>
      <Text style={{ fontSize: scaleText(11), color: tc.textMuted, marginBottom: scaleCard(6) }}>{label}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Ionicons name={icon as any} size={16} color={tc.accent} />
        {isEditing ? (
          <TextInput
            value={value}
            onChangeText={onChangeText}
            style={{ marginLeft: scaleCard(10), flex: 1, borderWidth: 1, borderColor: tc.inputBorder, backgroundColor: tc.inputBg, borderRadius: scaleCard(10), paddingHorizontal: scaleCard(10), height: scaleCard(36), color: tc.text, fontSize: scaleText(12) }}
          />
        ) : (
          <Text style={{ marginLeft: scaleCard(10), fontSize: scaleText(12), color: tc.text }} numberOfLines={2} ellipsizeMode="tail">{value || '-'}</Text>
        )}
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 110 }}>
        <View style={{ alignSelf: 'flex-end', width: '96%', maxWidth: 414 }}>
          <View style={{ backgroundColor: tc.cardBg, borderRadius: scaleCard(20), padding: scaleCard(16), borderWidth: 1, borderColor: tc.cardBorder, marginBottom: scaleCard(16) }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: scaleCard(16) }}>
              <Text style={{ fontSize: scaleText(18), fontWeight: '600', color: tc.text }}>Profile</Text>
              {isEditing ? (
                <View style={{ flexDirection: 'row', gap: scaleCard(8) }}>
                  <TouchableOpacity onPress={() => handleSave()} disabled={loading}>
                    <LinearGradient colors={tc.gradientBlue} style={{ height: scaleCard(32), borderRadius: scaleCard(10), paddingHorizontal: scaleCard(12), alignItems: 'center', justifyContent: 'center', flexDirection: 'row' }}>
                      <Ionicons name="save" size={14} color="#fff" />
                      <Text style={{ color: '#fff', fontSize: scaleText(12), marginLeft: scaleCard(6) }}>Save</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => toggleEdit(false)} disabled={loading} style={{ height: scaleCard(32), borderRadius: scaleCard(10), paddingHorizontal: scaleCard(12), alignItems: 'center', justifyContent: 'center', flexDirection: 'row', borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: tc.neutralBg }}>
                    <Ionicons name="close" size={14} color={tc.text} />
                    <Text style={{ color: tc.text, fontSize: scaleText(12), marginLeft: scaleCard(6) }}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity onPress={() => toggleEdit(true)} disabled={loading}>
                  <LinearGradient colors={tc.gradientBlue} style={{ height: scaleCard(32), borderRadius: scaleCard(10), paddingHorizontal: scaleCard(12), alignItems: 'center', justifyContent: 'center', flexDirection: 'row' }}>
                    <Ionicons name="pencil" size={14} color="#fff" />
                    <Text style={{ color: '#fff', fontSize: scaleText(12), marginLeft: scaleCard(6) }}>Edit</Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}
            </View>

            {!isDemoUser ? (
              <View style={{ marginBottom: scaleCard(14), padding: scaleCard(12), borderRadius: scaleCard(16), backgroundColor: tc.neutralBg, borderWidth: 1, borderColor: tc.cardBorder }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: scaleCard(8) }}>
                  <Text style={{ fontSize: scaleText(13), fontWeight: '600', color: tc.text }}>Mentorship</Text>
                  <TouchableOpacity onPress={() => navigateTo('mentorship')} style={{ paddingVertical: 4 }}>
                    <Text style={{ fontSize: scaleText(11), color: tc.accent }}>Open</Text>
                  </TouchableOpacity>
                </View>
                {mentorshipNotice ? (
                  <View style={{ marginBottom: scaleCard(8), padding: scaleCard(10), borderRadius: scaleCard(12), backgroundColor: theme === 'dark' ? 'rgba(239,68,68,0.12)' : 'rgba(239,68,68,0.08)', borderWidth: 1, borderColor: tc.cardBorder }}>
                    <Text style={{ fontSize: scaleText(10), color: tc.textMuted }}>{mentorshipNotice}</Text>
                  </View>
                ) : null}
                <Text style={{ fontSize: scaleText(11), color: tc.textMuted, marginBottom: scaleCard(8) }}>Pending requests: {pendingMentorshipCount}</Text>
                {acceptedMentorships.length > 0 ? (
                  <View style={{ gap: scaleCard(8) }}>
                    {acceptedMentorships.slice(0, 3).map((item) => (
                      <View key={item.requestId} style={{ padding: scaleCard(10), borderRadius: scaleCard(12), backgroundColor: tc.cardBg, borderWidth: 1, borderColor: tc.cardBorder }}>
                        <Text style={{ fontSize: scaleText(12), color: tc.text, fontWeight: '600' }}>{item.mentorName}</Text>
                        <Text style={{ fontSize: scaleText(10), color: tc.textMuted }}>
                          {[item.mentorRole, item.mentorCompany].filter(Boolean).join(' • ') || 'Mentor'}
                        </Text>
                        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: scaleCard(8) }}>
                          <TouchableOpacity
                            onPress={() => onOpenChat?.({ requestId: item.requestId, mentorId: item.mentorId, mentorName: item.mentorName })}
                            style={{ paddingHorizontal: scaleCard(10), paddingVertical: scaleCard(6), borderRadius: scaleCard(10), backgroundColor: tc.accent, flexDirection: 'row', alignItems: 'center', gap: 6 }}
                          >
                            <Ionicons name="chatbubble" size={14} color="#fff" />
                            <Text style={{ color: '#fff', fontSize: scaleText(11), fontWeight: '600' }}>Chat</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    ))}
                  </View>
                ) : (
                  <Text style={{ fontSize: scaleText(11), color: tc.textMuted }}>No accepted mentors yet.</Text>
                )}
              </View>
            ) : null}

            <ProfileField icon="person" label="Full Name" value={isEditing ? draft.fullName : profile.fullName} onChangeText={(t) => setDraft({ ...draft, fullName: t })} />
            <ProfileField icon="mail" label="Login Email" value={isEditing ? draft.loginEmail : profile.loginEmail} onChangeText={(t) => setDraft({ ...draft, loginEmail: t })} />
            <ProfileField icon="call" label="Phone Number" value={isEditing ? draft.phone : profile.phone} onChangeText={(t) => setDraft({ ...draft, phone: t })} />
            <ProfileField icon="business" label="Institute" value={isEditing ? draft.institute : profile.institute} onChangeText={(t) => setDraft({ ...draft, institute: t })} />
            <ProfileField icon="location" label="Location" value={isEditing ? draft.location : profile.location} onChangeText={(t) => setDraft({ ...draft, location: t })} />
          </View>

          <View style={{ backgroundColor: tc.cardBg, borderRadius: scaleCard(20), padding: scaleCard(16), borderWidth: 1, borderColor: tc.cardBorder, marginBottom: scaleCard(16) }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: scaleCard(12) }}>
              <Ionicons name="school" size={18} color={tc.accent} />
              <Text style={{ fontSize: scaleText(13), color: tc.text, marginLeft: scaleCard(8) }}>Academic Details</Text>
            </View>
            <ProfileField icon="library" label="Department" value={isEditing ? draft.department : profile.department} onChangeText={(t) => setDraft({ ...draft, department: t })} />
            <ProfileField icon="sparkles" label="Stream" value={isEditing ? draft.stream : profile.stream} onChangeText={(t) => setDraft({ ...draft, stream: t })} />
            <ProfileField icon="calendar" label="Current Academic Year" value={isEditing ? draft.currentAcademicYear : profile.currentAcademicYear} onChangeText={(t) => setDraft({ ...draft, currentAcademicYear: t })} />
            <ProfileField icon="calendar" label="Passout Year" value={isEditing ? draft.passoutYear : profile.passoutYear} onChangeText={(t) => setDraft({ ...draft, passoutYear: t })} />
            <ProfileField icon="home" label="Residential Status" value={isEditing ? draft.residentialStatus : profile.residentialStatus} onChangeText={(t) => setDraft({ ...draft, residentialStatus: t })} />
            <View style={{ marginTop: scaleCard(6) }}>
              <Text style={{ fontSize: scaleText(11), color: tc.textMuted, marginBottom: scaleCard(6) }}>Currently Pursuing</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="checkmark-circle" size={16} color={tc.accent} />
                {isEditing ? (
                  <Switch value={draft.currentlyPursuing} onValueChange={(v) => setDraft({ ...draft, currentlyPursuing: v })} style={{ marginLeft: 10 }} />
                ) : (
                  <Text style={{ marginLeft: scaleCard(10), fontSize: scaleText(12), color: tc.text }}>{profile.currentlyPursuing ? 'Yes' : 'No'}</Text>
                )}
              </View>
            </View>
          </View>

          <View style={{ backgroundColor: tc.cardBg, borderRadius: scaleCard(20), padding: scaleCard(16), borderWidth: 1, borderColor: tc.cardBorder, marginBottom: scaleCard(16) }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: scaleCard(12) }}>
              <Ionicons name="code-slash" size={18} color={tc.accent} />
              <Text style={{ fontSize: scaleText(13), color: tc.text, marginLeft: scaleCard(8) }}>Skills & Certifications</Text>
            </View>
            <ProfileField icon="code-slash" label="Technical Skills" value={isEditing ? draft.technicalSkills : profile.technicalSkills} onChangeText={(t) => setDraft({ ...draft, technicalSkills: t })} />
            <ProfileField icon="bar-chart" label="Skill Level" value={isEditing ? draft.skillLevel : profile.skillLevel} onChangeText={(t) => setDraft({ ...draft, skillLevel: t })} />
            <ProfileField icon="ribbon" label="Certifications" value={isEditing ? (draft.certificationsText || '') : (profile.certificationsText || '')} onChangeText={(t) => setDraft({ ...draft, certificationsText: t })} />
            <View style={{ marginTop: scaleCard(8) }}>
              <Text style={{ fontSize: scaleText(11), color: tc.textMuted, marginBottom: scaleCard(6) }}>Soft Skills (1-5)</Text>
              {([
                { key: 'communication', label: 'Communication' },
                { key: 'teamwork', label: 'Teamwork' },
                { key: 'leadership', label: 'Leadership' },
                { key: 'problemSolving', label: 'Problem Solving' }
              ] as const).map((item) => (
                <View key={item.key} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: scaleCard(8) }}>
                  <Text style={{ fontSize: scaleText(12), color: tc.text, flex: 1 }}>{item.label}</Text>
                  {isEditing ? (
                    <TextInput
                      value={String(draft.softSkills?.[item.key] ?? '')}
                      onChangeText={(t) => setDraft({
                        ...draft,
                        softSkills: { ...draft.softSkills, [item.key]: Math.max(0, Math.min(5, parseInt(t || '0', 10) || 0)) }
                      })}
                      style={{ width: scaleCard(60), borderWidth: 1, borderColor: tc.inputBorder, backgroundColor: tc.inputBg, borderRadius: scaleCard(10), paddingHorizontal: scaleCard(10), height: scaleCard(32), color: tc.text, fontSize: scaleText(12), textAlign: 'center' }}
                      keyboardType="numeric"
                    />
                  ) : (
                    <Text style={{ fontSize: scaleText(12), color: tc.text }}>{profile.softSkills?.[item.key] ?? '-'}</Text>
                  )}
                </View>
              ))}
            </View>
          </View>

          <View style={{ backgroundColor: tc.cardBg, borderRadius: scaleCard(20), padding: scaleCard(16), borderWidth: 1, borderColor: tc.cardBorder, marginBottom: scaleCard(16) }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: scaleCard(12) }}>
              <Ionicons name="grid" size={18} color={tc.accent} />
              <Text style={{ fontSize: scaleText(13), color: tc.text, marginLeft: scaleCard(8) }}>Interests & Experience</Text>
            </View>
            <ProfileField icon="grid" label="Interested Domains" value={isEditing ? (draft.interestedDomainsText || '') : (profile.interestedDomainsText || '')} onChangeText={(t) => setDraft({ ...draft, interestedDomainsText: t })} />
            <ProfileField icon="compass" label="Career Preference" value={isEditing ? draft.careerPreference : profile.careerPreference} onChangeText={(t) => setDraft({ ...draft, careerPreference: t })} />
            <ProfileField icon="trophy" label="Academic Achievements" value={isEditing ? (draft.academicAchievementsText || '') : (profile.academicAchievementsText || '')} onChangeText={(t) => setDraft({ ...draft, academicAchievementsText: t })} />
            <ProfileField icon="folder" label="Projects" value={isEditing ? (draft.projectsText || '') : (profile.projectsText || '')} onChangeText={(t) => setDraft({ ...draft, projectsText: t })} />
            <ProfileField icon="briefcase" label="Internship Company" value={isEditing ? draft.internshipCompany : profile.internshipCompany} onChangeText={(t) => setDraft({ ...draft, internshipCompany: t })} />
            <ProfileField icon="person" label="Internship Role" value={isEditing ? draft.internshipRole : profile.internshipRole} onChangeText={(t) => setDraft({ ...draft, internshipRole: t })} />
          </View>

          <View style={{ backgroundColor: tc.cardBg, borderRadius: scaleCard(20), padding: scaleCard(16), borderWidth: 1, borderColor: tc.cardBorder, marginBottom: scaleCard(16) }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: scaleCard(12) }}>
              <Ionicons name="settings" size={18} color={tc.accent} />
              <Text style={{ fontSize: scaleText(13), color: tc.text, marginLeft: scaleCard(8) }}>Account Settings</Text>
            </View>
            <View style={{ padding: scaleCard(12), borderRadius: scaleCard(14), borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: tc.neutralBg, marginBottom: scaleCard(12) }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name={theme === 'dark' ? 'moon' : 'sunny'} size={18} color={tc.accent} />
                  <View style={{ marginLeft: scaleCard(10) }}>
                    <Text style={{ fontSize: scaleText(12), color: tc.text }}>Theme</Text>
                    <Text style={{ fontSize: scaleText(10), color: tc.textMuted }}>{theme === 'dark' ? 'Professional Dark' : 'Clean Light'}</Text>
                  </View>
                </View>
                {onThemeChange ? (
                  <Switch value={theme === 'dark'} onValueChange={(checked) => onThemeChange(checked ? 'dark' : 'light')} />
                ) : null}
              </View>
            </View>
          </View>

          {onLogout ? (
            <TouchableOpacity onPress={() => setShowLogoutDialog(true)} style={{ backgroundColor: theme === 'dark' ? 'rgba(220,38,38,0.1)' : 'rgba(254,226,226,0.6)', borderRadius: scaleCard(20), borderWidth: 1, borderColor: theme === 'dark' ? 'rgba(220,38,38,0.3)' : 'rgba(220,38,38,0.2)', padding: scaleCard(16), marginBottom: scaleCard(24) }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="log-out" size={18} color={theme === 'dark' ? '#fca5a5' : '#dc2626'} />
                  <View style={{ marginLeft: scaleCard(10) }}>
                    <Text style={{ fontSize: scaleText(12), color: theme === 'dark' ? '#fca5a5' : '#dc2626' }}>Logout</Text>
                    <Text style={{ fontSize: scaleText(10), color: theme === 'dark' ? 'rgba(252,165,165,0.7)' : 'rgba(220,38,38,0.7)' }}>Sign out of your account</Text>
                  </View>
                </View>
                <Ionicons name="alert-circle" size={18} color={theme === 'dark' ? '#fca5a5' : '#dc2626'} />
              </View>
            </TouchableOpacity>
          ) : null}
        </View>
      </ScrollView>
      <StudentBottomNav current="profile" navigateTo={navigateTo} theme={theme} />
      <Modal visible={showLogoutDialog} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 24 }}>
          <View style={{ backgroundColor: tc.cardBg, borderRadius: scaleCard(20), borderWidth: 1, borderColor: tc.cardBorder, padding: scaleCard(20), width: '100%' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <View style={{ width: scaleCard(48), height: scaleCard(48), borderRadius: scaleCard(24), alignItems: 'center', justifyContent: 'center', backgroundColor: theme === 'dark' ? 'rgba(220,38,38,0.2)' : '#fee2e2', marginRight: scaleCard(12) }}>
                <Ionicons name="log-out" size={22} color={theme === 'dark' ? '#fca5a5' : '#dc2626'} />
              </View>
              <View>
                <Text style={{ fontSize: scaleText(16), color: tc.text }}>Confirm Logout</Text>
                <Text style={{ fontSize: scaleText(12), color: tc.textMuted }}>Are you sure?</Text>
              </View>
            </View>
            <Text style={{ fontSize: scaleText(12), color: tc.textMuted, marginBottom: scaleCard(16) }}>You will be returned to the module selection screen.</Text>
            <View style={{ flexDirection: 'row', gap: scaleCard(10) }}>
              <TouchableOpacity onPress={() => setShowLogoutDialog(false)} style={{ flex: 1, height: scaleCard(44), borderRadius: scaleCard(10), borderWidth: 1, borderColor: tc.cardBorder, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: scaleText(12), color: tc.text }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { setShowLogoutDialog(false); onLogout?.(); }} style={{ flex: 1 }}>
                <LinearGradient colors={['#dc2626', '#b91c1c'] as const} style={{ height: scaleCard(44), borderRadius: scaleCard(10), alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: scaleText(12), color: '#fff', fontWeight: '600' }}>Logout</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function StudentResumeScreen({ navigateTo, theme }: { navigateTo: (s: StudentScreen) => void; theme: Theme }) {
  const tc = getStudentTheme(theme);
  const resumeScore = 85;
  const timeline = [
    { date: 'Jan 15, 2024', action: 'Resume uploaded', status: 'completed' },
    { date: 'Jan 18, 2024', action: 'AI analysis completed', status: 'completed' },
    { date: 'Jan 20, 2024', action: 'Skills section updated', status: 'completed' },
    { date: 'Pending', action: 'Add 2 more projects', status: 'pending' }
  ];
  const improvements = [
    { title: 'Add quantifiable achievements', impact: 'High', completed: false },
    { title: 'Include 2 more technical projects', impact: 'High', completed: false },
    { title: 'Add certifications section', impact: 'Medium', completed: false },
    { title: 'Improve action verbs', impact: 'Low', completed: true }
  ];

  const getImpactStyle = (impact: string) => {
    if (impact === 'High') return { bg: tc.badge.orange, text: tc.badge.orangeText };
    if (impact === 'Medium') return { bg: tc.badge.blue, text: tc.badge.blueText };
    return { bg: tc.badge.green, text: tc.badge.greenText };
  };

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 110 }}>
        <Text style={{ fontSize: 24, fontWeight: '600', color: tc.text, marginBottom: 16 }}>Resume Manager</Text>

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="document-text" size={18} color={tc.accent} />
              <Text style={{ fontSize: 13, color: tc.text, marginLeft: 8 }}>Resume Score</Text>
            </View>
            <LinearGradient colors={resumeScore >= 80 ? tc.gradientGreen : resumeScore >= 60 ? tc.gradientOrange : (['#f44336', '#d32f2f'] as const)} style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 }}>
              <Text style={{ color: '#fff', fontSize: 11 }}>{resumeScore}/100</Text>
            </LinearGradient>
          </View>
          <View style={{ height: 10, backgroundColor: tc.neutralBg, borderRadius: 999, overflow: 'hidden', marginBottom: 8 }}>
            <View style={{ width: `${resumeScore}%`, height: '100%', backgroundColor: tc.accent }} />
          </View>
          <Text style={{ fontSize: 11, color: tc.textMuted }}>Great score! Complete 2 more improvements to reach 95+</Text>
        </View>

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16 }}>
          <Text style={{ fontSize: 13, color: tc.text, marginBottom: 12 }}>Current Resume</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 14, borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: tc.neutralBg }}>
            <LinearGradient colors={tc.gradientBlue} style={{ width: 48, height: 48, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
              <Ionicons name="document-text" size={22} color="#fff" />
            </LinearGradient>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 12, color: tc.text }}>Priya_Kumar_Resume.pdf</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>Uploaded Jan 20, 2024 • 245 KB</Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
            <TouchableOpacity style={{ flex: 1, height: 36, borderRadius: 10, borderWidth: 1, borderColor: tc.accent, alignItems: 'center', justifyContent: 'center' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="eye" size={14} color={tc.accent} />
                <Text style={{ fontSize: 11, color: tc.accent, marginLeft: 4 }}>View</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={{ flex: 1, height: 36, borderRadius: 10, borderWidth: 1, borderColor: tc.accent, alignItems: 'center', justifyContent: 'center' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="download" size={14} color={tc.accent} />
                <Text style={{ fontSize: 11, color: tc.accent, marginLeft: 4 }}>Download</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={{ flex: 1 }}>
              <LinearGradient colors={tc.gradientBlue} style={{ height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="cloud-upload" size={14} color="#fff" />
                  <Text style={{ fontSize: 11, color: '#fff', marginLeft: 4 }}>Replace</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Ionicons name="trending-up" size={18} color={tc.accent} />
            <Text style={{ fontSize: 13, color: tc.text, marginLeft: 8 }}>Suggested Improvements</Text>
          </View>
          {improvements.map((item, idx) => {
            const impactStyle = getImpactStyle(item.impact);
            return (
              <View key={idx} style={{ flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 14, borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: tc.neutralBg, marginBottom: idx === improvements.length - 1 ? 0 : 10 }}>
                <View style={{ width: 26, height: 26, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: item.completed ? '#4caf50' : 'rgba(100,150,255,0.2)', marginRight: 10 }}>
                  <Ionicons name={item.completed ? 'checkmark' : 'alert-circle'} size={14} color={item.completed ? '#fff' : tc.accent} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: tc.text, marginBottom: 6 }}>{item.title}</Text>
                  <View style={{ alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, backgroundColor: impactStyle.bg, borderWidth: 1, borderColor: tc.cardBorder }}>
                    <Text style={{ fontSize: 10, color: impactStyle.text }}>{item.impact} Impact</Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Ionicons name="calendar" size={18} color={tc.accent} />
            <Text style={{ fontSize: 13, color: tc.text, marginLeft: 8 }}>Resume Progress Timeline</Text>
          </View>
          {timeline.map((event, idx) => (
            <View key={idx} style={{ flexDirection: 'row', marginBottom: idx === timeline.length - 1 ? 0 : 12 }}>
              <View style={{ alignItems: 'center', marginRight: 12 }}>
                <View style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: event.status === 'completed' ? '#4caf50' : theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#e5e7eb'
                }}>
                  {event.status === 'completed' ? (
                    <Ionicons name="checkmark" size={16} color="#fff" />
                  ) : (
                    <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.3)' : '#666' }} />
                  )}
                </View>
                {idx < timeline.length - 1 ? (
                  <View style={{ width: 2, height: 24, backgroundColor: event.status === 'completed' ? (theme === 'dark' ? 'rgba(76,175,80,0.3)' : 'rgba(76,175,80,0.5)') : (theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#d1d5db'), marginTop: 6 }} />
                ) : null}
              </View>
              <View style={{ flex: 1, paddingTop: 4 }}>
                <Text style={{ fontSize: 12, color: tc.text }}>{event.action}</Text>
                <Text style={{ fontSize: 10, color: tc.textMuted }}>{event.date}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      <StudentBottomNav current="profile" navigateTo={navigateTo} theme={theme} />
    </View>
  );
}

function StudentGamificationScreen({ navigateTo, theme }: { navigateTo: (s: StudentScreen) => void; theme: Theme }) {
  const tc = getStudentTheme(theme);
  const stats = { totalXP: 1250, level: 8, nextLevelXP: 1500, streak: 7, rank: 12, totalStudents: 150 };
  const badges = [
    { name: 'Quick Learner', icon: 'flash', earned: true, rarity: 'gold' },
    { name: 'Consistent Student', icon: 'locate', earned: true, rarity: 'silver' },
    { name: 'Top Performer', icon: 'star', earned: true, rarity: 'gold' },
    { name: 'Team Player', icon: 'people', earned: false, rarity: 'bronze' },
    { name: 'Code Master', icon: 'trophy', earned: false, rarity: 'platinum' },
    { name: 'Interview Pro', icon: 'ribbon', earned: false, rarity: 'silver' }
  ];
  const recentActivity = [
    { action: 'Completed ML Module 3', xp: 50, date: 'Today' },
    { action: 'Finished 5 Leetcode Problems', xp: 75, date: 'Yesterday' },
    { action: 'Mentorship Session with Rahul', xp: 30, date: '2 days ago' },
    { action: 'Updated Resume', xp: 25, date: '3 days ago' }
  ];
  const leaderboard = [
    { name: 'Amit Patel', xp: 1850, level: 11 },
    { name: 'Sarah Chen', xp: 1620, level: 10 },
    { name: 'You', xp: 1250, level: 8, isCurrentUser: true },
    { name: 'Lisa Wang', xp: 1180, level: 8 },
    { name: 'John Doe', xp: 1050, level: 7 }
  ];

  const badgeColor = (rarity: string): readonly [string, string] => {
    if (rarity === 'gold') return ['#ffc107', '#ff9800'];
    if (rarity === 'platinum') return ['#9e9e9e', '#616161'];
    if (rarity === 'silver') return ['#e0e0e0', '#9e9e9e'];
    return ['#d4a574', '#a67c52'];
  };

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 110 }}>
        <Text style={{ fontSize: 24, fontWeight: '600', color: tc.text, marginBottom: 16 }}>Achievements</Text>

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
            <View>
              <Text style={{ fontSize: 28, color: tc.text }}>Level {stats.level}</Text>
              <Text style={{ fontSize: 12, color: tc.textMuted }}>Rising Star</Text>
            </View>
            <LinearGradient colors={tc.gradientBlue} style={{ width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="trophy" size={28} color="#fff" />
            </LinearGradient>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
            <Text style={{ fontSize: 11, color: tc.textMuted }}>{stats.totalXP} / {stats.nextLevelXP} XP</Text>
            <Text style={{ fontSize: 11, color: tc.text }}>{Math.round((stats.totalXP / stats.nextLevelXP) * 100)}%</Text>
          </View>
          <View style={{ height: 10, backgroundColor: tc.neutralBg, borderRadius: 999, overflow: 'hidden', marginBottom: 8 }}>
            <View style={{ width: `${(stats.totalXP / stats.nextLevelXP) * 100}%`, height: '100%', backgroundColor: tc.accent }} />
          </View>
          <Text style={{ fontSize: 11, color: tc.textMuted }}>{stats.nextLevelXP - stats.totalXP} XP needed to reach Level {stats.level + 1}</Text>
        </View>

        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 16 }}>
          <View style={{ flex: 1, backgroundColor: tc.cardBg, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="flash" size={18} color="#ffc107" />
            <Text style={{ fontSize: 20, color: '#ffc107', marginTop: 6 }}>{stats.streak} 🔥</Text>
            <Text style={{ fontSize: 10, color: tc.textMuted }}>Day Streak</Text>
          </View>
          <View style={{ flex: 1, backgroundColor: tc.cardBg, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="trending-up" size={18} color={tc.accent} />
            <Text style={{ fontSize: 20, color: tc.accent, marginTop: 6 }}>#{stats.rank}</Text>
            <Text style={{ fontSize: 10, color: tc.textMuted }}>Batch Rank</Text>
          </View>
        </View>

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="ribbon" size={18} color={tc.accent} />
              <Text style={{ fontSize: 13, color: tc.text, marginLeft: 8 }}>Badges</Text>
            </View>
            <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, backgroundColor: tc.badge.blue, borderWidth: 1, borderColor: tc.cardBorder }}>
              <Text style={{ fontSize: 10, color: tc.badge.blueText }}>3/6 Earned</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {badges.map((badge, idx) => (
              <View key={idx} style={{ width: '30%', padding: 10, borderRadius: 14, borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: badge.earned ? tc.neutralBg : theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(243,244,246,0.6)', opacity: badge.earned ? 1 : 0.4, alignItems: 'center' }}>
                <LinearGradient colors={badge.earned ? badgeColor(badge.rarity) : ([theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#e5e7eb', theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#e5e7eb'] as const)} style={{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginBottom: 6 }}>
                  <Ionicons name={badge.icon as any} size={20} color={badge.earned ? '#fff' : tc.textMuted} />
                </LinearGradient>
                <Text style={{ fontSize: 10, color: badge.earned ? tc.text : tc.textMuted, textAlign: 'center' }}>{badge.name}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Ionicons name="star" size={18} color={tc.accent} />
            <Text style={{ fontSize: 13, color: tc.text, marginLeft: 8 }}>Recent Activity</Text>
          </View>
          {recentActivity.map((activity, idx) => (
            <View key={idx} style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 12, borderRadius: 14, borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: tc.neutralBg, marginBottom: idx === recentActivity.length - 1 ? 0 : 10 }}>
              <View>
                <Text style={{ fontSize: 12, color: tc.text }}>{activity.action}</Text>
                <Text style={{ fontSize: 10, color: tc.textMuted }}>{activity.date}</Text>
              </View>
              <LinearGradient colors={tc.gradientGreen} style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 }}>
                <Text style={{ fontSize: 10, color: '#fff' }}>+{activity.xp} XP</Text>
              </LinearGradient>
            </View>
          ))}
        </View>

        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Ionicons name="trophy" size={18} color={tc.accent} />
            <Text style={{ fontSize: 13, color: tc.text, marginLeft: 8 }}>Batch Leaderboard</Text>
          </View>
          {leaderboard.map((student, idx) => (
            <View key={idx} style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              padding: 12,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: student.isCurrentUser ? (theme === 'dark' ? 'rgba(33,150,243,0.3)' : '#bfdbfe') : tc.cardBorder,
              backgroundColor: student.isCurrentUser ? (theme === 'dark' ? 'rgba(33,150,243,0.15)' : '#eff6ff') : tc.neutralBg,
              marginBottom: idx === leaderboard.length - 1 ? 0 : 8
            }}>
              <LinearGradient colors={idx === 0 ? ['#ffc107', '#ff9800'] : idx === 1 ? ['#e0e0e0', '#9e9e9e'] : idx === 2 ? ['#d4a574', '#a67c52'] : [theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#e5e7eb', theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#e5e7eb']} style={{ width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 12, color: idx <= 2 ? '#fff' : tc.text }}>{idx + 1}</Text>
              </LinearGradient>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, color: tc.text }}>{student.name}</Text>
                <Text style={{ fontSize: 10, color: tc.textMuted }}>Level {student.level}</Text>
              </View>
              <Text style={{ fontSize: 12, color: tc.text }}>{student.xp} XP</Text>
            </View>
          ))}
        </View>
      </ScrollView>
      <StudentBottomNav current="dashboard" navigateTo={navigateTo} theme={theme} />
    </View>
  );
}

function AlumniDashboardScreen({ navigateTo, theme }: { navigateTo: (s: AlumniScreen) => void; theme: Theme }) {
  const tc = getStudentTheme(theme);
  
  const mentorScore = 88;
  const quickStats = [
    { label: 'Active Students', value: '12', icon: 'people' },
    { label: 'Sessions/Month', value: '8', icon: 'chatbubbles' },
    { label: 'Referrals', value: '5', icon: 'trophy' }
  ];
  
  const pendingRequests = [
    { name: 'Priya Sharma', batch: '2024', interest: 'ML Guidance', match: 95 },
    { name: 'Rahul Kumar', batch: '2024', interest: 'Full Stack', match: 89 }
  ];

  const activeStudents = [
    { name: 'Sarah Chen', progress: 75, next: 'Tomorrow, 4 PM', status: 'on-track' },
    { name: 'Amit Patel', progress: 60, next: 'Fri, 3 PM', status: 'needs-attention' },
    { name: 'Lisa Wang', progress: 90, next: 'Next Week', status: 'excellent' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, marginTop: 10 }}>
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text }}>Welcome, Mentor! 👋</Text>
            <Text style={{ fontSize: 14, color: tc.textMuted }}>Making an impact through mentorship</Text>
          </View>
          <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: tc.cardBg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="notifications" size={20} color={tc.accent} />
            <View style={{ position: 'absolute', top: -2, right: -2, width: 10, height: 10, borderRadius: 5, backgroundColor: '#ef4444', borderWidth: 1, borderColor: tc.cardBg }} />
          </View>
        </View>

        {/* Mentor Score Card */}
        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 20, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="analytics" size={20} color={tc.accent} />
              <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>Effectiveness Score</Text>
            </View>
            <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, backgroundColor: 'rgba(16,185,129,0.1)' }}>
              <Text style={{ color: '#10b981', fontWeight: '700', fontSize: 12 }}>{mentorScore}%</Text>
            </View>
          </View>
          <View style={{ height: 8, backgroundColor: theme === 'dark' ? '#334155' : '#e2e8f0', borderRadius: 4, marginBottom: 12, overflow: 'hidden' }}>
            <View style={{ width: `${mentorScore}%`, height: '100%', backgroundColor: mentorScore >= 85 ? '#10b981' : '#f59e0b' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, color: tc.textMuted }}>Based on feedback & outcomes</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="star" size={12} color="#f59e0b" />
              <Text style={{ fontSize: 12, fontWeight: '600', color: tc.text }}>4.8/5.0</Text>
            </View>
          </View>
        </View>

        {/* Quick Stats Grid */}
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 24 }}>
          {quickStats.map((stat, i) => (
            <View key={i} style={{ flex: 1, backgroundColor: tc.cardBg, padding: 12, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, alignItems: 'center' }}>
              <Ionicons name={stat.icon as any} size={20} color={tc.accent} style={{ marginBottom: 6 }} />
              <Text style={{ fontSize: 18, fontWeight: '700', color: tc.text }}>{stat.value}</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted, textAlign: 'center' }}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Pending Requests */}
        <View style={{ marginBottom: 24 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: tc.text }}>New Requests</Text>
            <TouchableOpacity onPress={() => navigateTo('mentorship')}>
              <Text style={{ fontSize: 12, color: tc.accent }}>View All</Text>
            </TouchableOpacity>
          </View>
          {pendingRequests.map((req, i) => (
            <View key={i} style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(124,58,237,0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                  <Text style={{ color: '#7c3aed', fontWeight: '700' }}>{req.name.charAt(0)}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>{req.name}</Text>
                    <View style={{ paddingHorizontal: 8, paddingVertical: 2, backgroundColor: 'rgba(124,58,237,0.1)', borderRadius: 8 }}>
                      <Text style={{ fontSize: 10, color: '#7c3aed', fontWeight: '600' }}>{req.match}% Match</Text>
                    </View>
                  </View>
                  <Text style={{ fontSize: 12, color: tc.textMuted }}>Batch {req.batch} • {req.interest}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TouchableOpacity style={{ flex: 1, backgroundColor: '#7c3aed', padding: 10, borderRadius: 10, alignItems: 'center' }}>
                  <Text style={{ color: '#fff', fontWeight: '600', fontSize: 12 }}>Accept</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ flex: 1, backgroundColor: 'transparent', borderWidth: 1, borderColor: tc.cardBorder, padding: 10, borderRadius: 10, alignItems: 'center' }}>
                  <Text style={{ color: tc.text, fontWeight: '600', fontSize: 12 }}>View Profile</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Student Progress */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: tc.text, marginBottom: 12 }}>Student Progress</Text>
          {activeStudents.map((student, i) => (
            <View key={i} style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: tc.text }}>{student.name}</Text>
                <Text style={{ fontSize: 10, color: student.status === 'excellent' ? '#10b981' : student.status === 'on-track' ? '#3b82f6' : '#f59e0b', fontWeight: '600', textTransform: 'capitalize' }}>
                  {student.status.replace('-', ' ')}
                </Text>
              </View>
              <View style={{ height: 6, backgroundColor: theme === 'dark' ? '#334155' : '#e2e8f0', borderRadius: 3, marginBottom: 8, overflow: 'hidden' }}>
                <View style={{ width: `${student.progress}%`, height: '100%', backgroundColor: '#3b82f6' }} />
              </View>
              <Text style={{ fontSize: 11, color: tc.textMuted }}>Next: {student.next}</Text>
            </View>
          ))}
        </View>

      </ScrollView>
      <AlumniBottomNav current="dashboard" navigateTo={navigateTo} />
    </View>
  );
}

function AlumniMentorshipScreen({ navigateTo, theme, userId }: { navigateTo: (s: AlumniScreen) => void; theme: Theme; userId: string }) {
  const tc = getStudentTheme(theme);
  
  const [pendingRequests, setPendingRequests] = useState<Array<{
    id: string;
    name: string;
    batch: string;
    interest: string;
    skills: string[];
    match: number;
    message: string;
  }>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [notice, setNotice] = useState('');
  const isDemoUser = !userId || userId.startsWith('demo-user-id-');

  const refreshRequests = async () => {
    if (isDemoUser) {
      setPendingRequests([]);
      return;
    }
    setIsLoading(true);
    setNotice('');
    try {
      const { data: requestRows, error } = await supabase
        .from('mentorship_requests')
        .select('id, status, message, created_at, student_id')
        .eq('mentor_id', userId)
        .eq('status', 'pending')
        .order('created_at', { ascending: false });

      if (error) {
        setNotice(error.message);
        setPendingRequests([]);
        return;
      }

      const uniqueStudentIds = Array.from(new Set((requestRows ?? []).map((row: any) => row.student_id).filter(Boolean)));
      let studentById: Record<string, any> = {};

      if (uniqueStudentIds.length > 0) {
        const { data: students, error: studentsError } = await supabase
          .from('profiles')
          .select('user_id, full_name, passout_year, current_academic_year, interested_domains')
          .in('user_id', uniqueStudentIds);

        if (studentsError) {
          setNotice((prev) => (prev ? `${prev}\n${studentsError.message}` : studentsError.message));
        } else {
          studentById = (students ?? []).reduce((acc: Record<string, any>, student: any) => {
            if (student?.user_id) acc[student.user_id] = student;
            return acc;
          }, {});
        }
      }

      const mapped = (requestRows ?? []).map((row: any) => {
        const student = row.student_id ? studentById[row.student_id] : null;
        const domains = Array.isArray(student?.interested_domains) ? student.interested_domains : [];
        const batch = student?.passout_year ?? student?.current_academic_year ?? 'N/A';
        const interest = domains[0] ?? 'Mentorship';
        return {
          id: row.id,
          name: student?.full_name ?? 'Student',
          batch: String(batch),
          interest,
          skills: domains.slice(0, 4),
          match: 85,
          message: row.message ?? ''
        };
      });

      setPendingRequests(mapped);
    } catch (e: any) {
      setNotice(e?.message ?? 'Failed to load requests');
      setPendingRequests([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshRequests();
  }, [userId]);

  useEffect(() => {
    if (isDemoUser) return;
    if (!userId) return;
    const channel = supabase
      .channel(`mentorship-requests-mentor-${userId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'mentorship_requests', filter: `mentor_id=eq.${userId}` },
        () => {
          refreshRequests();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, isDemoUser]);

  const updateRequestStatus = async (requestId: string, status: 'accepted' | 'rejected') => {
    if (isDemoUser) {
      Alert.alert('Sign in required', 'Please log in as an alumni mentor to manage requests.');
      return;
    }
    setIsLoading(true);
    try {
      const { error } = await supabase
        .from('mentorship_requests')
        .update({ status })
        .eq('id', requestId);

      if (error) {
        Alert.alert('Update failed', error.message);
        return;
      }

      setPendingRequests((prev) => prev.filter((req) => req.id !== requestId));
      Alert.alert(status === 'accepted' ? 'Accepted' : 'Declined', 'Request updated.');
    } catch (e: any) {
      Alert.alert('Update failed', e?.message ?? 'Request update failed.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const upcomingSessions = [
    { name: 'Amit Patel', topic: 'System Design', time: 'Tomorrow, 4 PM', duration: '60 min' },
    { name: 'Lisa Wang', topic: 'Career Path', time: 'Friday, 3 PM', duration: '45 min' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text, marginBottom: 24, marginTop: 10 }}>Mentorship</Text>

        {notice ? (
          <View style={{ marginBottom: 12, padding: 10, borderRadius: 12, backgroundColor: theme === 'dark' ? 'rgba(239,68,68,0.12)' : 'rgba(239,68,68,0.08)', borderWidth: 1, borderColor: tc.cardBorder }}>
            <Text style={{ fontSize: 11, color: tc.textMuted }}>{notice}</Text>
          </View>
        ) : null}

        {/* Pending Requests */}
        <View style={{ marginBottom: 24 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: tc.text }}>New Requests</Text>
            <View style={{ backgroundColor: '#ef4444', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 }}>
              <Text style={{ color: '#fff', fontSize: 10, fontWeight: '700' }}>{pendingRequests.length} New</Text>
            </View>
          </View>
          {pendingRequests.length === 0 ? (
            <View style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
              <Text style={{ fontSize: 12, color: tc.textMuted }}>No pending requests.</Text>
              <TouchableOpacity onPress={refreshRequests} disabled={isLoading} style={{ marginTop: 8, alignSelf: 'flex-start', opacity: isLoading ? 0.7 : 1 }}>
                <Text style={{ fontSize: 11, color: tc.accent }}>{isLoading ? 'Refreshing…' : 'Refresh'}</Text>
              </TouchableOpacity>
            </View>
          ) : pendingRequests.map((req, i) => (
            <View key={i} style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', marginBottom: 12 }}>
                <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(124,58,237,0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                  <Text style={{ color: '#7c3aed', fontWeight: '700', fontSize: 18 }}>{req.name.charAt(0)}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>{req.name}</Text>
                    <Text style={{ fontSize: 12, color: '#7c3aed', fontWeight: '600' }}>{req.match}% Match</Text>
                  </View>
                  <Text style={{ fontSize: 12, color: tc.textMuted, marginBottom: 4 }}>Batch {req.batch} • {req.interest}</Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                    {req.skills.map((skill, j) => (
                      <View key={j} style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#f1f5f9' }}>
                        <Text style={{ fontSize: 10, color: tc.textMuted }}>{skill}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
              {req.message ? (
                <View style={{ marginBottom: 10, padding: 10, borderRadius: 12, backgroundColor: tc.neutralBg, borderWidth: 1, borderColor: tc.cardBorder }}>
                  <Text style={{ fontSize: 11, color: tc.textMuted }}>{req.message}</Text>
                </View>
              ) : null}
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TouchableOpacity
                  disabled={isLoading}
                  onPress={() => updateRequestStatus(req.id, 'accepted')}
                  style={{ flex: 1, backgroundColor: '#7c3aed', padding: 10, borderRadius: 10, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 6, opacity: isLoading ? 0.7 : 1 }}
                >
                  <Ionicons name="checkmark-circle" size={16} color="#fff" />
                  <Text style={{ color: '#fff', fontWeight: '600', fontSize: 12 }}>Accept</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  disabled={isLoading}
                  onPress={() => updateRequestStatus(req.id, 'rejected')}
                  style={{ flex: 1, backgroundColor: 'transparent', borderWidth: 1, borderColor: tc.cardBorder, padding: 10, borderRadius: 10, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 6, opacity: isLoading ? 0.7 : 1 }}
                >
                  <Ionicons name="close-circle" size={16} color={tc.textMuted} />
                  <Text style={{ color: tc.textMuted, fontWeight: '600', fontSize: 12 }}>Decline</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Upcoming Sessions */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: tc.text, marginBottom: 12 }}>Upcoming Sessions</Text>
          {upcomingSessions.map((session, i) => (
            <View key={i} style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: tc.text }}>{session.name}</Text>
                <View style={{ paddingHorizontal: 8, paddingVertical: 2, backgroundColor: 'rgba(59,130,246,0.1)', borderRadius: 6 }}>
                  <Text style={{ fontSize: 10, color: '#3b82f6', fontWeight: '600' }}>{session.duration}</Text>
                </View>
              </View>
              <Text style={{ fontSize: 12, color: tc.textMuted, marginBottom: 12 }}>{session.topic}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                <Ionicons name="time" size={14} color={tc.textMuted} />
                <Text style={{ fontSize: 12, color: tc.textMuted }}>{session.time}</Text>
              </View>
              <TouchableOpacity style={{ backgroundColor: '#3b82f6', padding: 10, borderRadius: 10, alignItems: 'center' }}>
                <Text style={{ color: '#fff', fontWeight: '600', fontSize: 12 }}>Join Session</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

      </ScrollView>
      <AlumniBottomNav current="mentorship" navigateTo={navigateTo} />
    </View>
  );
}

function AlumniStudentsScreen({ navigateTo, theme, userId, onOpenChat }: { navigateTo: (s: AlumniScreen) => void; theme: Theme; userId: string; onOpenChat: (t: { requestId: string; studentId: string; studentName: string; initialTab?: 'chat' | 'schedule' }) => void }) {
  const tc = getStudentTheme(theme);
  const [students, setStudents] = useState<Array<{ requestId: string; studentId: string; name: string; batch: string; progress: number; sessions: number; status: 'excellent' | 'on-track' | 'needs-attention'; goal: string }>>([]);
  const [notice, setNotice] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const isDemoUser = !userId || userId.startsWith('demo-user-id-');

  const refreshStudents = async () => {
    if (isDemoUser) {
      setStudents([]);
      setNotice('');
      return;
    }
    setIsLoading(true);
    setNotice('');
    try {
      const { data: requestRows, error: requestError } = await supabase
        .from('mentorship_requests')
        .select('id, student_id, created_at, updated_at')
        .eq('mentor_id', userId)
        .eq('status', 'accepted')
        .order('updated_at', { ascending: false });

      if (requestError) {
        setNotice(requestError.message);
        setStudents([]);
        return;
      }

      const uniqueStudentIds = Array.from(new Set((requestRows ?? []).map((row: any) => row.student_id).filter(Boolean)));
      let studentById: Record<string, any> = {};

      if (uniqueStudentIds.length > 0) {
        const { data: studentRows, error: studentError } = await supabase
          .from('profiles')
          .select('user_id, full_name, passout_year, current_academic_year, interested_domains')
          .in('user_id', uniqueStudentIds);

        if (studentError) {
          setNotice((prev) => (prev ? `${prev}\n${studentError.message}` : studentError.message));
        } else {
          studentById = (studentRows ?? []).reduce((acc: Record<string, any>, student: any) => {
            if (student?.user_id) acc[student.user_id] = student;
            return acc;
          }, {});
        }
      }

      const mapped = (requestRows ?? []).map((row: any) => {
        const student = row.student_id ? studentById[row.student_id] : null;
        const domains = Array.isArray(student?.interested_domains) ? student.interested_domains : [];
        const goal = domains[0] ?? 'Career Guidance';
        const batch = student?.passout_year ?? student?.current_academic_year ?? 'N/A';
        const progress = 70;
        const sessions = 0;
        const status: 'excellent' | 'on-track' | 'needs-attention' = 'on-track';
        return {
          requestId: row.id,
          studentId: row.student_id,
          name: student?.full_name ?? 'Student',
          batch: String(batch),
          progress,
          sessions,
          status,
          goal
        };
      });

      setStudents(mapped);
    } catch (e: any) {
      setNotice(e?.message ?? 'Failed to load students');
      setStudents([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshStudents();
  }, [userId]);

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, marginTop: 10 }}>
          <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text }}>My Students</Text>
          <View style={{ backgroundColor: 'rgba(124,58,237,0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 }}>
            <Text style={{ color: '#7c3aed', fontWeight: '600', fontSize: 12 }}>{students.length} Active</Text>
          </View>
        </View>

        {notice ? (
          <View style={{ marginBottom: 12, padding: 10, borderRadius: 12, backgroundColor: theme === 'dark' ? 'rgba(239,68,68,0.12)' : 'rgba(239,68,68,0.08)', borderWidth: 1, borderColor: tc.cardBorder }}>
            <Text style={{ fontSize: 11, color: tc.textMuted }}>{notice}</Text>
          </View>
        ) : null}

        {!isDemoUser && students.length === 0 && !notice ? (
          <View style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16 }}>
            <Text style={{ fontSize: 12, color: tc.textMuted }}>No accepted students yet.</Text>
            <TouchableOpacity onPress={refreshStudents} disabled={isLoading} style={{ marginTop: 8, alignSelf: 'flex-start', opacity: isLoading ? 0.7 : 1 }}>
              <Text style={{ fontSize: 11, color: '#7c3aed' }}>{isLoading ? 'Refreshing…' : 'Refresh'}</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {students.map((student, i) => (
          <View key={i} style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 }}>
            <View style={{ flexDirection: 'row', marginBottom: 16 }}>
              <View style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(124,58,237,0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                <Text style={{ color: '#7c3aed', fontWeight: '700', fontSize: 18 }}>{student.name.charAt(0)}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>{student.name}</Text>
                  <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, backgroundColor: student.status === 'excellent' ? 'rgba(16,185,129,0.1)' : student.status === 'on-track' ? 'rgba(59,130,246,0.1)' : 'rgba(245,158,11,0.1)' }}>
                    <Text style={{ fontSize: 10, fontWeight: '600', color: student.status === 'excellent' ? '#10b981' : student.status === 'on-track' ? '#3b82f6' : '#f59e0b', textTransform: 'capitalize' }}>
                      {student.status.replace('-', ' ')}
                    </Text>
                  </View>
                </View>
                <Text style={{ fontSize: 12, color: tc.textMuted }}>Batch {student.batch} • Goal: {student.goal}</Text>
              </View>
            </View>

            <View style={{ marginBottom: 16 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text style={{ fontSize: 12, color: tc.textMuted }}>Overall Progress</Text>
                <Text style={{ fontSize: 12, color: tc.text, fontWeight: '600' }}>{student.progress}%</Text>
              </View>
              <View style={{ height: 6, backgroundColor: theme === 'dark' ? '#334155' : '#e2e8f0', borderRadius: 3, overflow: 'hidden' }}>
                <View style={{ width: `${student.progress}%`, height: '100%', backgroundColor: '#7c3aed' }} />
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity onPress={() => onOpenChat({ requestId: student.requestId, studentId: student.studentId, studentName: student.name, initialTab: 'chat' })} style={{ flex: 1, backgroundColor: '#7c3aed', paddingVertical: 10, borderRadius: 10, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 6 }}>
                <Ionicons name="chatbubble" size={16} color="#fff" />
                <Text style={{ color: '#fff', fontWeight: '600', fontSize: 12 }}>Message</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => onOpenChat({ requestId: student.requestId, studentId: student.studentId, studentName: student.name, initialTab: 'schedule' })} style={{ flex: 1, backgroundColor: 'transparent', borderWidth: 1, borderColor: tc.cardBorder, paddingVertical: 10, borderRadius: 10, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 6 }}>
                <Ionicons name="calendar" size={16} color={tc.text} />
                <Text style={{ color: tc.text, fontWeight: '600', fontSize: 12 }}>Schedule</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

      </ScrollView>
      <AlumniBottomNav current="students" navigateTo={navigateTo} />
    </View>
  );
}

function MentorshipChatScreen({
  theme,
  role,
  initialTab,
  requestId,
  mentorId,
  mentorName,
  studentId,
  studentName,
  onBack
}: {
  theme: Theme;
  role: 'mentor' | 'student';
  initialTab?: 'chat' | 'schedule';
  requestId: string;
  mentorId: string;
  mentorName: string;
  studentId: string;
  studentName: string;
  onBack: () => void;
}) {
  const tc = getStudentTheme(theme);
  const currentUserId = role === 'mentor' ? mentorId : studentId;
  const isDemoUser = !currentUserId || currentUserId.startsWith('demo-user-id-');
  const [activeTab, setActiveTab] = useState<'chat' | 'schedule'>(initialTab ?? 'chat');
  const [chatId, setChatId] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ id: string; senderId: string; body: string; createdAt: string }>>([]);
  const [draft, setDraft] = useState('');
  const [sessions, setSessions] = useState<Array<{ id: string; scheduledAt: string; status: string }>>([]);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [selectedTime, setSelectedTime] = useState<'10:00' | '14:00' | '18:00'>('10:00');
  const scrollRef = useRef<ScrollView | null>(null);

  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  const days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + i);
    const label = d.toLocaleDateString(undefined, { weekday: 'short' });
    const day = String(d.getDate());
    return { date: d, label, day };
  });

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  };

  const refreshSessions = async (requestIdValue: string) => {
    if (isDemoUser) {
      setSessions([]);
      return;
    }
    const { data, error } = await supabase
      .from('mentorship_sessions')
      .select('id, scheduled_at, status')
      .eq('mentorship_request_id', requestIdValue)
      .order('scheduled_at', { ascending: true })
      .limit(20);

    if (!error) {
      const mapped = (data ?? []).map((row: any) => ({ id: row.id, scheduledAt: row.scheduled_at, status: row.status }));
      setSessions(mapped);
      return;
    }

    if (String(error.message || '').toLowerCase().includes('mentorship_request_id')) {
      const { data: fallbackData, error: fallbackError } = await supabase
        .from('mentorship_sessions')
        .select('id, scheduled_at, status')
        .eq('mentor_id', mentorId)
        .eq('student_id', studentId)
        .order('scheduled_at', { ascending: true })
        .limit(20);

      if (fallbackError) {
        setNotice((prev) => (prev ? `${prev}\n${fallbackError.message}` : fallbackError.message));
        return;
      }
      const mapped = (fallbackData ?? []).map((row: any) => ({ id: row.id, scheduledAt: row.scheduled_at, status: row.status }));
      setSessions(mapped);
      return;
    }

    setNotice((prev) => (prev ? `${prev}\n${error.message}` : error.message));
  };

  const refreshMessages = async (chatIdValue: string) => {
    if (isDemoUser) {
      setMessages([]);
      return;
    }
    const { data, error } = await supabase
      .from('mentorship_messages')
      .select('id, sender_id, body, created_at')
      .eq('chat_id', chatIdValue)
      .order('created_at', { ascending: true })
      .limit(200);

    if (error) {
      setNotice((prev) => (prev ? `${prev}\n${error.message}` : error.message));
      return;
    }
    const mapped = (data ?? []).map((row: any) => ({ id: row.id, senderId: row.sender_id, body: row.body, createdAt: row.created_at }));
    setMessages(mapped);
    requestAnimationFrame(() => scrollRef.current?.scrollToEnd({ animated: true }));
  };

  const ensureChat = async () => {
    if (isDemoUser) return;
    if (!requestId || !mentorId || !studentId) return;
    setLoading(true);
    setNotice('');
    try {
      const { data: existing, error: findError } = await supabase
        .from('mentorship_chats')
        .select('id')
        .eq('mentorship_request_id', requestId)
        .limit(1);

      if (findError) {
        setNotice(findError.message);
        return;
      }

      const existingId = (existing ?? [])?.[0]?.id ?? null;
      if (existingId) {
        setChatId(existingId);
        await refreshMessages(existingId);
        await refreshSessions(requestId);
        return;
      }

      const { data: created, error: createError } = await supabase
        .from('mentorship_chats')
        .insert({
          mentorship_request_id: requestId,
          mentor_id: mentorId,
          student_id: studentId
        })
        .select('id')
        .single();

      if (createError || !created?.id) {
        setNotice(createError?.message ?? 'Failed to create chat');
        return;
      }

      setChatId(created.id);
      await refreshMessages(created.id);
      await refreshSessions(requestId);
    } catch (e: any) {
      setNotice(e?.message ?? 'Failed to open chat');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    ensureChat();
  }, [requestId, mentorId, studentId, currentUserId]);

  useEffect(() => {
    if (isDemoUser) return;
    if (!chatId) return;
    const channel = supabase
      .channel(`mentorship-messages-${chatId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'mentorship_messages', filter: `chat_id=eq.${chatId}` },
        (payload: any) => {
          const next = payload?.new;
          if (!next?.id) return;
          setMessages((prev) => {
            if (prev.some((m) => m.id === next.id)) return prev;
            return [...prev, { id: next.id, senderId: next.sender_id, body: next.body, createdAt: next.created_at }];
          });
          requestAnimationFrame(() => scrollRef.current?.scrollToEnd({ animated: true }));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [chatId, isDemoUser]);

  useEffect(() => {
    if (isDemoUser) return;
    if (!requestId) return;
    const channel = supabase
      .channel(`mentorship-sessions-${requestId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'mentorship_sessions', filter: `${role === 'mentor' ? 'mentor_id' : 'student_id'}=eq.${role === 'mentor' ? mentorId : studentId}` },
        () => {
          refreshSessions(requestId);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [requestId, isDemoUser]);

  const sendMessage = async () => {
    const body = draft.trim();
    if (!body) return;
    if (isDemoUser) {
      Alert.alert('Sign in required', 'Please log in to use chat.');
      return;
    }
    if (!chatId) {
      Alert.alert('Chat not ready', 'Please try again in a moment.');
      return;
    }
    setDraft('');
    const { error } = await supabase.from('mentorship_messages').insert({
      chat_id: chatId,
      sender_id: currentUserId,
      body
    });
    if (error) {
      setDraft(body);
      Alert.alert('Send failed', error.message);
    }
  };

  const scheduleSession = async () => {
    if (role !== 'mentor') return;
    if (isDemoUser) {
      Alert.alert('Sign in required', 'Please log in as an alumni mentor to schedule sessions.');
      return;
    }
    const selected = days[selectedDayIndex]?.date ?? new Date();
    const [hh, mm] = selectedTime.split(':').map((v) => parseInt(v, 10));
    const scheduledAt = new Date(selected);
    scheduledAt.setHours(hh, mm, 0, 0);

    const basePayload = {
      mentor_id: mentorId,
      student_id: studentId,
      scheduled_at: scheduledAt.toISOString(),
      status: 'scheduled'
    };

    const { error } = await supabase.from('mentorship_sessions').insert({
      ...basePayload,
      mentorship_request_id: requestId
    });
    if (error) {
      if (String(error.message || '').toLowerCase().includes('mentorship_request_id')) {
        const { error: fallbackError } = await supabase.from('mentorship_sessions').insert(basePayload);
        if (fallbackError) {
          Alert.alert('Schedule failed', fallbackError.message);
          return;
        }
      } else {
        Alert.alert('Schedule failed', error.message);
        return;
      }
    }

    if (!isDemoUser && chatId) {
      const summary = `Session scheduled for ${formatTime(scheduledAt.toISOString())}`;
      await supabase.from('mentorship_messages').insert({
        chat_id: chatId,
        sender_id: mentorId,
        body: summary
      });
    }

    Alert.alert('Session scheduled', 'The session has been scheduled.');
    setActiveTab('chat');
  };

  const participantName = role === 'mentor' ? studentName : mentorName;

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <View style={{ paddingHorizontal: 16, paddingTop: 10, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: tc.cardBorder, backgroundColor: tc.cardBg }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <TouchableOpacity onPress={onBack} style={{ paddingVertical: 6, paddingRight: 12 }}>
            <Ionicons name="chevron-back" size={20} color={tc.text} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: tc.text }} numberOfLines={1}>{participantName}</Text>
            <Text style={{ fontSize: 11, color: tc.textMuted }} numberOfLines={1}>Mentorship Chat</Text>
          </View>
          <View style={{ width: 36 }} />
        </View>
        {role === 'mentor' ? (
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
            <TouchableOpacity onPress={() => setActiveTab('chat')} style={{ flex: 1, paddingVertical: 8, borderRadius: 10, backgroundColor: activeTab === 'chat' ? '#7c3aed' : 'transparent', borderWidth: 1, borderColor: tc.cardBorder, alignItems: 'center' }}>
              <Text style={{ fontSize: 12, fontWeight: '600', color: activeTab === 'chat' ? '#fff' : tc.text }}>Chat</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setActiveTab('schedule')} style={{ flex: 1, paddingVertical: 8, borderRadius: 10, backgroundColor: activeTab === 'schedule' ? '#7c3aed' : 'transparent', borderWidth: 1, borderColor: tc.cardBorder, alignItems: 'center' }}>
              <Text style={{ fontSize: 12, fontWeight: '600', color: activeTab === 'schedule' ? '#fff' : tc.text }}>Schedule</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>

      {notice ? (
        <View style={{ margin: 16, padding: 10, borderRadius: 12, backgroundColor: theme === 'dark' ? 'rgba(239,68,68,0.12)' : 'rgba(239,68,68,0.08)', borderWidth: 1, borderColor: tc.cardBorder }}>
          <Text style={{ fontSize: 11, color: tc.textMuted }}>{notice}</Text>
        </View>
      ) : null}

      {activeTab === 'schedule' && role === 'mentor' ? (
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
          <View style={{ backgroundColor: tc.cardBg, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, padding: 14, marginBottom: 12 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: tc.text, marginBottom: 10 }}>Pick a date</Text>
            <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
              {days.map((d, idx) => (
                <TouchableOpacity key={`${d.label}-${d.day}-${idx}`} onPress={() => setSelectedDayIndex(idx)} style={{ flexBasis: '22%', flexGrow: 1, minWidth: 72, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: idx === selectedDayIndex ? '#7c3aed' : tc.neutralBg, alignItems: 'center' }}>
                  <Text style={{ fontSize: 11, fontWeight: '700', color: idx === selectedDayIndex ? '#fff' : tc.text }}>{d.label}</Text>
                  <Text style={{ fontSize: 12, color: idx === selectedDayIndex ? '#fff' : tc.textMuted }}>{d.day}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={{ backgroundColor: tc.cardBg, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, padding: 14, marginBottom: 12 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: tc.text, marginBottom: 10 }}>Pick a time</Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {(['10:00', '14:00', '18:00'] as const).map((t) => (
                <TouchableOpacity key={t} onPress={() => setSelectedTime(t)} style={{ flex: 1, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: t === selectedTime ? '#7c3aed' : tc.neutralBg, alignItems: 'center' }}>
                  <Text style={{ fontSize: 12, fontWeight: '700', color: t === selectedTime ? '#fff' : tc.text }}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity disabled={loading} onPress={scheduleSession} style={{ marginTop: 12, opacity: loading ? 0.7 : 1 }}>
              <LinearGradient colors={['#7c3aed', '#6d28d9'] as const} style={{ height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 }}>
                <Ionicons name="calendar" size={16} color="#fff" />
                <Text style={{ color: '#fff', fontWeight: '700', fontSize: 12 }}>Confirm Schedule</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View style={{ backgroundColor: tc.cardBg, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, padding: 14 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: tc.text, marginBottom: 10 }}>Upcoming sessions</Text>
            {sessions.length === 0 ? (
              <Text style={{ fontSize: 11, color: tc.textMuted }}>No sessions scheduled yet.</Text>
            ) : sessions.map((s) => (
              <View key={s.id} style={{ padding: 12, borderRadius: 12, borderWidth: 1, borderColor: tc.cardBorder, backgroundColor: tc.neutralBg, marginBottom: 10 }}>
                <Text style={{ fontSize: 12, fontWeight: '700', color: tc.text }}>{formatTime(s.scheduledAt)}</Text>
                <Text style={{ fontSize: 10, color: tc.textMuted, marginTop: 4 }}>{String(s.status || 'scheduled').toUpperCase()}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      ) : (
        <>
          <ScrollView ref={(r) => { scrollRef.current = r; }} contentContainerStyle={{ padding: 16, paddingBottom: 110 }}>
            {sessions.length > 0 ? (
              <View style={{ marginBottom: 14, backgroundColor: tc.cardBg, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, padding: 12 }}>
                <Text style={{ fontSize: 12, fontWeight: '700', color: tc.text, marginBottom: 8 }}>Upcoming sessions</Text>
                {sessions.slice(0, 3).map((s) => (
                  <View key={s.id} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderTopWidth: 1, borderTopColor: 'transparent' }}>
                    <Text style={{ fontSize: 11, color: tc.text }}>{formatTime(s.scheduledAt)}</Text>
                    <View style={{ paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, backgroundColor: tc.badge.blue, borderWidth: 1, borderColor: tc.cardBorder }}>
                      <Text style={{ fontSize: 10, color: tc.badge.blueText }}>{String(s.status || 'scheduled')}</Text>
                    </View>
                  </View>
                ))}
              </View>
            ) : null}

            {loading && messages.length === 0 ? (
              <View style={{ padding: 16, borderRadius: 16, backgroundColor: tc.cardBg, borderWidth: 1, borderColor: tc.cardBorder }}>
                <Text style={{ fontSize: 12, color: tc.textMuted }}>Loading chat…</Text>
              </View>
            ) : null}

            {messages.length === 0 && !loading ? (
              <View style={{ padding: 16, borderRadius: 16, backgroundColor: tc.cardBg, borderWidth: 1, borderColor: tc.cardBorder }}>
                <Text style={{ fontSize: 12, color: tc.textMuted }}>No messages yet. Say hi!</Text>
              </View>
            ) : null}

            {messages.map((m) => {
              const isMine = m.senderId === currentUserId;
              return (
                <View key={m.id} style={{ alignSelf: isMine ? 'flex-end' : 'flex-start', maxWidth: '84%', marginBottom: 10 }}>
                  <View style={{ paddingHorizontal: 12, paddingVertical: 10, borderRadius: 14, backgroundColor: isMine ? '#7c3aed' : tc.cardBg, borderWidth: isMine ? 0 : 1, borderColor: tc.cardBorder }}>
                    <Text style={{ fontSize: 12, color: isMine ? '#fff' : tc.text }}>{m.body}</Text>
                    <Text style={{ fontSize: 9, color: isMine ? 'rgba(255,255,255,0.75)' : tc.textMuted, marginTop: 6 }}>{new Date(m.createdAt).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}</Text>
                  </View>
                </View>
              );
            })}
          </ScrollView>

          <View style={{ position: 'absolute', left: 0, right: 0, bottom: Platform.OS === 'android' ? 24 : 0, padding: 12, borderTopWidth: 1, borderTopColor: tc.cardBorder, backgroundColor: tc.cardBg }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{ flex: 1, borderWidth: 1, borderColor: tc.inputBorder, backgroundColor: tc.inputBg, borderRadius: 12, paddingHorizontal: 12, height: 44, justifyContent: 'center' }}>
                <TextInput
                  value={draft}
                  onChangeText={setDraft}
                  placeholder="Type a message…"
                  placeholderTextColor={tc.textMuted}
                  style={{ color: tc.text, fontSize: 12 }}
                />
              </View>
              <TouchableOpacity onPress={sendMessage} disabled={loading} style={{ opacity: loading ? 0.7 : 1 }}>
                <LinearGradient colors={['#7c3aed', '#6d28d9'] as const} style={{ width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="send" size={16} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
    </View>
  );
}

function AlumniReferralsScreen({ navigateTo, theme }: { navigateTo: (s: AlumniScreen) => void; theme: Theme }) {
  const tc = getStudentTheme(theme);
  
  const stats = { total: 12, success: 5, pending: 4, interview: 3 };
  
  const referrals = [
    { name: 'Priya Kumar', role: 'ML Intern', company: 'Google', status: 'accepted', date: '2 weeks ago', outcome: 'Got the offer!' },
    { name: 'Amit Patel', role: 'Software Engineer', company: 'Amazon', status: 'interviewing', date: '1 week ago', outcome: 'Final round' },
    { name: 'Lisa Wang', role: 'Data Analyst', company: 'Microsoft', status: 'pending', date: '3 days ago', outcome: 'Resume review' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, marginTop: 10 }}>
          <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text }}>Referrals</Text>
          <TouchableOpacity style={{ backgroundColor: '#7c3aed', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Ionicons name="add" size={16} color="#fff" />
            <Text style={{ color: '#fff', fontWeight: '600', fontSize: 12 }}>New Referral</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Grid */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
          <View style={{ width: '48%', backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="trophy" size={20} color="#7c3aed" style={{ marginBottom: 8 }} />
            <Text style={{ fontSize: 24, fontWeight: '700', color: '#7c3aed' }}>{stats.total}</Text>
            <Text style={{ fontSize: 12, color: tc.textMuted }}>Total Referrals</Text>
          </View>
          <View style={{ width: '48%', backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="checkmark-circle" size={20} color="#10b981" style={{ marginBottom: 8 }} />
            <Text style={{ fontSize: 24, fontWeight: '700', color: '#10b981' }}>{stats.success}</Text>
            <Text style={{ fontSize: 12, color: tc.textMuted }}>Successful</Text>
          </View>
          <View style={{ width: '48%', backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="time" size={20} color="#f59e0b" style={{ marginBottom: 8 }} />
            <Text style={{ fontSize: 24, fontWeight: '700', color: '#f59e0b' }}>{stats.pending}</Text>
            <Text style={{ fontSize: 12, color: tc.textMuted }}>Pending</Text>
          </View>
          <View style={{ width: '48%', backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="people" size={20} color="#3b82f6" style={{ marginBottom: 8 }} />
            <Text style={{ fontSize: 24, fontWeight: '700', color: '#3b82f6' }}>{stats.interview}</Text>
            <Text style={{ fontSize: 12, color: tc.textMuted }}>Interviewing</Text>
          </View>
        </View>

        {/* Referrals List */}
        <View>
          <Text style={{ fontSize: 18, fontWeight: '600', color: tc.text, marginBottom: 12 }}>Recent Referrals</Text>
          {referrals.map((ref, i) => (
            <View key={i} style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', marginBottom: 12 }}>
                <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(124,58,237,0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                  <Text style={{ color: '#7c3aed', fontWeight: '700' }}>{ref.name.charAt(0)}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 }}>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: tc.text }}>{ref.name}</Text>
                    <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, backgroundColor: ref.status === 'accepted' ? 'rgba(16,185,129,0.1)' : ref.status === 'interviewing' ? 'rgba(59,130,246,0.1)' : 'rgba(245,158,11,0.1)' }}>
                      <Text style={{ fontSize: 10, fontWeight: '600', color: ref.status === 'accepted' ? '#10b981' : ref.status === 'interviewing' ? '#3b82f6' : '#f59e0b', textTransform: 'capitalize' }}>
                        {ref.status}
                      </Text>
                    </View>
                  </View>
                  <Text style={{ fontSize: 12, color: tc.text }}>{ref.role}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 }}>
                    <Ionicons name="business" size={12} color={tc.textMuted} />
                    <Text style={{ fontSize: 12, color: tc.textMuted }}>{ref.company}</Text>
                  </View>
                </View>
              </View>
              
              <View style={{ backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : '#f1f5f9', padding: 8, borderRadius: 8, marginBottom: 8 }}>
                <Text style={{ fontSize: 10, color: tc.textMuted, marginBottom: 2 }}>Status Update</Text>
                <Text style={{ fontSize: 12, color: tc.text }}>{ref.outcome}</Text>
              </View>
              <Text style={{ fontSize: 10, color: tc.textMuted, textAlign: 'right' }}>Referred {ref.date}</Text>
            </View>
          ))}
        </View>

      </ScrollView>
      <AlumniBottomNav current="referrals" navigateTo={navigateTo} />
    </View>
  );
}

function AlumniProfileScreen({ navigateTo, theme, onLogout, profile }: { navigateTo: (s: AlumniScreen) => void; theme: Theme; onLogout: () => void; profile?: any }) {
  const tc = getStudentTheme(theme);
  
  const skills: string[] = profile?.skills ? profile.skills.split(',').map((s: string) => s.trim()) : ['Machine Learning', 'Python', 'System Design', 'Leadership'];
  const areas = ['Career Guidance', 'Technical Skills', 'Interview Prep'];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, marginTop: 10 }}>
          <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text }}>My Profile</Text>
          <TouchableOpacity style={{ backgroundColor: 'rgba(124,58,237,0.1)', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 }}>
            <Text style={{ color: '#7c3aed', fontWeight: '600', fontSize: 12 }}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Header */}
        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
            <View style={{ width: 70, height: 70, borderRadius: 35, backgroundColor: '#7c3aed', alignItems: 'center', justifyContent: 'center', marginRight: 16 }}>
              <Text style={{ color: '#fff', fontSize: 24, fontWeight: '700' }}>{(profile?.full_name || 'SC').charAt(0)}</Text>
            </View>
            <View>
              <Text style={{ fontSize: 20, fontWeight: '700', color: tc.text }}>{profile?.full_name || 'Alumni User'}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 }}>
                <View style={{ paddingHorizontal: 8, paddingVertical: 2, backgroundColor: 'rgba(124,58,237,0.1)', borderRadius: 6 }}>
                  <Text style={{ fontSize: 10, color: '#7c3aed', fontWeight: '600' }}>Alumni Mentor</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                  <Ionicons name="star" size={12} color="#f59e0b" />
                  <Text style={{ fontSize: 12, color: tc.text, fontWeight: '600' }}>4.9</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={{ gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Ionicons name="briefcase" size={16} color="#7c3aed" />
              <Text style={{ fontSize: 14, color: tc.text }}>{profile?.role_title || 'Senior Engineer'}</Text>
            </View>
            {profile?.company && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Ionicons name="business" size={16} color="#7c3aed" />
                <Text style={{ fontSize: 14, color: tc.text }}>{profile.company}</Text>
              </View>
            )}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Ionicons name="person-circle" size={16} color="#7c3aed" />
              <Text style={{ fontSize: 14, color: tc.text }}>{profile?.current_status || 'Working Professional'}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Ionicons name="call" size={16} color="#7c3aed" />
              <Text style={{ fontSize: 14, color: tc.text }}>{profile?.phone || 'Not provided'}</Text>
            </View>
          </View>
        </View>

        {/* Expertise */}
        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text, marginBottom: 12 }}>Technical Expertise</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {skills.map((skill, i) => (
              <View key={i} style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: 'rgba(124,58,237,0.3)', backgroundColor: 'rgba(124,58,237,0.05)' }}>
                <Text style={{ fontSize: 12, color: '#7c3aed' }}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Mentorship Areas */}
        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text, marginBottom: 12 }}>Mentorship Areas</Text>
          <View style={{ gap: 8 }}>
            {areas.map((area, i) => (
              <View key={i} style={{ padding: 12, borderRadius: 12, backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : '#f8fafc', flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#7c3aed', marginRight: 10 }} />
                <Text style={{ fontSize: 14, color: tc.text }}>{area}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Stats */}
        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text, marginBottom: 16 }}>Mentorship Impact</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ alignItems: 'center', flex: 1 }}>
              <Text style={{ fontSize: 24, fontWeight: '700', color: '#7c3aed' }}>47</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>Students Helped</Text>
            </View>
            <View style={{ alignItems: 'center', flex: 1 }}>
              <Text style={{ fontSize: 24, fontWeight: '700', color: '#7c3aed' }}>156</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>Total Sessions</Text>
            </View>
            <View style={{ alignItems: 'center', flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                <Ionicons name="star" size={16} color="#f59e0b" />
                <Text style={{ fontSize: 24, fontWeight: '700', color: '#7c3aed' }}>4.9</Text>
              </View>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>Avg Rating</Text>
            </View>
          </View>
        </View>

        {/* Settings & Logout */}
        <View style={{ gap: 12 }}>
          <TouchableOpacity style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Ionicons name="settings" size={20} color={tc.textMuted} />
              <Text style={{ fontSize: 14, color: tc.text }}>Account Settings</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={tc.textMuted} />
          </TouchableOpacity>
          
          <TouchableOpacity style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Ionicons name="help-circle" size={20} color={tc.textMuted} />
              <Text style={{ fontSize: 14, color: tc.text }}>Help & Support</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={tc.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity onPress={onLogout} style={{ backgroundColor: 'rgba(220,38,38,0.1)', padding: 16, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 12 }}>
            <Ionicons name="log-out" size={20} color="#dc2626" />
            <Text style={{ color: '#dc2626', fontWeight: '600', fontSize: 16 }}>Log Out</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
      <AlumniBottomNav current="profile" navigateTo={navigateTo} />
    </View>
  );
}

function IndustryDashboardScreen({ navigateTo, theme }: { navigateTo: (s: IndustryScreen) => void; theme: Theme }) {
  const tc = getStudentTheme(theme);
  
  const stats = [
    { label: 'Active Jobs', value: '12', icon: 'briefcase', color: '#3b82f6' },
    { label: 'New Applicants', value: '48', icon: 'people', color: '#10b981' },
    { label: 'Interviews', value: '8', icon: 'calendar', color: '#f59e0b' },
    { label: 'Hired', value: '3', icon: 'checkmark-circle', color: '#8b5cf6' }
  ];

  const recentJobs = [
    { title: 'Senior React Developer', type: 'Full-time', applicants: 15, status: 'Active' },
    { title: 'UX Designer Intern', type: 'Internship', applicants: 24, status: 'Active' },
    { title: 'Product Manager', type: 'Full-time', applicants: 8, status: 'Closing Soon' }
  ];

  const topCandidates = [
    { name: 'Rahul Sharma', role: 'Frontend Dev', match: 95 },
    { name: 'Priya Patel', role: 'Product Designer', match: 92 },
    { name: 'Amit Kumar', role: 'Full Stack', match: 88 }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, marginTop: 10 }}>
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text }}>Industry Dashboard</Text>
            <Text style={{ fontSize: 14, color: tc.textMuted }}>Manage your hiring pipeline</Text>
          </View>
          <TouchableOpacity onPress={() => navigateTo('settings')} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: tc.cardBg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="settings" size={20} color={tc.accent} />
          </TouchableOpacity>
        </View>

        {/* Stats Grid */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
          {stats.map((stat, i) => (
            <View key={i} style={{ width: '48%', backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Ionicons name={stat.icon as any} size={18} color={stat.color} />
                <Text style={{ fontSize: 12, color: tc.textMuted }}>{stat.label}</Text>
              </View>
              <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text }}>{stat.value}</Text>
            </View>
          ))}
        </View>

        {/* Active Job Postings */}
        <View style={{ marginBottom: 24 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: tc.text }}>Active Jobs</Text>
            <TouchableOpacity onPress={() => navigateTo('opportunities')}>
              <Text style={{ fontSize: 12, color: tc.accent }}>View All</Text>
            </TouchableOpacity>
          </View>
          {recentJobs.map((job, i) => (
            <View key={i} style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>{job.title}</Text>
                <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, backgroundColor: job.status === 'Active' ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)' }}>
                  <Text style={{ fontSize: 10, color: job.status === 'Active' ? '#10b981' : '#f59e0b', fontWeight: '600' }}>{job.status}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontSize: 12, color: tc.textMuted }}>{job.type}</Text>
                <Text style={{ fontSize: 12, color: tc.text, fontWeight: '500' }}>{job.applicants} Applicants</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Top Candidates */}
        <View>
          <Text style={{ fontSize: 18, fontWeight: '600', color: tc.text, marginBottom: 12 }}>Top Candidates</Text>
          {topCandidates.map((candidate, i) => (
            <View key={i} style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 10, flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(59,130,246,0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                <Text style={{ color: '#3b82f6', fontWeight: '700' }}>{candidate.name.charAt(0)}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>{candidate.name}</Text>
                <Text style={{ fontSize: 12, color: tc.textMuted }}>{candidate.role}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#10b981' }}>{candidate.match}%</Text>
                <Text style={{ fontSize: 10, color: tc.textMuted }}>Match</Text>
              </View>
            </View>
          ))}
        </View>

      </ScrollView>
      <IndustryBottomNav current="dashboard" navigateTo={navigateTo} />
    </View>
  );
}

function IndustryOpportunitiesScreen({ navigateTo, theme }: { navigateTo: (s: IndustryScreen) => void; theme: Theme }) {
  const tc = getStudentTheme(theme);
  
  const jobs = [
    { id: 1, title: 'Senior React Developer', type: 'Full-time', location: 'Remote', salary: '₹12-18 LPA', posted: '2 days ago', applicants: 15, status: 'Active' },
    { id: 2, title: 'UX Designer Intern', type: 'Internship', location: 'Bangalore', salary: '₹15-20k/mo', posted: '5 days ago', applicants: 24, status: 'Active' },
    { id: 3, title: 'Product Manager', type: 'Full-time', location: 'Mumbai', salary: '₹15-25 LPA', posted: '1 week ago', applicants: 8, status: 'Closing Soon' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, marginTop: 10 }}>
          <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text }}>Opportunities</Text>
          <TouchableOpacity style={{ backgroundColor: '#10b981', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Ionicons name="add" size={16} color="#fff" />
            <Text style={{ color: '#fff', fontWeight: '600', fontSize: 12 }}>Post Job</Text>
          </TouchableOpacity>
        </View>

        {jobs.map((job, i) => (
          <View key={i} style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ fontSize: 18, fontWeight: '600', color: tc.text, flex: 1 }}>{job.title}</Text>
              <TouchableOpacity>
                <Ionicons name="ellipsis-horizontal" size={20} color={tc.textMuted} />
              </TouchableOpacity>
            </View>
            
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#f3f4f6' }}>
                <Text style={{ fontSize: 10, color: tc.textMuted }}>{job.type}</Text>
              </View>
              <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#f3f4f6' }}>
                <Text style={{ fontSize: 10, color: tc.textMuted }}>{job.location}</Text>
              </View>
              <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#f3f4f6' }}>
                <Text style={{ fontSize: 10, color: tc.textMuted }}>{job.salary}</Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTopWidth: 1, borderTopColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#f3f4f6' }}>
              <View>
                <Text style={{ fontSize: 16, fontWeight: '700', color: tc.accent }}>{job.applicants}</Text>
                <Text style={{ fontSize: 10, color: tc.textMuted }}>Applicants</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ fontSize: 12, color: job.status === 'Active' ? '#10b981' : '#f59e0b', fontWeight: '600' }}>{job.status}</Text>
                <Text style={{ fontSize: 10, color: tc.textMuted }}>Posted {job.posted}</Text>
              </View>
            </View>
          </View>
        ))}

      </ScrollView>
      <IndustryBottomNav current="opportunities" navigateTo={navigateTo} />
    </View>
  );
}

function IndustryApplicantsScreen({ navigateTo, theme }: { navigateTo: (s: IndustryScreen) => void; theme: Theme }) {
  const tc = getStudentTheme(theme);
  
  const applicants = [
    { name: 'Rahul Sharma', role: 'Senior React Developer', match: 95, status: 'Interview', experience: '4 Years' },
    { name: 'Priya Patel', role: 'UX Designer Intern', match: 92, status: 'Review', experience: 'Fresher' },
    { name: 'Amit Kumar', role: 'Product Manager', match: 88, status: 'New', experience: '6 Years' },
    { name: 'Sneha Gupta', role: 'Senior React Developer', match: 75, status: 'Rejected', experience: '2 Years' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text, marginBottom: 24, marginTop: 10 }}>Candidates</Text>

        {/* Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
          {['All', 'New', 'Review', 'Interview', 'Shortlisted', 'Rejected'].map((filter, i) => (
            <TouchableOpacity key={i} style={{ marginRight: 10, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: i === 0 ? '#10b981' : 'transparent', borderWidth: 1, borderColor: i === 0 ? '#10b981' : tc.cardBorder }}>
              <Text style={{ color: i === 0 ? '#fff' : tc.text, fontWeight: '600', fontSize: 12 }}>{filter}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {applicants.map((applicant, i) => (
          <View key={i} style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', marginBottom: 12 }}>
              <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(16,185,129,0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                <Text style={{ color: '#10b981', fontWeight: '700', fontSize: 18 }}>{applicant.name.charAt(0)}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>{applicant.name}</Text>
                  <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, backgroundColor: 'rgba(16,185,129,0.1)' }}>
                    <Text style={{ fontSize: 10, color: '#10b981', fontWeight: '600' }}>{applicant.match}% Match</Text>
                  </View>
                </View>
                <Text style={{ fontSize: 12, color: tc.textMuted }}>{applicant.role} • {applicant.experience}</Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity style={{ flex: 1, backgroundColor: '#10b981', paddingVertical: 10, borderRadius: 10, alignItems: 'center' }}>
                <Text style={{ color: '#fff', fontWeight: '600', fontSize: 12 }}>View Profile</Text>
              </TouchableOpacity>
              <TouchableOpacity style={{ flex: 1, backgroundColor: 'transparent', borderWidth: 1, borderColor: tc.cardBorder, paddingVertical: 10, borderRadius: 10, alignItems: 'center' }}>
                <Text style={{ color: tc.text, fontWeight: '600', fontSize: 12 }}>Schedule</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

      </ScrollView>
      <IndustryBottomNav current="applicants" navigateTo={navigateTo} />
    </View>
  );
}

function IndustryInsightsScreen({ navigateTo, theme }: { navigateTo: (s: IndustryScreen) => void; theme: Theme }) {
  const tc = getStudentTheme(theme);
  
  const skillsDemand = [
    { skill: 'React Native', demand: 85, trend: '+12%' },
    { skill: 'Node.js', demand: 78, trend: '+8%' },
    { skill: 'Python', demand: 92, trend: '+15%' },
    { skill: 'UI/UX', demand: 65, trend: '+5%' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text, marginBottom: 24, marginTop: 10 }}>Talent Insights</Text>

        {/* Market Overview */}
        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 24 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text, marginBottom: 16 }}>Market Demand Overview</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 24, fontWeight: '700', color: '#10b981' }}>High</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>Tech Demand</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 24, fontWeight: '700', color: '#3b82f6' }}>₹12L</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>Avg Salary</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 24, fontWeight: '700', color: '#f59e0b' }}>15d</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>Time to Hire</Text>
            </View>
          </View>
        </View>

        {/* Skills Analysis */}
        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 24 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text, marginBottom: 16 }}>Top Skills in Demand</Text>
          <View style={{ gap: 16 }}>
            {skillsDemand.map((item, i) => (
              <View key={i}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                  <Text style={{ fontSize: 12, color: tc.text, fontWeight: '600' }}>{item.skill}</Text>
                  <Text style={{ fontSize: 12, color: '#10b981', fontWeight: '600' }}>{item.trend}</Text>
                </View>
                <View style={{ height: 8, backgroundColor: theme === 'dark' ? '#334155' : '#e2e8f0', borderRadius: 4, overflow: 'hidden' }}>
                  <View style={{ width: `${item.demand}%`, height: '100%', backgroundColor: '#10b981' }} />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* AI Recommendation */}
        <View style={{ backgroundColor: theme === 'dark' ? 'rgba(16,185,129,0.1)' : '#ecfdf5', padding: 20, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(16,185,129,0.2)' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Ionicons name="bulb" size={20} color="#10b981" />
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#10b981' }}>AI Recommendation</Text>
          </View>
          <Text style={{ fontSize: 14, color: tc.text, lineHeight: 20 }}>
            "Candidates with <Text style={{ fontWeight: '700' }}>Full Stack</Text> projects in their portfolio have a <Text style={{ fontWeight: '700' }}>40% higher</Text> success rate in interviews. Consider adding a portfolio review stage."
          </Text>
        </View>

      </ScrollView>
      <IndustryBottomNav current="ai-intelligence" navigateTo={navigateTo} />
    </View>
  );
}

function IndustrySettingsScreen({ navigateTo, theme, onLogout, profile }: { navigateTo: (s: IndustryScreen) => void; theme: Theme; onLogout: () => void; profile?: any }) {
  const tc = getStudentTheme(theme);
  
  const settingsSections = [
    {
      title: 'Company Information',
      items: [
        { label: 'Company Name', value: profile?.company_name || 'TechCorp Solutions', icon: 'business' },
        { label: 'HR Email', value: profile?.hr_name ? `${profile.hr_name.toLowerCase().replace(/\s+/g, '.')}@${profile.domain?.toLowerCase() || 'company'}.com` : 'hr@techcorp.com', icon: 'mail' },
        { label: 'Subscription', value: 'Premium Recruiter Plan', icon: 'card' },
        { label: 'Domain', value: profile?.domain || 'Technology', icon: 'globe' },
        { label: 'Website', value: profile?.website || 'www.techcorp.com', icon: 'link' }
      ]
    },
    {
      title: 'Appearance',
      items: [
        { label: 'Theme', value: theme === 'dark' ? 'Professional Dark' : 'Clean Light', icon: theme === 'dark' ? 'moon' : 'sunny' }
      ]
    },
    {
      title: 'Notifications',
      items: [
        { label: 'Email Notifications', value: 'Enabled', icon: 'mail-unread', toggle: true },
        { label: 'Push Alerts', value: 'Enabled', icon: 'notifications', toggle: true }
      ]
    }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24, marginTop: 10 }}>
          <TouchableOpacity onPress={() => navigateTo('dashboard')} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: tc.cardBg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="arrow-back" size={20} color={tc.accent} />
          </TouchableOpacity>
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text }}>Settings</Text>
            <Text style={{ fontSize: 14, color: tc.textMuted }}>Manage preferences</Text>
          </View>
        </View>

        {settingsSections.map((section, i) => (
          <View key={i} style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Ionicons name="settings-outline" size={20} color={tc.accent} />
              <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>{section.title}</Text>
            </View>
            <View style={{ gap: 16 }}>
              {section.items.map((item, j) => (
                <View key={j} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : '#f1f5f9', alignItems: 'center', justifyContent: 'center' }}>
                      <Ionicons name={item.icon as any} size={18} color={tc.textMuted} />
                    </View>
                    <View>
                      <Text style={{ fontSize: 12, color: tc.textMuted }}>{item.label}</Text>
                      <Text style={{ fontSize: 14, color: tc.text, fontWeight: '500' }}>{item.value}</Text>
                    </View>
                  </View>
                  {'toggle' in item && item.toggle ? (
                    <Switch value={true} trackColor={{ false: '#767577', true: tc.accent }} thumbColor={'#f4f3f4'} />
                  ) : null}
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* Security Section */}
        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Ionicons name="shield-checkmark" size={20} color={tc.accent} />
            <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>Security</Text>
          </View>
          <TouchableOpacity style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#f1f5f9' }}>
            <Text style={{ fontSize: 14, color: tc.text }}>Change Password</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ paddingVertical: 12 }}>
            <Text style={{ fontSize: 14, color: tc.text }}>Two-Factor Authentication</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={onLogout} style={{ backgroundColor: 'rgba(220,38,38,0.1)', padding: 16, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 8 }}>
          <Ionicons name="log-out" size={20} color="#dc2626" />
          <Text style={{ color: '#dc2626', fontWeight: '600', fontSize: 16 }}>Log Out</Text>
        </TouchableOpacity>

      </ScrollView>
      <IndustryBottomNav current="settings" navigateTo={navigateTo} />
    </View>
  );
}

function InstituteDashboardScreen({ navigateTo, theme }: { navigateTo: (s: InstituteScreen) => void; theme: Theme }) {
  const tc = getStudentTheme(theme);
  
  const metrics = {
    students: { total: 2450, active: 1823, percent: 74 },
    alumni: { total: 680, active: 412, percent: 61 },
    placements: { current: 156, target: 200, percent: 78 }
  };

  const quickActions = [
    { icon: 'people', label: 'Users', screen: 'user-management' as InstituteScreen },
    { icon: 'analytics', label: 'Analytics', screen: 'analytics' as InstituteScreen },
    { icon: 'bulb', label: 'AI Insights', screen: 'ai-intelligence' as InstituteScreen },
    { icon: 'trophy', label: 'Outcomes', screen: 'outcomes' as InstituteScreen }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, marginTop: 10 }}>
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text }}>Institute Dashboard</Text>
            <Text style={{ fontSize: 14, color: tc.textMuted }}>MIT College of Engineering</Text>
          </View>
          <TouchableOpacity onPress={() => navigateTo('settings')} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: tc.cardBg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="settings" size={20} color={tc.accent} />
          </TouchableOpacity>
        </View>

        {/* Metrics Grid */}
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
          <View style={{ flex: 1, backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <Ionicons name="people" size={16} color={tc.accent} />
              <Text style={{ fontSize: 12, color: tc.textMuted }}>Students</Text>
            </View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text, marginBottom: 8 }}>{metrics.students.total}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View style={{ flex: 1, height: 4, backgroundColor: theme === 'dark' ? '#334155' : '#e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
                <View style={{ width: `${metrics.students.percent}%`, height: '100%', backgroundColor: '#3b82f6' }} />
              </View>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>{metrics.students.percent}%</Text>
            </View>
          </View>
          <View style={{ flex: 1, backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <Ionicons name="school" size={16} color={tc.accent} />
              <Text style={{ fontSize: 12, color: tc.textMuted }}>Alumni</Text>
            </View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text, marginBottom: 8 }}>{metrics.alumni.total}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View style={{ flex: 1, height: 4, backgroundColor: theme === 'dark' ? '#334155' : '#e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
                <View style={{ width: `${metrics.alumni.percent}%`, height: '100%', backgroundColor: '#8b5cf6' }} />
              </View>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>{metrics.alumni.percent}%</Text>
            </View>
          </View>
        </View>

        {/* Placement Summary */}
        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Ionicons name="trophy" size={20} color="#f59e0b" />
            <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>Placement Summary 2025-26</Text>
          </View>
          <View style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ fontSize: 12, color: tc.textMuted }}>Progress</Text>
              <Text style={{ fontSize: 12, color: tc.text, fontWeight: '600' }}>{metrics.placements.current} / {metrics.placements.target}</Text>
            </View>
            <View style={{ height: 8, backgroundColor: theme === 'dark' ? '#334155' : '#e2e8f0', borderRadius: 4, overflow: 'hidden' }}>
              <View style={{ width: `${metrics.placements.percent}%`, height: '100%', backgroundColor: '#f59e0b' }} />
            </View>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#f1f5f9', paddingTop: 16 }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: tc.accent }}>156</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>Placed</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: tc.accent }}>89</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>In Process</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: tc.accent }}>12</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>Offers</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text, marginBottom: 12 }}>Quick Actions</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {quickActions.map((action, i) => (
              <TouchableOpacity key={i} onPress={() => navigateTo(action.screen)} style={{ width: '48%', backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, alignItems: 'center' }}>
                <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#f1f5f9', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
                  <Ionicons name={action.icon as any} size={20} color={tc.accent} />
                </View>
                <Text style={{ fontSize: 12, fontWeight: '600', color: tc.text }}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

      </ScrollView>
      <InstituteBottomNav current="dashboard" navigateTo={navigateTo} />
    </View>
  );
}

function InstituteUserManagementScreen({ navigateTo, theme }: { navigateTo: (s: InstituteScreen) => void; theme: Theme }) {
  const tc = getStudentTheme(theme);
  
  const stats = { total: 2450, students: 2300, staff: 150, pending: 12 };
  
  const users = [
    { name: 'Dr. Sarah Chen', role: 'Faculty', dept: 'Computer Science', status: 'active', email: 'sarah.c@mit.edu' },
    { name: 'Rahul Kumar', role: 'Student', dept: 'Mechanical', status: 'active', email: 'rahul.k@mit.edu' },
    { name: 'Priya Sharma', role: 'Student', dept: 'Electronics', status: 'pending', email: 'priya.s@mit.edu' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24, marginTop: 10 }}>
          <TouchableOpacity onPress={() => navigateTo('dashboard')} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: tc.cardBg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="arrow-back" size={20} color={tc.accent} />
          </TouchableOpacity>
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text }}>User Management</Text>
            <Text style={{ fontSize: 14, color: tc.textMuted }}>Manage students, faculty & staff</Text>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 24 }}>
          <View style={{ flex: 1, backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
            <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text }}>{stats.total}</Text>
            <Text style={{ fontSize: 12, color: tc.textMuted }}>Total Users</Text>
          </View>
          <View style={{ flex: 1, backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
            <Text style={{ fontSize: 24, fontWeight: '700', color: '#f59e0b' }}>{stats.pending}</Text>
            <Text style={{ fontSize: 12, color: tc.textMuted }}>Pending Approval</Text>
          </View>
        </View>

        {/* Filters */}
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
          {['All Users', 'Students', 'Faculty', 'Staff'].map((filter, i) => (
            <TouchableOpacity key={i} style={{ paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: i === 0 ? tc.accent : 'transparent', borderWidth: 1, borderColor: i === 0 ? tc.accent : tc.cardBorder }}>
              <Text style={{ color: i === 0 ? '#fff' : tc.text, fontWeight: '600', fontSize: 12 }}>{filter}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* User List */}
        <View>
          {users.map((user, i) => (
            <View key={i} style={{ backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(37,99,235,0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                  <Text style={{ color: '#2563eb', fontWeight: '700' }}>{user.name.charAt(0)}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>{user.name}</Text>
                    <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, backgroundColor: user.status === 'active' ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)' }}>
                      <Text style={{ fontSize: 10, color: user.status === 'active' ? '#10b981' : '#f59e0b', fontWeight: '600', textTransform: 'capitalize' }}>{user.status}</Text>
                    </View>
                  </View>
                  <Text style={{ fontSize: 12, color: tc.textMuted }}>{user.role} • {user.dept}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#f1f5f9', paddingTop: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Ionicons name="mail" size={14} color={tc.textMuted} />
                  <Text style={{ fontSize: 12, color: tc.textMuted }}>{user.email}</Text>
                </View>
                <TouchableOpacity>
                  <Ionicons name="ellipsis-horizontal" size={20} color={tc.textMuted} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

      </ScrollView>
      <InstituteBottomNav current="user-management" navigateTo={navigateTo} />
    </View>
  );
}

function InstituteAnalyticsScreen({ navigateTo, theme }: { navigateTo: (s: InstituteScreen) => void; theme: Theme }) {
  const tc = getStudentTheme(theme);
  
  const stats = [
    { label: 'Avg Attendance', value: '87%', trend: '+2.4%', color: '#10b981' },
    { label: 'Course Completion', value: '92%', trend: '+1.2%', color: '#3b82f6' },
    { label: 'Avg CGPA', value: '8.4', trend: '+0.2', color: '#8b5cf6' },
    { label: 'Risk Students', value: '45', trend: '-5', color: '#f59e0b' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24, marginTop: 10 }}>
          <TouchableOpacity onPress={() => navigateTo('dashboard')} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: tc.cardBg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="arrow-back" size={20} color={tc.accent} />
          </TouchableOpacity>
          <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text }}>Academic Analytics</Text>
        </View>

        {/* Key Metrics Grid */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
          {stats.map((stat, i) => (
            <View key={i} style={{ width: '48%', backgroundColor: tc.cardBg, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: tc.cardBorder }}>
              <Text style={{ fontSize: 24, fontWeight: '700', color: stat.color }}>{stat.value}</Text>
              <Text style={{ fontSize: 12, color: tc.textMuted, marginBottom: 8 }}>{stat.label}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Ionicons name={stat.trend.startsWith('+') ? 'trending-up' : 'trending-down'} size={12} color={stat.color} />
                <Text style={{ fontSize: 10, color: stat.color, fontWeight: '600' }}>{stat.trend} vs last sem</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Department Performance */}
        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Ionicons name="bar-chart" size={20} color={tc.accent} />
            <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>Department Performance</Text>
          </View>
          
          <View style={{ gap: 16 }}>
            {[
              { dept: 'Computer Science', score: 92, color: '#3b82f6' },
              { dept: 'Electronics', score: 85, color: '#10b981' },
              { dept: 'Mechanical', score: 78, color: '#f59e0b' },
              { dept: 'Civil', score: 74, color: '#ef4444' }
            ].map((item, i) => (
              <View key={i}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                  <Text style={{ fontSize: 12, color: tc.text, fontWeight: '600' }}>{item.dept}</Text>
                  <Text style={{ fontSize: 12, color: tc.textMuted }}>{item.score}%</Text>
                </View>
                <View style={{ height: 8, backgroundColor: theme === 'dark' ? '#334155' : '#e2e8f0', borderRadius: 4, overflow: 'hidden' }}>
                  <View style={{ width: `${item.score}%`, height: '100%', backgroundColor: item.color }} />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* AI Insights Card */}
        <View style={{ backgroundColor: theme === 'dark' ? 'rgba(124,58,237,0.1)' : '#f3e8ff', padding: 20, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(124,58,237,0.2)' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Ionicons name="bulb" size={20} color="#7c3aed" />
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#7c3aed' }}>AI Insight</Text>
          </View>
          <Text style={{ fontSize: 14, color: tc.text, lineHeight: 20 }}>
            "Computer Science department shows a <Text style={{ fontWeight: '700' }}>15% increase</Text> in project completion rates. Recommend sharing their mentorship model with other departments."
          </Text>
        </View>

      </ScrollView>
      <InstituteBottomNav current="analytics" navigateTo={navigateTo} />
    </View>
  );
}

function InstituteOutcomesScreen({ navigateTo, theme }: { navigateTo: (s: InstituteScreen) => void; theme: Theme }) {
  const tc = getStudentTheme(theme);
  
  const placementStats = { total: 189, target: 220, percent: 86, avg: '8.5 LPA', high: '42 LPA' };
  
  const batchOutcomes = [
    { batch: '2024', placed: 189, total: 220, percent: 86 },
    { batch: '2023', placed: 175, total: 210, percent: 83 },
    { batch: '2022', placed: 168, total: 200, percent: 84 }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24, marginTop: 10 }}>
          <TouchableOpacity onPress={() => navigateTo('dashboard')} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: tc.cardBg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="arrow-back" size={20} color={tc.accent} />
          </TouchableOpacity>
          <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text }}>Outcomes & Placements</Text>
        </View>

        {/* Overview Card */}
        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Ionicons name="briefcase" size={20} color={tc.accent} />
            <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>Placement Statistics 2024</Text>
          </View>
          
          <View style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ fontSize: 12, color: tc.textMuted }}>Overall Progress</Text>
              <Text style={{ fontSize: 12, color: tc.text, fontWeight: '600' }}>{placementStats.total} / {placementStats.target}</Text>
            </View>
            <View style={{ height: 8, backgroundColor: theme === 'dark' ? '#334155' : '#e2e8f0', borderRadius: 4, overflow: 'hidden' }}>
              <View style={{ width: `${placementStats.percent}%`, height: '100%', backgroundColor: '#10b981' }} />
            </View>
            <Text style={{ fontSize: 10, color: tc.textMuted, marginTop: 4 }}>{placementStats.percent}% placed</Text>
          </View>

          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1, padding: 12, borderRadius: 12, backgroundColor: theme === 'dark' ? 'rgba(16,185,129,0.1)' : '#ecfdf5', alignItems: 'center' }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: '#10b981' }}>{placementStats.total}</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>Placed</Text>
            </View>
            <View style={{ flex: 1, padding: 12, borderRadius: 12, backgroundColor: theme === 'dark' ? 'rgba(59,130,246,0.1)' : '#eff6ff', alignItems: 'center' }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: '#3b82f6' }}>{placementStats.avg}</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>Avg Package</Text>
            </View>
            <View style={{ flex: 1, padding: 12, borderRadius: 12, backgroundColor: theme === 'dark' ? 'rgba(245,158,11,0.1)' : '#fffbeb', alignItems: 'center' }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: '#f59e0b' }}>{placementStats.high}</Text>
              <Text style={{ fontSize: 10, color: tc.textMuted }}>Highest</Text>
            </View>
          </View>
        </View>

        {/* Batch-wise Trends */}
        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Ionicons name="trending-up" size={20} color={tc.accent} />
            <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>Batch-wise Outcomes</Text>
          </View>
          
          <View style={{ gap: 16 }}>
            {batchOutcomes.map((batch, i) => (
              <View key={i}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                  <Text style={{ fontSize: 14, color: tc.text, fontWeight: '600' }}>Batch {batch.batch}</Text>
                  <Text style={{ fontSize: 12, color: tc.textMuted }}>{batch.percent}% Success</Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <View style={{ flex: 1, flexDirection: 'row', gap: 12 }}>
                    <View>
                      <Text style={{ fontSize: 16, color: '#10b981', fontWeight: '700' }}>{batch.placed}</Text>
                      <Text style={{ fontSize: 10, color: tc.textMuted }}>Placed</Text>
                    </View>
                    <View>
                      <Text style={{ fontSize: 16, color: tc.text, fontWeight: '700' }}>{batch.total}</Text>
                      <Text style={{ fontSize: 10, color: tc.textMuted }}>Total</Text>
                    </View>
                  </View>
                  <View style={{ width: 60, height: 60, borderRadius: 30, borderWidth: 4, borderColor: theme === 'dark' ? '#334155' : '#e2e8f0', alignItems: 'center', justifyContent: 'center' }}>
                    <View style={{ position: 'absolute', top: -4, left: -4, width: 60, height: 60, borderRadius: 30, borderWidth: 4, borderColor: '#8b5cf6', borderLeftColor: 'transparent', borderBottomColor: 'transparent', transform: [{ rotate: '45deg' }] }} />
                    <Text style={{ fontSize: 12, fontWeight: '700', color: '#8b5cf6' }}>{batch.percent}%</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Top Recruiters */}
        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text, marginBottom: 12 }}>Top Recruiters</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {['Google', 'Microsoft', 'Amazon', 'Meta', 'Adobe'].map((company, i) => (
              <View key={i} style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : '#f1f5f9', borderWidth: 1, borderColor: tc.cardBorder }}>
                <Text style={{ fontSize: 12, color: tc.text, fontWeight: '600' }}>{company}</Text>
              </View>
            ))}
          </View>
        </View>

      </ScrollView>
      <InstituteBottomNav current="outcomes" navigateTo={navigateTo} />
    </View>
  );
}

function InstituteSettingsScreen({ navigateTo, theme, onLogout, profile }: { navigateTo: (s: InstituteScreen) => void; theme: Theme; onLogout: () => void; profile?: any }) {
  const tc = getStudentTheme(theme);
  
  const settingsSections = [
    {
      title: 'Account Information',
      items: [
        { label: 'Institution Name', value: profile?.institute_name || 'MIT College of Engineering', icon: 'school' },
        { label: 'Admin Email', value: profile?.admin_name ? `admin.${profile.admin_name.toLowerCase().replace(/\s+/g, '.')}@mit.edu` : 'admin@mitcoe.edu', icon: 'mail' },
        { label: 'License Type', value: 'Enterprise Plan', icon: 'card' }
      ]
    },
    {
      title: 'Appearance',
      items: [
        { label: 'Theme', value: theme === 'dark' ? 'Professional Dark' : 'Clean Light', icon: theme === 'dark' ? 'moon' : 'sunny' }
      ]
    },
    {
      title: 'Notifications',
      items: [
        { label: 'Email Notifications', value: 'Enabled', icon: 'mail-unread', toggle: true },
        { label: 'Push Alerts', value: 'Enabled', icon: 'notifications', toggle: true }
      ]
    }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24, marginTop: 10 }}>
          <TouchableOpacity onPress={() => navigateTo('dashboard')} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: tc.cardBg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: tc.cardBorder }}>
            <Ionicons name="arrow-back" size={20} color={tc.accent} />
          </TouchableOpacity>
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: tc.text }}>Settings</Text>
            <Text style={{ fontSize: 14, color: tc.textMuted }}>Manage preferences</Text>
          </View>
        </View>

        {settingsSections.map((section, i) => (
          <View key={i} style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Ionicons name="settings-outline" size={20} color={tc.accent} />
              <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>{section.title}</Text>
            </View>
            <View style={{ gap: 16 }}>
              {section.items.map((item, j) => (
                <View key={j} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : '#f1f5f9', alignItems: 'center', justifyContent: 'center' }}>
                      <Ionicons name={item.icon as any} size={18} color={tc.textMuted} />
                    </View>
                    <View>
                      <Text style={{ fontSize: 12, color: tc.textMuted }}>{item.label}</Text>
                      <Text style={{ fontSize: 14, color: tc.text, fontWeight: '500' }}>{item.value}</Text>
                    </View>
                  </View>
                  {'toggle' in item && item.toggle ? (
                    <Switch value={true} trackColor={{ false: '#767577', true: tc.accent }} thumbColor={'#f4f3f4'} />
                  ) : null}
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* Security Section */}
        <View style={{ backgroundColor: tc.cardBg, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: tc.cardBorder, marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Ionicons name="shield-checkmark" size={20} color={tc.accent} />
            <Text style={{ fontSize: 16, fontWeight: '600', color: tc.text }}>Security</Text>
          </View>
          <TouchableOpacity style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#f1f5f9' }}>
            <Text style={{ fontSize: 14, color: tc.text }}>Change Password</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ paddingVertical: 12 }}>
            <Text style={{ fontSize: 14, color: tc.text }}>Two-Factor Authentication</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={onLogout} style={{ backgroundColor: 'rgba(220,38,38,0.1)', padding: 16, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 8 }}>
          <Ionicons name="log-out" size={20} color="#dc2626" />
          <Text style={{ color: '#dc2626', fontWeight: '600', fontSize: 16 }}>Log Out</Text>
        </TouchableOpacity>

      </ScrollView>
      <InstituteBottomNav current="settings" navigateTo={navigateTo} />
    </View>
  );
}

function AlumniCreateAccountScreen({ onNext, onBack }: { onNext: (userId: string) => void; onBack?: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const submit = async () => {
    if (!email || !password || !confirm) { Alert.alert('Missing fields', 'Please fill all fields'); return; }
    if (password !== confirm) { Alert.alert('Password mismatch', 'Passwords do not match'); return; }
    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) { Alert.alert('Sign up failed', error.message); return; }
      const { data: userData } = await supabase.auth.getUser();
      const uid = userData?.user?.id; if (!uid) { Alert.alert('Check email to confirm account.'); return; }
      onNext(uid);
    } catch (e: any) { Alert.alert('Error', e?.message || 'Something went wrong'); } finally { setLoading(false); }
  };
  return (
    <ScrollView contentContainerStyle={[styles.scrollPad, { paddingBottom: 90 }]}>      
      <View style={[styles.card, styles.cardLight, styles.cardShadow]}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={{ alignSelf: 'flex-start', marginBottom: 16 }}>
            <Ionicons name="arrow-back" size={24} color="#1f2937" />
          </TouchableOpacity>
        )}
        <Text style={styles.h2}>Alumni Create Account</Text>
        <InputRow icon="mail" value={email} onChangeText={setEmail} placeholder="alumni@company.com" keyboardType="email-address" />
        <InputRow icon="lock-closed" value={password} onChangeText={setPassword} placeholder="Password" secure />
        <InputRow icon="lock-closed" value={confirm} onChangeText={setConfirm} placeholder="Confirm Password" secure />
        <TouchableOpacity style={styles.primaryBtn} onPress={submit} disabled={loading}>
          <Text style={styles.primaryBtnText}>{loading ? 'Creating…' : 'Continue'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
function AlumniDetailsScreen({ userId, onFinish }: { userId: string; onFinish: (data: any) => void }) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [yearsExp, setYearsExp] = useState('');
  const [skills, setSkills] = useState('');
  const [mentor, setMentor] = useState(true);
  const [aspirantStatus, setAspirantStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [isWorking, setIsWorking] = useState(true);

  const submit = async () => {
    if (!fullName) { Alert.alert('Missing fields', 'Please enter your full name'); return; }
    if (isWorking && (!company || !roleTitle)) { Alert.alert('Missing fields', 'Please fill Company and Role'); return; }
    if (!isWorking && !aspirantStatus) { Alert.alert('Missing fields', 'Please enter your current preparation status'); return; }
    
    const profileData = {
      full_name: fullName,
      phone,
      company: isWorking ? company : null,
      role_title: isWorking ? roleTitle : 'Aspirant',
      years_experience: yearsExp ? parseInt(yearsExp, 10) : null,
      skills,
      willing_to_mentor: mentor,
      current_status: isWorking ? 'Working Professional' : aspirantStatus,
    };

    setLoading(true);
    try {
      const { error } = await supabase.from('alumni_profiles').upsert({
        user_id: userId,
        ...profileData
      }, { onConflict: 'user_id' });
      
      if (error) { 
        // Fallback: If the column 'current_status' doesn't exist yet, try saving without it
        if (error.message && error.message.includes('current_status')) {
            const { current_status, ...rest } = profileData;
            const { error: retryError } = await supabase.from('alumni_profiles').upsert({
                user_id: userId,
                ...rest
            }, { onConflict: 'user_id' });
            
            if (retryError) { Alert.alert('Save failed', retryError.message); return; }
        } else {
            Alert.alert('Save failed', error.message); return; 
        }
      }
      onFinish(profileData);
    } catch (e: any) { Alert.alert('Error', e?.message || 'Something went wrong'); } finally { setLoading(false); }
  };
  return (
    <ScrollView contentContainerStyle={[styles.scrollPad, { paddingBottom: 90 }]}>      
      <View style={[styles.card, styles.cardLight, styles.cardShadow]}>        
        <Text style={styles.h2}>Alumni Details</Text>
        <InputRow icon="person" value={fullName} onChangeText={setFullName} placeholder="Full Name" />
        <InputRow icon="call" value={phone} onChangeText={setPhone} placeholder="Phone Number" keyboardType="phone-pad" />
        
        <View style={[styles.inputRow, { backgroundColor: 'rgba(243,244,246,1)', borderColor: 'rgba(0,0,0,0.08)' }] }>
          <Ionicons name="briefcase" size={18} color={'#2563eb'} style={styles.inputIcon} />
          <Text style={styles.textDark}>Currently Working</Text>
          <Switch value={isWorking} onValueChange={setIsWorking} style={{ marginLeft: 'auto' }} />
        </View>

        {isWorking ? (
          <>
            <InputRow icon="business" value={company} onChangeText={setCompany} placeholder="Company" />
            <InputRow icon="briefcase" value={roleTitle} onChangeText={setRoleTitle} placeholder="Role Title" />
          </>
        ) : (
          <InputRow icon="school" value={aspirantStatus} onChangeText={setAspirantStatus} placeholder="Preparing for (e.g. UPSC, GATE, CAT)" />
        )}

        <InputRow icon="calendar" value={yearsExp} onChangeText={setYearsExp} placeholder="Years of Experience" keyboardType="numeric" />
        <InputRow icon="construct" value={skills} onChangeText={setSkills} placeholder="Skills (comma-separated)" />
        <View style={[styles.inputRow, { backgroundColor: 'rgba(243,244,246,1)', borderColor: 'rgba(0,0,0,0.08)' }] }>
          <Ionicons name="hand-left" size={18} color={'#2563eb'} style={styles.inputIcon} />
          <Text style={styles.textDark}>Willing to Mentor</Text>
          <Switch value={mentor} onValueChange={setMentor} style={{ marginLeft: 'auto' }} />
        </View>
        <TouchableOpacity style={styles.primaryBtn} onPress={submit} disabled={loading}>
          <Text style={styles.primaryBtnText}>{loading ? 'Saving…' : 'Finish'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
function IndustryCreateAccountScreen({ onNext, onBack }: { onNext: (userId: string) => void; onBack?: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const submit = async () => {
    if (!email || !password || !confirm) { Alert.alert('Missing fields', 'Please fill all fields'); return; }
    if (password !== confirm) { Alert.alert('Password mismatch', 'Passwords do not match'); return; }
    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) { Alert.alert('Sign up failed', error.message); return; }
      const { data: userData } = await supabase.auth.getUser();
      const uid = userData?.user?.id; if (!uid) { Alert.alert('Check email to confirm account.'); return; }
      onNext(uid);
    } catch (e: any) { Alert.alert('Error', e?.message || 'Something went wrong'); } finally { setLoading(false); }
  };
  return (
    <ScrollView contentContainerStyle={[styles.scrollPad, { paddingBottom: 90 }]}>      
      <View style={[styles.card, styles.cardLight, styles.cardShadow]}>        
        {onBack && (
          <TouchableOpacity onPress={onBack} style={{ alignSelf: 'flex-start', marginBottom: 16 }}>
            <Ionicons name="arrow-back" size={24} color="#1f2937" />
          </TouchableOpacity>
        )}
        <Text style={styles.h2}>Industry Create Account</Text>
        <InputRow icon="mail" value={email} onChangeText={setEmail} placeholder="hr@company.com" keyboardType="email-address" />
        <InputRow icon="lock-closed" value={password} onChangeText={setPassword} placeholder="Password" secure />
        <InputRow icon="lock-closed" value={confirm} onChangeText={setConfirm} placeholder="Confirm Password" secure />
        <TouchableOpacity style={styles.primaryBtn} onPress={submit} disabled={loading}>
          <Text style={styles.primaryBtnText}>{loading ? 'Creating…' : 'Continue'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
function IndustryDetailsScreen({ userId, onFinish }: { userId: string; onFinish: (data: any) => void }) {
  const [companyName, setCompanyName] = useState('');
  const [hrName, setHrName] = useState('');
  const [phone, setPhone] = useState('');
  const [domain, setDomain] = useState('');
  const [website, setWebsite] = useState('');
  const [loading, setLoading] = useState(false);
  const submit = async () => {
    if (!companyName || !hrName) { Alert.alert('Missing fields', 'Please fill required details'); return; }
    
    const profileData = {
      company_name: companyName,
      hr_name: hrName,
      phone,
      domain,
      website
    };

    setLoading(true);
    try {
      const { error } = await supabase.from('industry_profiles').upsert({
        user_id: userId,
        ...profileData
      }, { onConflict: 'user_id' });
      if (error) { Alert.alert('Save failed', error.message); return; }
      onFinish(profileData);
    } catch (e: any) { Alert.alert('Error', e?.message || 'Something went wrong'); } finally { setLoading(false); }
  };
  return (
    <ScrollView contentContainerStyle={[styles.scrollPad, { paddingBottom: 90 }]}>      
      <View style={[styles.card, styles.cardLight, styles.cardShadow]}>        
        <Text style={styles.h2}>Company Details</Text>
        <InputRow icon="business" value={companyName} onChangeText={setCompanyName} placeholder="Company Name" />
        <InputRow icon="person" value={hrName} onChangeText={setHrName} placeholder="HR / Recruiter Name" />
        <InputRow icon="call" value={phone} onChangeText={setPhone} placeholder="Phone Number" keyboardType="phone-pad" />
        <InputRow icon="globe" value={domain} onChangeText={setDomain} placeholder="Domain / Sector" />
        <InputRow icon="link" value={website} onChangeText={setWebsite} placeholder="Company Website" />
        <TouchableOpacity style={styles.primaryBtn} onPress={submit} disabled={loading}>
          <Text style={styles.primaryBtnText}>{loading ? 'Saving…' : 'Finish'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
function InstituteCreateAccountScreen({ onNext, onBack }: { onNext: (userId: string) => void; onBack?: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const submit = async () => {
    if (!email || !password || !confirm) { Alert.alert('Missing fields', 'Please fill all fields'); return; }
    if (password !== confirm) { Alert.alert('Password mismatch', 'Passwords do not match'); return; }
    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) { Alert.alert('Sign up failed', error.message); return; }
      const { data: userData } = await supabase.auth.getUser();
      const uid = userData?.user?.id; if (!uid) { Alert.alert('Check email to confirm account.'); return; }
      onNext(uid);
    } catch (e: any) { Alert.alert('Error', e?.message || 'Something went wrong'); } finally { setLoading(false); }
  };
  return (
    <ScrollView contentContainerStyle={[styles.scrollPad, { paddingBottom: 90 }]}>      
      <View style={[styles.card, styles.cardLight, styles.cardShadow]}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={{ alignSelf: 'flex-start', marginBottom: 16 }}>
            <Ionicons name="arrow-back" size={24} color="#1f2937" />
          </TouchableOpacity>
        )}
        <Text style={styles.h2}>Institute Create Account</Text>
        <InputRow icon="mail" value={email} onChangeText={setEmail} placeholder="admin@institute.edu" keyboardType="email-address" />
        <InputRow icon="lock-closed" value={password} onChangeText={setPassword} placeholder="Password" secure />
        <InputRow icon="lock-closed" value={confirm} onChangeText={setConfirm} placeholder="Confirm Password" secure />
        <TouchableOpacity style={styles.primaryBtn} onPress={submit} disabled={loading}>
          <Text style={styles.primaryBtnText}>{loading ? 'Creating…' : 'Continue'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
function InstituteDetailsScreen({ userId, onFinish }: { userId: string; onFinish: (data: any) => void }) {
  const [instituteName, setInstituteName] = useState('');
  const [adminName, setAdminName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('');
  const [loading, setLoading] = useState(false);
  const submit = async () => {
    if (!instituteName || !adminName) { Alert.alert('Missing fields', 'Please fill required details'); return; }
    
    const profileData = {
      institute_name: instituteName,
      admin_name: adminName,
      phone,
      department
    };

    setLoading(true);
    try {
      const { error } = await supabase.from('institute_profiles').upsert({
        user_id: userId,
        ...profileData
      }, { onConflict: 'user_id' });
      if (error) { Alert.alert('Save failed', error.message); return; }
      onFinish(profileData);
    } catch (e: any) { Alert.alert('Error', e?.message || 'Something went wrong'); } finally { setLoading(false); }
  };
  return (
    <ScrollView contentContainerStyle={[styles.scrollPad, { paddingBottom: 90 }]}>      
      <View style={[styles.card, styles.cardLight, styles.cardShadow]}>        
        <Text style={styles.h2}>Institute Details</Text>
        <InputRow icon="business" value={instituteName} onChangeText={setInstituteName} placeholder="Institute Name" />
        <InputRow icon="person" value={adminName} onChangeText={setAdminName} placeholder="Admin Name" />
        <InputRow icon="call" value={phone} onChangeText={setPhone} placeholder="Phone Number" keyboardType="phone-pad" />
        <InputRow icon="library" value={department} onChangeText={setDepartment} placeholder="Department" />
        <TouchableOpacity style={styles.primaryBtn} onPress={submit} disabled={loading}>
          <Text style={styles.primaryBtnText}>{loading ? 'Saving…' : 'Finish'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
