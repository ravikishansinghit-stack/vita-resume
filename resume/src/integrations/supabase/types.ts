export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      ai_writing_cache: {
        Row: {
          id: string
          user_id: string
          job_title: string
          company_name: string | null
          context_type: 'bullet_point' | 'summary' | 'achievement' | 'skill_description'
          input_text: string | null
          suggestions: Json
          used: boolean
          created_at: string
          expires_at: string
        }
        Insert: {
          id?: string
          user_id: string
          job_title: string
          company_name?: string | null
          context_type: 'bullet_point' | 'summary' | 'achievement' | 'skill_description'
          input_text?: string | null
          suggestions: Json
          used?: boolean
          created_at?: string
          expires_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          job_title?: string
          company_name?: string | null
          context_type?: 'bullet_point' | 'summary' | 'achievement' | 'skill_description'
          input_text?: string | null
          suggestions?: Json
          used?: boolean
          created_at?: string
          expires_at?: string
        }
        Relationships: []
      }
      ats_score_history: {
        Row: {
          id: string
          resume_id: string
          user_id: string
          score: number
          industry: string | null
          job_description_hash: string | null
          keyword_matches: Json | null
          missing_keywords: Json | null
          formatting_score: number | null
          content_score: number | null
          suggestions: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          resume_id: string
          user_id: string
          score: number
          industry?: string | null
          job_description_hash?: string | null
          keyword_matches?: Json | null
          missing_keywords?: Json | null
          formatting_score?: number | null
          content_score?: number | null
          suggestions?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          resume_id?: string
          user_id?: string
          score?: number
          industry?: string | null
          job_description_hash?: string | null
          keyword_matches?: Json | null
          missing_keywords?: Json | null
          formatting_score?: number | null
          content_score?: number | null
          suggestions?: Json | null
          created_at?: string
        }
        Relationships: []
      }
      blogs: {
        Row: {
          author_id: string
          author_name: string
          content: string
          created_at: string
          excerpt: string | null
          id: string
          published: boolean
          title: string
          updated_at: string
          featured_image: string | null
          video_url: string | null
          media_urls: string[] | null
          ad_placement: Json | null
          slug: string | null
          view_count: number | null
          reading_time: number | null
          tags: string[] | null
        }
        Insert: {
          author_id: string
          author_name: string
          content: string
          created_at?: string
          excerpt?: string | null
          id?: string
          published?: boolean
          title: string
          updated_at?: string
          featured_image?: string | null
          video_url?: string | null
          media_urls?: string[] | null
          ad_placement?: Json | null
          slug?: string | null
          view_count?: number | null
          reading_time?: number | null
          tags?: string[] | null
        }
        Update: {
          author_id?: string
          author_name?: string
          content?: string
          created_at?: string
          excerpt?: string | null
          id?: string
          published?: boolean
          title?: string
          updated_at?: string
          featured_image?: string | null
          video_url?: string | null
          media_urls?: string[] | null
          ad_placement?: Json | null
          slug?: string | null
          view_count?: number | null
          reading_time?: number | null
          tags?: string[] | null
        }
        Relationships: []
      }
      cover_letters: {
        Row: {
          id: string
          user_id: string
          resume_id: string | null
          job_application_id: string | null
          title: string
          content: string
          created_at: string
          updated_at: string
          expires_at: string
        }
        Insert: {
          id?: string
          user_id: string
          resume_id?: string | null
          job_application_id?: string | null
          title: string
          content: string
          created_at?: string
          updated_at?: string
          expires_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          resume_id?: string | null
          job_application_id?: string | null
          title?: string
          content?: string
          created_at?: string
          updated_at?: string
          expires_at?: string
        }
        Relationships: []
      }
      feedback: {
        Row: {
          created_at: string
          id: string
          message: string
          resolved_at: string | null
          status: "new" | "in_progress" | "resolved"
          type: "widget" | "contact_form"
          user_email: string | null
          user_id: string | null
          user_name: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          message: string
          resolved_at?: string | null
          status?: "new" | "in_progress" | "resolved"
          type: "widget" | "contact_form"
          user_email?: string | null
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          resolved_at?: string | null
          status?: "new" | "in_progress" | "resolved"
          type?: "widget" | "contact_form"
          user_email?: string | null
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: []
      }
      job_applications: {
        Row: {
          id: string
          user_id: string
          resume_id: string | null
          company_name: string
          job_title: string
          job_description: string | null
          job_url: string | null
          location: string | null
          salary_range: string | null
          status: 'wishlist' | 'applied' | 'interviewing' | 'offer' | 'rejected' | 'accepted' | 'withdrawn'
          application_date: string | null
          interview_dates: Json
          interview_notes: string | null
          offer_amount: number | null
          offer_details: Json | null
          follow_up_date: string | null
          notes: string | null
          contacts: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          resume_id?: string | null
          company_name: string
          job_title: string
          job_description?: string | null
          job_url?: string | null
          location?: string | null
          salary_range?: string | null
          status?: 'wishlist' | 'applied' | 'interviewing' | 'offer' | 'rejected' | 'accepted' | 'withdrawn'
          application_date?: string | null
          interview_dates?: Json
          interview_notes?: string | null
          offer_amount?: number | null
          offer_details?: Json | null
          follow_up_date?: string | null
          notes?: string | null
          contacts?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          resume_id?: string | null
          company_name?: string
          job_title?: string
          job_description?: string | null
          job_url?: string | null
          location?: string | null
          salary_range?: string | null
          status?: 'wishlist' | 'applied' | 'interviewing' | 'offer' | 'rejected' | 'accepted' | 'withdrawn'
          application_date?: string | null
          interview_dates?: Json
          interview_notes?: string | null
          offer_amount?: number | null
          offer_details?: Json | null
          follow_up_date?: string | null
          notes?: string | null
          contacts?: Json
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
          user_id: string
          is_admin: boolean
        }
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
          is_admin?: boolean
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
          is_admin?: boolean
        }
        Relationships: []
      }
      resume_customization: {
        Row: {
          id: string
          resume_id: string
          primary_color: string
          secondary_color: string
          accent_color: string
          text_color: string
          heading_font: string
          body_font: string
          font_size: string
          section_order: Json
          layout_style: string
          spacing: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          resume_id: string
          primary_color?: string
          secondary_color?: string
          accent_color?: string
          text_color?: string
          heading_font?: string
          body_font?: string
          font_size?: string
          section_order?: Json
          layout_style?: string
          spacing?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          resume_id?: string
          primary_color?: string
          secondary_color?: string
          accent_color?: string
          text_color?: string
          heading_font?: string
          body_font?: string
          font_size?: string
          section_order?: Json
          layout_style?: string
          spacing?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      resumes: {
        Row: {
          ats_feedback: Json | null
          ats_score: number | null
          created_at: string
          expires_at: string | null
          id: string
          resume_data: Json
          template_type: string
          title: string
          updated_at: string
          user_id: string
          is_public: boolean
        }
        Insert: {
          ats_feedback?: Json | null
          ats_score?: number | null
          created_at?: string
          expires_at?: string | null
          id?: string
          resume_data: Json
          template_type?: string
          title: string
          updated_at?: string
          user_id: string
          is_public?: boolean
        }
        Update: {
          ats_feedback?: Json | null
          ats_score?: number | null
          created_at?: string
          expires_at?: string | null
          id?: string
          resume_data?: Json
          template_type?: string
          title: string
          updated_at?: string
          user_id?: string
          is_public?: boolean
        }
        Relationships: []
      }
      system_settings: {
        Row: {
          description: string | null
          key: string
          updated_at: string
          value: string
        }
        Insert: {
          description?: string | null
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          description?: string | null
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      cleanup_expired_resumes: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "public"> & { public: Database["public"] }

type DefaultSchema = Database["public"]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
  | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
  ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
    Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
  : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof Database
}
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
    Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
  ? R
  : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
    DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] &
    DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
  ? R
  : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
  | keyof DefaultSchema["Tables"]
  | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
  ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
  : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof Database
}
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
    Insert: infer I
  }
  ? I
  : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
    Insert: infer I
  }
  ? I
  : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
  | keyof DefaultSchema["Tables"]
  | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
  ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
  : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof Database
}
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
    Update: infer U
  }
  ? U
  : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
    Update: infer U
  }
  ? U
  : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
  | keyof DefaultSchema["Enums"]
  | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
  ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
  : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof Database
}
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never
