export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      about_content: {
        Row: {
          description: string
          heading: string
          id: string
          image: string
          projects_completed: number | null
          years_experience: number | null
        }
        Insert: {
          description?: string
          heading?: string
          id?: string
          image?: string
          projects_completed?: number | null
          years_experience?: number | null
        }
        Update: {
          description?: string
          heading?: string
          id?: string
          image?: string
          projects_completed?: number | null
          years_experience?: number | null
        }
        Relationships: []
      }
      clients: {
        Row: {
          display_order: number
          id: string
          is_visible: boolean
          location: string
          logo: string
          name: string
          project_description: string
        }
        Insert: {
          display_order?: number
          id?: string
          is_visible?: boolean
          location?: string
          logo?: string
          name?: string
          project_description?: string
        }
        Update: {
          display_order?: number
          id?: string
          is_visible?: boolean
          location?: string
          logo?: string
          name?: string
          project_description?: string
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          is_read: boolean
          message: string
          name: string
          phone: string
        }
        Insert: {
          created_at?: string
          email?: string
          id?: string
          is_read?: boolean
          message: string
          name: string
          phone: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          is_read?: boolean
          message?: string
          name?: string
          phone?: string
        }
        Relationships: []
      }
      editorial_pages: {
        Row: {
          cover_image: string
          faqs: Json
          heading: string
          id: string
          intro: string
          sections: Json
        }
        Insert: {
          cover_image?: string
          faqs?: Json
          heading?: string
          id: string
          intro?: string
          sections?: Json
        }
        Update: {
          cover_image?: string
          faqs?: Json
          heading?: string
          id?: string
          intro?: string
          sections?: Json
        }
        Relationships: []
      }
      gallery_images: {
        Row: {
          caption: string
          category: string
          display_order: number
          id: string
          image_url: string
          is_visible: boolean
        }
        Insert: {
          caption?: string
          category?: string
          display_order?: number
          id?: string
          image_url?: string
          is_visible?: boolean
        }
        Update: {
          caption?: string
          category?: string
          display_order?: number
          id?: string
          image_url?: string
          is_visible?: boolean
        }
        Relationships: []
      }
      inspiration_items: {
        Row: {
          category: string
          description: string
          display_order: number
          id: string
          image_url: string
          is_visible: boolean
          title: string
        }
        Insert: {
          category?: string
          description?: string
          display_order?: number
          id?: string
          image_url?: string
          is_visible?: boolean
          title?: string
        }
        Update: {
          category?: string
          description?: string
          display_order?: number
          id?: string
          image_url?: string
          is_visible?: boolean
          title?: string
        }
        Relationships: []
      }
      job_applications: {
        Row: {
          created_at: string
          email: string
          id: string
          job_id: string
          message: string
          name: string
          phone: string
          resume_url: string
          status: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          job_id: string
          message?: string
          name: string
          phone: string
          resume_url?: string
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          job_id?: string
          message?: string
          name?: string
          phone?: string
          resume_url?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      jobs: {
        Row: {
          description: string
          display_order: number
          id: string
          is_active: boolean
          job_type: string
          location: string
          requirements: string
          title: string
        }
        Insert: {
          description?: string
          display_order?: number
          id?: string
          is_active?: boolean
          job_type?: string
          location?: string
          requirements?: string
          title?: string
        }
        Update: {
          description?: string
          display_order?: number
          id?: string
          is_active?: boolean
          job_type?: string
          location?: string
          requirements?: string
          title?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          display_name: string
          id: string
        }
        Insert: {
          display_name?: string
          id: string
        }
        Update: {
          display_name?: string
          id?: string
        }
        Relationships: []
      }
      search_dashboard: {
        Row: {
          id: string
          last_error: string | null
          refreshed_at: string | null
          site_url: string | null
          snapshot: Json | null
        }
        Insert: {
          id?: string
          last_error?: string | null
          refreshed_at?: string | null
          site_url?: string | null
          snapshot?: Json | null
        }
        Update: {
          id?: string
          last_error?: string | null
          refreshed_at?: string | null
          site_url?: string | null
          snapshot?: Json | null
        }
        Relationships: []
      }
      service_images: {
        Row: {
          caption: string
          display_order: number
          id: string
          image_url: string
          service_id: string
        }
        Insert: {
          caption?: string
          display_order?: number
          id?: string
          image_url?: string
          service_id: string
        }
        Update: {
          caption?: string
          display_order?: number
          id?: string
          image_url?: string
          service_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_images_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          city: string
          cover_image: string
          display_order: number
          full_description: string
          id: string
          is_visible: boolean
          short_description: string
          slug: string
          title: string
        }
        Insert: {
          city?: string
          cover_image?: string
          display_order?: number
          full_description?: string
          id?: string
          is_visible?: boolean
          short_description?: string
          slug: string
          title?: string
        }
        Update: {
          city?: string
          cover_image?: string
          display_order?: number
          full_description?: string
          id?: string
          is_visible?: boolean
          short_description?: string
          slug?: string
          title?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          address: string
          business_name: string
          email: string
          facebook: string
          google_maps_link: string
          gstin: string
          id: string
          instagram: string
          linkedin: string
          phone: string
          service_area: string
          whatsapp: string
          working_hours: string
        }
        Insert: {
          address?: string
          business_name?: string
          email?: string
          facebook?: string
          google_maps_link?: string
          gstin?: string
          id?: string
          instagram?: string
          linkedin?: string
          phone?: string
          service_area?: string
          whatsapp?: string
          working_hours?: string
        }
        Update: {
          address?: string
          business_name?: string
          email?: string
          facebook?: string
          google_maps_link?: string
          gstin?: string
          id?: string
          instagram?: string
          linkedin?: string
          phone?: string
          service_area?: string
          whatsapp?: string
          working_hours?: string
        }
        Relationships: []
      }
      team_members: {
        Row: {
          display_order: number
          id: string
          is_visible: boolean
          name: string
          photo: string
          role: string
        }
        Insert: {
          display_order?: number
          id?: string
          is_visible?: boolean
          name?: string
          photo?: string
          role?: string
        }
        Update: {
          display_order?: number
          id?: string
          is_visible?: boolean
          name?: string
          photo?: string
          role?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          role: string
          user_id: string
        }
        Insert: {
          role: string
          user_id: string
        }
        Update: {
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      website_copy: {
        Row: {
          id: string
          value: string
        }
        Insert: {
          id: string
          value?: string
        }
        Update: {
          id?: string
          value?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_site_admin: { Args: never; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
