CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.student_profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  login_email TEXT,
  phone TEXT,
  institute TEXT,
  location TEXT,
  department TEXT,
  stream TEXT,
  current_academic_year TEXT,
  passout_year TEXT,
  residential_status TEXT,
  currently_pursuing BOOLEAN,
  interested_domains TEXT[],
  certifications JSONB,
  projects JSONB,
  internships JSONB,
  achievements JSONB,
  social_links JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  phone TEXT,
  institute_name TEXT,
  location TEXT,
  department TEXT,
  interests TEXT,
  currently_pursuing BOOLEAN,
  current_academic_year TEXT,
  passout_year INTEGER,
  residential_status TEXT,
  technical_skills TEXT,
  skill_level TEXT,
  certifications JSONB,
  interested_domains TEXT[],
  career_preference TEXT,
  academic_achievements TEXT[],
  projects JSONB,
  internship_experience JSONB,
  soft_skills JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.alumni_profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  role_title TEXT,
  years_experience INTEGER,
  skills TEXT,
  willing_to_mentor BOOLEAN DEFAULT FALSE,
  current_status TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'alumni_profiles' AND column_name = 'current_status'
  ) THEN
    ALTER TABLE public.alumni_profiles ADD COLUMN current_status TEXT;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS public.industry_profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  hr_name TEXT,
  phone TEXT,
  domain TEXT,
  website TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.institute_profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  institute_name TEXT NOT NULL,
  admin_name TEXT,
  phone TEXT,
  department TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.mentorship_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID REFERENCES public.student_profiles(user_id) ON DELETE CASCADE,
  mentor_id UUID REFERENCES public.alumni_profiles(user_id) ON DELETE CASCADE,
  message TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'mentorship_requests_status_check'
  ) THEN
    ALTER TABLE public.mentorship_requests
    ADD CONSTRAINT mentorship_requests_status_check
    CHECK (status IN ('pending', 'accepted', 'rejected'));
  END IF;
END $$;

ALTER TABLE public.student_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alumni_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.industry_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.institute_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentorship_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.student_profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.student_profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.student_profiles;
CREATE POLICY "Public profiles are viewable by everyone" ON public.student_profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile" ON public.student_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own profile" ON public.student_profiles FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view their own profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profiles" ON public.profiles;
CREATE POLICY "Users can view their own profiles" ON public.profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own profiles" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own profiles" ON public.profiles FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Public alumni profiles are viewable by everyone" ON public.alumni_profiles;
DROP POLICY IF EXISTS "Users can insert their own alumni profile" ON public.alumni_profiles;
DROP POLICY IF EXISTS "Users can update their own alumni profile" ON public.alumni_profiles;
CREATE POLICY "Public alumni profiles are viewable by everyone" ON public.alumni_profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own alumni profile" ON public.alumni_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own alumni profile" ON public.alumni_profiles FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Public industry profiles are viewable by everyone" ON public.industry_profiles;
DROP POLICY IF EXISTS "Users can insert their own industry profile" ON public.industry_profiles;
DROP POLICY IF EXISTS "Users can update their own industry profile" ON public.industry_profiles;
CREATE POLICY "Public industry profiles are viewable by everyone" ON public.industry_profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own industry profile" ON public.industry_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own industry profile" ON public.industry_profiles FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Public institute profiles are viewable by everyone" ON public.institute_profiles;
DROP POLICY IF EXISTS "Users can insert their own institute profile" ON public.institute_profiles;
DROP POLICY IF EXISTS "Users can update their own institute profile" ON public.institute_profiles;
CREATE POLICY "Public institute profiles are viewable by everyone" ON public.institute_profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own institute profile" ON public.institute_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own institute profile" ON public.institute_profiles FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Mentorship requests are viewable by owner" ON public.mentorship_requests;
DROP POLICY IF EXISTS "Students can create mentorship requests" ON public.mentorship_requests;
DROP POLICY IF EXISTS "Mentors can update request status" ON public.mentorship_requests;
CREATE POLICY "Mentorship requests are viewable by owner" ON public.mentorship_requests FOR SELECT USING (auth.uid() = student_id OR auth.uid() = mentor_id);
CREATE POLICY "Students can create mentorship requests" ON public.mentorship_requests FOR INSERT WITH CHECK (auth.uid() = student_id);
CREATE POLICY "Mentors can update request status" ON public.mentorship_requests FOR UPDATE USING (auth.uid() = mentor_id) WITH CHECK (auth.uid() = mentor_id);

