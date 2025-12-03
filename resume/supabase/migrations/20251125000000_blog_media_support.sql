/*
  # Blog Media Support Enhancement
  
  1. Changes
    - Add featured_image column for blog post images
    - Add media_urls column for additional images/videos
    - Add video_url column for embedded videos
    - Add ad_placement column for ad configuration
    - Add slug column for SEO-friendly URLs
    - Add view_count column for analytics
    - Add reading_time column for user experience
    
  2. Security
    - Maintain existing RLS policies
*/

-- Add new columns to blogs table
DO $$
BEGIN
  -- Add featured_image if not exists
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blogs' AND column_name = 'featured_image'
  ) THEN
    ALTER TABLE public.blogs ADD COLUMN featured_image TEXT;
  END IF;

  -- Add media_urls if not exists (array of image/video URLs)
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blogs' AND column_name = 'media_urls'
  ) THEN
    ALTER TABLE public.blogs ADD COLUMN media_urls TEXT[];
  END IF;

  -- Add video_url if not exists
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blogs' AND column_name = 'video_url'
  ) THEN
    ALTER TABLE public.blogs ADD COLUMN video_url TEXT;
  END IF;

  -- Add ad_placement if not exists
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blogs' AND column_name = 'ad_placement'
  ) THEN
    ALTER TABLE public.blogs ADD COLUMN ad_placement JSONB DEFAULT '{"enabled": true, "positions": ["top", "middle", "bottom"]}'::jsonb;
  END IF;

  -- Add slug if not exists
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blogs' AND column_name = 'slug'
  ) THEN
    ALTER TABLE public.blogs ADD COLUMN slug TEXT;
  END IF;

  -- Add view_count if not exists
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blogs' AND column_name = 'view_count'
  ) THEN
    ALTER TABLE public.blogs ADD COLUMN view_count INTEGER DEFAULT 0;
  END IF;

  -- Add reading_time if not exists (in minutes)
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blogs' AND column_name = 'reading_time'
  ) THEN
    ALTER TABLE public.blogs ADD COLUMN reading_time INTEGER DEFAULT 5;
  END IF;

  -- Add tags if not exists
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blogs' AND column_name = 'tags'
  ) THEN
    ALTER TABLE public.blogs ADD COLUMN tags TEXT[];
  END IF;
END $$;

-- Create index on slug for faster lookups
CREATE INDEX IF NOT EXISTS idx_blogs_slug ON public.blogs(slug);

-- Create index on view_count for analytics
CREATE INDEX IF NOT EXISTS idx_blogs_view_count ON public.blogs(view_count DESC);
