export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type TaskStatus =
  | 'draft'
  | 'open'
  | 'funded'
  | 'accepted'
  | 'submitted'
  | 'reviewed'
  | 'released'
  | 'disputed'
  | 'cancelled'

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          privy_user_id: string
          wallet_address: string
          role: 'business' | 'worker'
          display_name: string | null
          avatar_url: string | null
          bio: string | null
          trust_score: number
          total_earned: number
          total_spent: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          privy_user_id: string
          wallet_address: string
          role: 'business' | 'worker'
          display_name?: string | null
          avatar_url?: string | null
          bio?: string | null
          trust_score?: number
          total_earned?: number
          total_spent?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          privy_user_id?: string
          wallet_address?: string
          role?: 'business' | 'worker'
          display_name?: string | null
          avatar_url?: string | null
          bio?: string | null
          trust_score?: number
          total_earned?: number
          total_spent?: number
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      tasks: {
        Row: {
          id: string
          business_id: string
          title: string
          category: string
          description: string
          acceptance_criteria: Json
          payout_amount: number
          token_symbol: string
          chain: string
          status: string
          required_skills: string[]
          deadline: string | null
          escrow_tx_hash: string | null
          assigned_worker_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          business_id: string
          title: string
          category: string
          description: string
          acceptance_criteria?: Json
          payout_amount: number
          token_symbol?: string
          chain?: string
          status?: string
          required_skills?: string[]
          deadline?: string | null
          escrow_tx_hash?: string | null
          assigned_worker_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          business_id?: string
          title?: string
          category?: string
          description?: string
          acceptance_criteria?: Json
          payout_amount?: number
          token_symbol?: string
          chain?: string
          status?: string
          required_skills?: string[]
          deadline?: string | null
          escrow_tx_hash?: string | null
          assigned_worker_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      task_submissions: {
        Row: {
          id: string
          task_id: string
          worker_id: string
          submission_text: string | null
          submission_url: string | null
          attachments: Json
          status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          task_id: string
          worker_id: string
          submission_text?: string | null
          submission_url?: string | null
          attachments?: Json
          status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          task_id?: string
          worker_id?: string
          submission_text?: string | null
          submission_url?: string | null
          attachments?: Json
          status?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_reviews: {
        Row: {
          id: string
          task_id: string
          submission_id: string
          quality_score: number
          fraud_score: number
          requirements_met: boolean
          checklist: Json
          summary: string | null
          business_recommendation: string | null
          suggested_revision_request: string | null
          raw_ai_response: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          task_id: string
          submission_id: string
          quality_score: number
          fraud_score: number
          requirements_met?: boolean
          checklist?: Json
          summary?: string | null
          business_recommendation?: string | null
          suggested_revision_request?: string | null
          raw_ai_response?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          task_id?: string
          submission_id?: string
          quality_score?: number
          fraud_score?: number
          requirements_met?: boolean
          checklist?: Json
          summary?: string | null
          business_recommendation?: string | null
          suggested_revision_request?: string | null
          raw_ai_response?: Json | null
          created_at?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          id: string
          task_id: string
          business_id: string
          worker_id: string | null
          amount: number
          token_symbol: string
          chain: string
          escrow_tx_hash: string | null
          release_tx_hash: string | null
          status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          task_id: string
          business_id: string
          worker_id?: string | null
          amount: number
          token_symbol?: string
          chain?: string
          escrow_tx_hash?: string | null
          release_tx_hash?: string | null
          status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          task_id?: string
          business_id?: string
          worker_id?: string | null
          amount?: number
          token_symbol?: string
          chain?: string
          escrow_tx_hash?: string | null
          release_tx_hash?: string | null
          status?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      skill_scores: {
        Row: {
          id: string
          profile_id: string
          skill: string
          score: number
          completed_tasks_count: number
          updated_at: string
        }
        Insert: {
          id?: string
          profile_id: string
          skill: string
          score?: number
          completed_tasks_count?: number
          updated_at?: string
        }
        Update: {
          id?: string
          profile_id?: string
          skill?: string
          score?: number
          completed_tasks_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      task_events: {
        Row: {
          id: string
          task_id: string
          actor_id: string | null
          event_type: string
          metadata: Json
          created_at: string
        }
        Insert: {
          id?: string
          task_id: string
          actor_id?: string | null
          event_type: string
          metadata?: Json
          created_at?: string
        }
        Update: {
          id?: string
          task_id?: string
          actor_id?: string | null
          event_type?: string
          metadata?: Json
          created_at?: string
        }
        Relationships: []
      }
      disputes: {
        Row: {
          id: string
          task_id: string
          submission_id: string
          opened_by: string
          reason: string | null
          ai_dispute_summary: string | null
          status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          task_id: string
          submission_id: string
          opened_by: string
          reason?: string | null
          ai_dispute_summary?: string | null
          status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          task_id?: string
          submission_id?: string
          opened_by?: string
          reason?: string | null
          ai_dispute_summary?: string | null
          status?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}

export type ProfileRow = Database['public']['Tables']['profiles']['Row']
export type TaskRow = Database['public']['Tables']['tasks']['Row']
export type TaskSubmissionRow = Database['public']['Tables']['task_submissions']['Row']
export type AIReviewRow = Database['public']['Tables']['ai_reviews']['Row']
export type PaymentRow = Database['public']['Tables']['payments']['Row']
export type SkillScoreRow = Database['public']['Tables']['skill_scores']['Row']
export type TaskEventRow = Database['public']['Tables']['task_events']['Row']
export type DisputeRow = Database['public']['Tables']['disputes']['Row']