CREATE UNIQUE INDEX IF NOT EXISTS mentorship_requests_unique_pending
ON public.mentorship_requests (student_id, mentor_id)
WHERE status = 'pending';

ALTER TABLE public.mentorship_requests
  DROP CONSTRAINT IF EXISTS mentorship_requests_student_id_fkey;

ALTER TABLE public.mentorship_requests
  ADD CONSTRAINT mentorship_requests_student_id_fkey
  FOREIGN KEY (student_id)
  REFERENCES public.profiles(user_id)
  ON DELETE CASCADE;

DO $$
BEGIN
  BEGIN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.mentorship_requests;
  EXCEPTION
    WHEN duplicate_object THEN
      NULL;
  END;
END $$;

CREATE TABLE IF NOT EXISTS public.mentorship_chats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  mentorship_request_id UUID NOT NULL REFERENCES public.mentorship_requests(id) ON DELETE CASCADE,
  mentor_id UUID NOT NULL REFERENCES public.alumni_profiles(user_id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS mentorship_chats_unique_request
ON public.mentorship_chats (mentorship_request_id);

CREATE TABLE IF NOT EXISTS public.mentorship_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  chat_id UUID NOT NULL REFERENCES public.mentorship_chats(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS mentorship_messages_chat_created_idx
ON public.mentorship_messages (chat_id, created_at);

CREATE TABLE IF NOT EXISTS public.mentorship_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  mentorship_request_id UUID NOT NULL REFERENCES public.mentorship_requests(id) ON DELETE CASCADE,
  mentor_id UUID NOT NULL REFERENCES public.alumni_profiles(user_id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  scheduled_at TIMESTAMPTZ NOT NULL,
  status TEXT DEFAULT 'scheduled',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.mentorship_sessions
  DROP CONSTRAINT IF EXISTS mentorship_sessions_student_id_fkey;

ALTER TABLE public.mentorship_sessions
  ADD CONSTRAINT mentorship_sessions_student_id_fkey
  FOREIGN KEY (student_id)
  REFERENCES public.profiles(user_id)
  ON DELETE CASCADE;

ALTER TABLE public.mentorship_sessions
  DROP CONSTRAINT IF EXISTS mentorship_sessions_mentor_id_fkey;

ALTER TABLE public.mentorship_sessions
  ADD CONSTRAINT mentorship_sessions_mentor_id_fkey
  FOREIGN KEY (mentor_id)
  REFERENCES public.alumni_profiles(user_id)
  ON DELETE CASCADE;

-- Career Roadmap & Smart Resume Tables --

CREATE TABLE IF NOT EXISTS public.student_roadmap_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID REFERENCES public.student_profiles(user_id) ON DELETE CASCADE,
  domain_id TEXT NOT NULL,
  node_id TEXT NOT NULL,
  status TEXT CHECK (status IN ('completed', 'in_progress', 'skipped')) DEFAULT 'completed',
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, domain_id, node_id)
);

CREATE TABLE IF NOT EXISTS public.student_resume_states (
  student_id UUID PRIMARY KEY REFERENCES public.student_profiles(user_id) ON DELETE CASCADE,
  template_id TEXT DEFAULT 'modern',
  personal_info JSONB DEFAULT '{}'::jsonb,
  education JSONB DEFAULT '[]'::jsonb,
  experience JSONB DEFAULT '[]'::jsonb,
  skills TEXT DEFAULT '',
  achievements TEXT DEFAULT '',
  custom_projects JSONB DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.student_roadmap_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_resume_states ENABLE ROW LEVEL SECURITY;

-- Roadmap Policies
CREATE POLICY "Roadmap progress is viewable by owner" ON public.student_roadmap_progress
  FOR SELECT USING (auth.uid() = student_id);

CREATE POLICY "Users can insert their own roadmap progress" ON public.student_roadmap_progress
  FOR INSERT WITH CHECK (auth.uid() = student_id);

CREATE POLICY "Users can update their own roadmap progress" ON public.student_roadmap_progress
  FOR UPDATE USING (auth.uid() = student_id) WITH CHECK (auth.uid() = student_id);

CREATE POLICY "Users can delete their own roadmap progress" ON public.student_roadmap_progress
  FOR DELETE USING (auth.uid() = student_id);

-- Resume Policies
CREATE POLICY "Resume state is viewable by owner" ON public.student_resume_states
  FOR SELECT USING (auth.uid() = student_id);

CREATE POLICY "Users can insert their own resume state" ON public.student_resume_states
  FOR INSERT WITH CHECK (auth.uid() = student_id);

CREATE POLICY "Users can update their own resume state" ON public.student_resume_states
  FOR UPDATE USING (auth.uid() = student_id) WITH CHECK (auth.uid() = student_id);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'mentorship_sessions_status_check'
  ) THEN
    ALTER TABLE public.mentorship_sessions
    ADD CONSTRAINT mentorship_sessions_status_check
    CHECK (status IN ('scheduled', 'cancelled', 'completed'));
  END IF;
END $$;

ALTER TABLE public.mentorship_chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentorship_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentorship_sessions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Mentorship chats are viewable by participants" ON public.mentorship_chats;
DROP POLICY IF EXISTS "Participants can create mentorship chats" ON public.mentorship_chats;
CREATE POLICY "Mentorship chats are viewable by participants"
ON public.mentorship_chats
FOR SELECT
USING (auth.uid() = mentor_id OR auth.uid() = student_id);
CREATE POLICY "Participants can create mentorship chats"
ON public.mentorship_chats
FOR INSERT
WITH CHECK (auth.uid() = mentor_id OR auth.uid() = student_id);

DROP POLICY IF EXISTS "Mentorship messages are viewable by chat participants" ON public.mentorship_messages;
DROP POLICY IF EXISTS "Chat participants can send messages" ON public.mentorship_messages;
CREATE POLICY "Mentorship messages are viewable by chat participants"
ON public.mentorship_messages
FOR SELECT
USING (
  EXISTS (
    SELECT 1
    FROM public.mentorship_chats c
    WHERE c.id = chat_id
      AND (auth.uid() = c.mentor_id OR auth.uid() = c.student_id)
  )
);
CREATE POLICY "Chat participants can send messages"
ON public.mentorship_messages
FOR INSERT
WITH CHECK (
  auth.uid() = sender_id
  AND EXISTS (
    SELECT 1
    FROM public.mentorship_chats c
    WHERE c.id = chat_id
      AND (auth.uid() = c.mentor_id OR auth.uid() = c.student_id)
  )
);

DROP POLICY IF EXISTS "Mentorship sessions are viewable by participants" ON public.mentorship_sessions;
DROP POLICY IF EXISTS "Mentors can create sessions" ON public.mentorship_sessions;
DROP POLICY IF EXISTS "Mentors can update sessions" ON public.mentorship_sessions;
CREATE POLICY "Mentorship sessions are viewable by participants"
ON public.mentorship_sessions
FOR SELECT
USING (auth.uid() = mentor_id OR auth.uid() = student_id);
CREATE POLICY "Mentors can create sessions"
ON public.mentorship_sessions
FOR INSERT
WITH CHECK (auth.uid() = mentor_id);
CREATE POLICY "Mentors can update sessions"
ON public.mentorship_sessions
FOR UPDATE
USING (auth.uid() = mentor_id)
WITH CHECK (auth.uid() = mentor_id);

DO $$
BEGIN
  BEGIN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.mentorship_messages;
  EXCEPTION
    WHEN duplicate_object THEN
      NULL;
  END;
  BEGIN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.mentorship_sessions;
  EXCEPTION
    WHEN duplicate_object THEN
      NULL;
  END;
END $$;

NOTIFY pgrst, 'reload schema';
CREATE TABLE IF NOT EXISTS public.mentorship_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  mentorship_request_id UUID NOT NULL REFERENCES public.mentorship_requests(id) ON DELETE CASCADE,
  mentor_id UUID NOT NULL REFERENCES public.alumni_profiles(user_id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  scheduled_at TIMESTAMPTZ NOT NULL,
  status TEXT DEFAULT 'scheduled',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.mentorship_sessions
  DROP CONSTRAINT IF EXISTS mentorship_sessions_student_id_fkey;

ALTER TABLE public.mentorship_sessions
  ADD CONSTRAINT mentorship_sessions_student_id_fkey
  FOREIGN KEY (student_id)
  REFERENCES public.profiles(user_id)
  ON DELETE CASCADE;

ALTER TABLE public.mentorship_sessions
  DROP CONSTRAINT IF EXISTS mentorship_sessions_mentor_id_fkey;

ALTER TABLE public.mentorship_sessions
  ADD CONSTRAINT mentorship_sessions_mentor_id_fkey
  FOREIGN KEY (mentor_id)
  REFERENCES public.alumni_profiles(user_id)
  ON DELETE CASCADE;