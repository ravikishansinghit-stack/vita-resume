-- Enable public access to resumes via a share link
-- 1. Add is_public column to resumes table
ALTER TABLE public.resumes 
ADD COLUMN IF NOT EXISTS is_public BOOLEAN DEFAULT false;

-- 2. Add policy to allow public read access to resumes marked as public
-- Note: We use a DO block to avoid errors if policy already exists
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'resumes' AND policyname = 'Public resumes are viewable by everyone'
    ) THEN
        CREATE POLICY "Public resumes are viewable by everyone"
        ON public.resumes FOR SELECT
        USING (is_public = true);
    END IF;
END $$;

-- 3. Ensure RLS is enabled (it should be already, but just in case)
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;
