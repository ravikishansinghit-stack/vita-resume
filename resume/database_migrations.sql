-- =====================================================
-- VitaBuilder Enhanced Features Database Schema
-- =====================================================

-- 1. Job Applications Tracker Table
CREATE TABLE IF NOT EXISTS job_applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    resume_id UUID REFERENCES resumes(id) ON DELETE SET NULL,
    
    -- Job Details
    company_name VARCHAR(255) NOT NULL,
    job_title VARCHAR(255) NOT NULL,
    job_description TEXT,
    job_url TEXT,
    location VARCHAR(255),
    salary_range VARCHAR(100),
    
    -- Application Status
    status VARCHAR(50) DEFAULT 'applied' CHECK (status IN ('wishlist', 'applied', 'interviewing', 'offer', 'rejected', 'accepted', 'withdrawn')),
    application_date DATE,
    
    -- Interview Details
    interview_dates JSONB DEFAULT '[]',
    interview_notes TEXT,
    
    -- Offer Details
    offer_amount DECIMAL(12, 2),
    offer_details JSONB,
    
    -- Tracking
    follow_up_date DATE,
    notes TEXT,
    contacts JSONB DEFAULT '[]',
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. ATS Score History Table
CREATE TABLE IF NOT EXISTS ats_score_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    
    -- Score Details
    score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
    industry VARCHAR(100),
    job_description_hash VARCHAR(64), -- To track unique job descriptions
    
    -- Detailed Analysis
    keyword_matches JSONB,
    missing_keywords JSONB,
    formatting_score INTEGER,
    content_score INTEGER,
    suggestions JSONB,
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Resume Customization Settings Table
CREATE TABLE IF NOT EXISTS resume_customization (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE UNIQUE,
    
    -- Color Theme
    primary_color VARCHAR(7) DEFAULT '#2563eb',
    secondary_color VARCHAR(7) DEFAULT '#1e40af',
    accent_color VARCHAR(7) DEFAULT '#3b82f6',
    text_color VARCHAR(7) DEFAULT '#1f2937',
    
    -- Font Settings
    heading_font VARCHAR(100) DEFAULT 'Inter',
    body_font VARCHAR(100) DEFAULT 'Inter',
    font_size VARCHAR(20) DEFAULT 'medium',
    
    -- Section Order
    section_order JSONB DEFAULT '["personal", "summary", "experience", "education", "skills", "certifications", "projects"]',
    
    -- Layout Settings
    layout_style VARCHAR(50) DEFAULT 'single-column',
    spacing VARCHAR(20) DEFAULT 'normal',
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. AI Writing Suggestions Cache Table
CREATE TABLE IF NOT EXISTS ai_writing_cache (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    
    -- Input Context
    job_title VARCHAR(255) NOT NULL,
    company_name VARCHAR(255),
    context_type VARCHAR(50) CHECK (context_type IN ('bullet_point', 'summary', 'achievement', 'skill_description')),
    input_text TEXT,
    
    -- AI Output
    suggestions JSONB NOT NULL,
    
    -- Usage Tracking
    used BOOLEAN DEFAULT FALSE,
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() + INTERVAL '30 days'
);

-- 5. Cover Letters Table
CREATE TABLE IF NOT EXISTS cover_letters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    resume_id UUID REFERENCES resumes(id) ON DELETE SET NULL,
    job_application_id UUID REFERENCES job_applications(id) ON DELETE SET NULL,
    
    -- Content
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() + INTERVAL '90 days'
);

-- =====================================================
-- Indexes for Performance
-- =====================================================

CREATE INDEX idx_job_applications_user_id ON job_applications(user_id);
CREATE INDEX idx_job_applications_status ON job_applications(status);
CREATE INDEX idx_job_applications_application_date ON job_applications(application_date DESC);

CREATE INDEX idx_ats_history_resume_id ON ats_score_history(resume_id);
CREATE INDEX idx_ats_history_user_id ON ats_score_history(user_id);
CREATE INDEX idx_ats_history_created_at ON ats_score_history(created_at DESC);

CREATE INDEX idx_resume_customization_resume_id ON resume_customization(resume_id);

CREATE INDEX idx_ai_cache_user_id ON ai_writing_cache(user_id);
CREATE INDEX idx_ai_cache_expires_at ON ai_writing_cache(expires_at);

CREATE INDEX idx_cover_letters_user_id ON cover_letters(user_id);
CREATE INDEX idx_cover_letters_resume_id ON cover_letters(resume_id);

-- =====================================================
-- Row Level Security (RLS) Policies
-- =====================================================

-- Job Applications RLS
ALTER TABLE job_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own job applications"
    ON job_applications FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own job applications"
    ON job_applications FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own job applications"
    ON job_applications FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own job applications"
    ON job_applications FOR DELETE
    USING (auth.uid() = user_id);

-- ATS Score History RLS
ALTER TABLE ats_score_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own ATS history"
    ON ats_score_history FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own ATS history"
    ON ats_score_history FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Resume Customization RLS
ALTER TABLE resume_customization ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view customization for their resumes"
    ON resume_customization FOR SELECT
    USING (EXISTS (
        SELECT 1 FROM resumes 
        WHERE resumes.id = resume_customization.resume_id 
        AND resumes.user_id = auth.uid()
    ));

CREATE POLICY "Users can insert customization for their resumes"
    ON resume_customization FOR INSERT
    WITH CHECK (EXISTS (
        SELECT 1 FROM resumes 
        WHERE resumes.id = resume_customization.resume_id 
        AND resumes.user_id = auth.uid()
    ));

CREATE POLICY "Users can update customization for their resumes"
    ON resume_customization FOR UPDATE
    USING (EXISTS (
        SELECT 1 FROM resumes 
        WHERE resumes.id = resume_customization.resume_id 
        AND resumes.user_id = auth.uid()
    ));

-- AI Writing Cache RLS
ALTER TABLE ai_writing_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own AI cache"
    ON ai_writing_cache FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own AI cache"
    ON ai_writing_cache FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Cover Letters RLS
ALTER TABLE cover_letters ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own cover letters"
    ON cover_letters FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own cover letters"
    ON cover_letters FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own cover letters"
    ON cover_letters FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own cover letters"
    ON cover_letters FOR DELETE
    USING (auth.uid() = user_id);

-- =====================================================
-- Cleanup Functions
-- =====================================================

-- Function to cleanup expired AI cache
CREATE OR REPLACE FUNCTION cleanup_expired_ai_cache()
RETURNS void AS $$
BEGIN
    DELETE FROM ai_writing_cache WHERE expires_at < NOW();
END;
$$ LANGUAGE plpgsql;

-- Function to cleanup expired cover letters
CREATE OR REPLACE FUNCTION cleanup_expired_cover_letters()
RETURNS void AS $$
BEGIN
    DELETE FROM cover_letters WHERE expires_at < NOW();
END;
$$ LANGUAGE plpgsql;
