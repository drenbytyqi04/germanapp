// Generated from the database, without the helper types. Regenerate after every migration.
export type Database = {
  __InternalSupabase: { PostgrestVersion: "17.2" };
  public: {
    Tables: {
      leads: {
        Row: {
          consent_at: string;
          consent_text: string;
          created_at: string;
          from_test: boolean;
          goal: string;
          id: string;
          level: string;
          name: string;
          notes: string;
          phone_e164: string;
          preferred_time: string;
          status: string;
        };
        Insert: {
          consent_at?: string;
          consent_text: string;
          created_at?: string;
          from_test?: boolean;
          goal: string;
          id?: string;
          level: string;
          name: string;
          notes?: string;
          phone_e164: string;
          preferred_time: string;
          status?: string;
        };
        Update: { notes?: string; status?: string };
        Relationships: [];
      };
      content_reviews: {
        Row: {
          comment: string;
          content_hash: string;
          created_at: string;
          id: string;
          item_key: string;
          reviewed_at: string;
          reviewed_by: string | null;
          verdict: string;
        };
        Insert: { comment?: string; content_hash: string; item_key: string; verdict: string };
        Update: { comment?: string; content_hash?: string; item_key?: string; verdict?: string };
        Relationships: [];
      };
      profiles: {
        Row: {
          active: boolean;
          created_at: string;
          full_name: string;
          id: string;
          phone: string | null;
          role: string;
          user_id: string;
        };
        Insert: never;
        Update: never;
        Relationships: [];
      };
    };
    Views: {
      ai_usage_daily: {
        Row: { audio_seconds: number; calls: number; cost_micros: number; day: string; feature: string };
        Relationships: [];
      };
    };
    Functions: {
      finish_ai_call: {
        Args: {
          p_audio_seconds: number;
          p_cost_micros: number;
          p_id: string;
          p_input_units: number;
          p_output_units: number;
        };
        Returns: undefined;
      };
      start_ai_call: {
        Args: {
          p_daily_budget_micros: number;
          p_feature: string;
          p_max_cost_micros: number;
          p_model: string;
          p_provider: string;
          p_session_ref: string;
        };
        Returns: string | null;
      };
      take_rate_limit: {
        Args: { p_key_hash: string; p_limit: number; p_window_seconds: number };
        Returns: boolean;
      };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
