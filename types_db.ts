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
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      articles: {
        Row: {
          content_signals: Json | null
          content_text: string | null
          created_at: string | null
          dedupe_key: string | null
          id: string
          is_representative: boolean | null
          published_at: string | null
          publisher_id: string | null
          raw_id: string | null
          title: string
          updated_at: string | null
          url: string
        }
        Insert: {
          content_signals?: Json | null
          content_text?: string | null
          created_at?: string | null
          dedupe_key?: string | null
          id?: string
          is_representative?: boolean | null
          published_at?: string | null
          publisher_id?: string | null
          raw_id?: string | null
          title: string
          updated_at?: string | null
          url: string
        }
        Update: {
          content_signals?: Json | null
          content_text?: string | null
          created_at?: string | null
          dedupe_key?: string | null
          id?: string
          is_representative?: boolean | null
          published_at?: string | null
          publisher_id?: string | null
          raw_id?: string | null
          title?: string
          updated_at?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "articles_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "publishers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "articles_raw_id_fkey"
            columns: ["raw_id"]
            isOneToOne: true
            referencedRelation: "articles_raw"
            referencedColumns: ["id"]
          },
        ]
      }
      articles_raw: {
        Row: {
          content_hash: string | null
          content_html: string | null
          fetched_at: string | null
          id: string
          published_at: string | null
          publisher_id: string | null
          title: string
          url: string
          url_hash: string
        }
        Insert: {
          content_hash?: string | null
          content_html?: string | null
          fetched_at?: string | null
          id?: string
          published_at?: string | null
          publisher_id?: string | null
          title: string
          url: string
          url_hash: string
        }
        Update: {
          content_hash?: string | null
          content_html?: string | null
          fetched_at?: string | null
          id?: string
          published_at?: string | null
          publisher_id?: string | null
          title?: string
          url?: string
          url_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "articles_raw_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "publishers"
            referencedColumns: ["id"]
          },
        ]
      }
      executive_real: {
        Row: {
          contact: string | null
          division: string | null
          duties: string | null
          email: string | null
          emp_no: string | null
          id: number
          name: string | null
          position: string | null
          search: string | null
          title: string
        }
        Insert: {
          contact?: string | null
          division?: string | null
          duties?: string | null
          email?: string | null
          emp_no?: string | null
          id?: number
          name?: string | null
          position?: string | null
          search?: string | null
          title: string
        }
        Update: {
          contact?: string | null
          division?: string | null
          duties?: string | null
          email?: string | null
          emp_no?: string | null
          id?: number
          name?: string | null
          position?: string | null
          search?: string | null
          title?: string
        }
        Relationships: []
      }
      executives_encols: {
        Row: {
          direct_org_lv2_code: string | null
          direct_org_lv2_name: string | null
          id: number
          org_lv1_code: string
          org_lv1_name: string | null
          org_lv2_code: string | null
          org_lv2_name: string | null
          register_date: string | null
          registrant: string | null
          search: string | null
        }
        Insert: {
          direct_org_lv2_code?: string | null
          direct_org_lv2_name?: string | null
          id?: number
          org_lv1_code: string
          org_lv1_name?: string | null
          org_lv2_code?: string | null
          org_lv2_name?: string | null
          register_date?: string | null
          registrant?: string | null
          search?: string | null
        }
        Update: {
          direct_org_lv2_code?: string | null
          direct_org_lv2_name?: string | null
          id?: number
          org_lv1_code?: string
          org_lv1_name?: string | null
          org_lv2_code?: string | null
          org_lv2_name?: string | null
          register_date?: string | null
          registrant?: string | null
          search?: string | null
        }
        Relationships: []
      }
      feeds: {
        Row: {
          active: boolean | null
          created_at: string | null
          id: string
          lang: string | null
          last_run_at: string | null
          publisher_id: string | null
          source_type: string
          updated_at: string | null
          url: string
        }
        Insert: {
          active?: boolean | null
          created_at?: string | null
          id?: string
          lang?: string | null
          last_run_at?: string | null
          publisher_id?: string | null
          source_type: string
          updated_at?: string | null
          url: string
        }
        Update: {
          active?: boolean | null
          created_at?: string | null
          id?: string
          lang?: string | null
          last_run_at?: string | null
          publisher_id?: string | null
          source_type?: string
          updated_at?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "feeds_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "publishers"
            referencedColumns: ["id"]
          },
        ]
      }
      mail_campaign_items: {
        Row: {
          article_id: string | null
          campaign_id: string | null
          created_at: string | null
          display_order: number
          id: string
          include_reason: string | null
          section_id: string | null
          short_summary: string | null
          short_title: string | null
          updated_at: string | null
        }
        Insert: {
          article_id?: string | null
          campaign_id?: string | null
          created_at?: string | null
          display_order: number
          id?: string
          include_reason?: string | null
          section_id?: string | null
          short_summary?: string | null
          short_title?: string | null
          updated_at?: string | null
        }
        Update: {
          article_id?: string | null
          campaign_id?: string | null
          created_at?: string | null
          display_order?: number
          id?: string
          include_reason?: string | null
          section_id?: string | null
          short_summary?: string | null
          short_title?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mail_campaign_items_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mail_campaign_items_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "mail_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mail_campaign_items_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "sections"
            referencedColumns: ["id"]
          },
        ]
      }
      mail_campaigns: {
        Row: {
          base_date: string
          created_at: string | null
          id: string
          note: string | null
          public_link: string | null
          title: string
          total_items: number | null
          updated_at: string | null
        }
        Insert: {
          base_date: string
          created_at?: string | null
          id?: string
          note?: string | null
          public_link?: string | null
          title: string
          total_items?: number | null
          updated_at?: string | null
        }
        Update: {
          base_date?: string
          created_at?: string | null
          id?: string
          note?: string | null
          public_link?: string | null
          title?: string
          total_items?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      policy_terms: {
        Row: {
          action: string
          active: boolean | null
          created_at: string | null
          description: string | null
          effective_from: string | null
          effective_to: string | null
          flags: Json | null
          id: string
          pattern: string
          priority: number | null
          section_id: string | null
          updated_at: string | null
        }
        Insert: {
          action: string
          active?: boolean | null
          created_at?: string | null
          description?: string | null
          effective_from?: string | null
          effective_to?: string | null
          flags?: Json | null
          id?: string
          pattern: string
          priority?: number | null
          section_id?: string | null
          updated_at?: string | null
        }
        Update: {
          action?: string
          active?: boolean | null
          created_at?: string | null
          description?: string | null
          effective_from?: string | null
          effective_to?: string | null
          flags?: Json | null
          id?: string
          pattern?: string
          priority?: number | null
          section_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "policy_terms_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "sections"
            referencedColumns: ["id"]
          },
        ]
      }
      publishers: {
        Row: {
          created_at: string | null
          domain: string | null
          id: string
          is_active: boolean | null
          name: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          domain?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          domain?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      real_excutive: {
        Row: {
          duty: string
          duty_code: string | null
          duty_name: string | null
          id: number
          search: string | null
          sub_duty_code: string | null
          sub_duty_desc: string | null
        }
        Insert: {
          duty: string
          duty_code?: string | null
          duty_name?: string | null
          id?: number
          search?: string | null
          sub_duty_code?: string | null
          sub_duty_desc?: string | null
        }
        Update: {
          duty?: string
          duty_code?: string | null
          duty_name?: string | null
          id?: number
          search?: string | null
          sub_duty_code?: string | null
          sub_duty_desc?: string | null
        }
        Relationships: []
      }
      responsibility_list_encols: {
        Row: {
          control_action: string | null
          duty_code: string | null
          duty_name: string | null
          id: number
          name: string | null
          position: string | null
          search: string | null
          sub_duty_code: string | null
          sub_duty_desc: string | null
        }
        Insert: {
          control_action?: string | null
          duty_code?: string | null
          duty_name?: string | null
          id?: number
          name?: string | null
          position?: string | null
          search?: string | null
          sub_duty_code?: string | null
          sub_duty_desc?: string | null
        }
        Update: {
          control_action?: string | null
          duty_code?: string | null
          duty_name?: string | null
          id?: number
          name?: string | null
          position?: string | null
          search?: string | null
          sub_duty_code?: string | null
          sub_duty_desc?: string | null
        }
        Relationships: []
      }
      sections: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          name: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      status: {
        Row: {
          completed_at: string | null
          control_title: string | null
          created_at: string | null
          department: string
          due_date: string | null
          evidence_url: string | null
          id: number
          note: string | null
          owner_name: string | null
          progress_percent: string | null
          search: string | null
          start_date: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          completed_at?: string | null
          control_title?: string | null
          created_at?: string | null
          department: string
          due_date?: string | null
          evidence_url?: string | null
          id?: number
          note?: string | null
          owner_name?: string | null
          progress_percent?: string | null
          search?: string | null
          start_date?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          completed_at?: string | null
          control_title?: string | null
          created_at?: string | null
          department?: string
          due_date?: string | null
          evidence_url?: string | null
          id?: number
          note?: string | null
          owner_name?: string | null
          progress_percent?: string | null
          search?: string | null
          start_date?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      task_list: {
        Row: {
          division: string | null
          duty_code: string | null
          duty_name: string | null
          id: number
          search: string | null
          sub_duty_code: string | null
          sub_duty_desc: string | null
        }
        Insert: {
          division?: string | null
          duty_code?: string | null
          duty_name?: string | null
          id?: number
          search?: string | null
          sub_duty_code?: string | null
          sub_duty_desc?: string | null
        }
        Update: {
          division?: string | null
          duty_code?: string | null
          duty_name?: string | null
          id?: number
          search?: string | null
          sub_duty_code?: string | null
          sub_duty_desc?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
