// Lead Management Types
export interface Lead {
  id: string;
  first_name: string;
  last_name: string;
  phone: string;
  email?: string;
  source: 'facebook' | 'instantly' | 'google' | 'referral' | 'website';
  bill_amount?: number;
  status: 'new' | 'contacted' | 'qualified' | 'disqualified';
  qualification_data?: QualificationData;
  created_at: string;
  last_call_date?: string;
  appointment_status?: 'none' | 'scheduled' | 'completed' | 'cancelled';
}

export interface QualificationData {
  roof_type?: string;
  credit_confident?: boolean;
  homeowner_status?: boolean;
  interest_level?: 'high' | 'medium' | 'low';
  notes?: string;
}

// Call Log Types
export interface CallLog {
  id: string;
  lead_id: string;
  lead_name: string;
  duration_seconds: number;
  outcome: 'booked' | 'qualified' | 'voicemail' | 'hangup' | 'failed' | 'dnc' | 'not_qualified';
  recording_url?: string;
  transcript_summary?: string;
  transcript_full?: string;
  latency_p50?: number;
  created_at: string;
}

// Appointment Types
export interface Appointment {
  id: string;
  lead_id: string;
  lead_name: string;
  lead_phone: string;
  start_time: string;
  end_time?: string;
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
  notes?: string;
}

// Dashboard Types
export interface DashboardStats {
  total_leads_today: number;
  total_leads_change: number;
  calls_triggered: number;
  calls_change: number;
  appointments_booked: number;
  appointments_change: number;
  conversion_rate: number;
  conversion_change: number;
}

export interface ActivityItem {
  id: string;
  type: 'call_completed' | 'appointment_booked' | 'lead_qualified' | 'call_failed' | 'new_lead';
  message: string;
  lead_name?: string;
  timestamp: string;
}

// Settings Types
export interface Settings {
  webhook_url: string;
  api_key: string;
  notification_email: string;
  auto_dial_enabled: boolean;
  double_dial_enabled: boolean;
  voicemail_enabled: boolean;
}
