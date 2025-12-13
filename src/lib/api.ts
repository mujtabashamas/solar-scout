// Stubbed API functions - ready to connect to real backend
import { Lead, CallLog, Appointment, DashboardStats, ActivityItem, Settings } from '@/types';
import { mockLeads, mockCallLogs, mockAppointments, mockDashboardStats, mockActivityFeed } from '@/data/mockData';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Lead API Functions
export async function fetchLeads(filters?: { status?: string; search?: string }): Promise<Lead[]> {
  await delay(500);
  let leads = [...mockLeads];
  
  if (filters?.status && filters.status !== 'all') {
    leads = leads.filter(l => l.status === filters.status);
  }
  
  if (filters?.search) {
    const searchLower = filters.search.toLowerCase();
    leads = leads.filter(l => 
      l.first_name.toLowerCase().includes(searchLower) ||
      l.last_name.toLowerCase().includes(searchLower) ||
      l.email?.toLowerCase().includes(searchLower)
    );
  }
  
  return leads;
}

export async function fetchLeadById(id: string): Promise<Lead | null> {
  await delay(300);
  return mockLeads.find(l => l.id === id) || null;
}

export async function triggerAICall(leadId: string): Promise<{ success: boolean; callId?: string; error?: string }> {
  await delay(1000);
  // Simulate 90% success rate
  if (Math.random() > 0.1) {
    return { success: true, callId: `call_${Date.now()}` };
  }
  return { success: false, error: 'Failed to initiate call. Please try again.' };
}

export async function updateLeadStatus(leadId: string, status: Lead['status']): Promise<Lead> {
  await delay(400);
  const lead = mockLeads.find(l => l.id === leadId);
  if (!lead) throw new Error('Lead not found');
  lead.status = status;
  return lead;
}

// Call Log API Functions
export async function fetchCallLogs(filters?: { outcome?: string }): Promise<CallLog[]> {
  await delay(500);
  let logs = [...mockCallLogs];
  
  if (filters?.outcome && filters.outcome !== 'all') {
    logs = logs.filter(l => l.outcome === filters.outcome);
  }
  
  return logs.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

export async function fetchCallLogById(id: string): Promise<CallLog | null> {
  await delay(300);
  return mockCallLogs.find(c => c.id === id) || null;
}

// Appointment API Functions
export async function fetchAppointments(): Promise<Appointment[]> {
  await delay(500);
  return mockAppointments.sort((a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime());
}

export async function updateAppointmentStatus(
  appointmentId: string, 
  status: Appointment['status']
): Promise<Appointment> {
  await delay(400);
  const appointment = mockAppointments.find(a => a.id === appointmentId);
  if (!appointment) throw new Error('Appointment not found');
  appointment.status = status;
  return appointment;
}

export async function rescheduleAppointment(
  appointmentId: string, 
  newStartTime: string
): Promise<Appointment> {
  await delay(400);
  const appointment = mockAppointments.find(a => a.id === appointmentId);
  if (!appointment) throw new Error('Appointment not found');
  appointment.start_time = newStartTime;
  return appointment;
}

// Dashboard API Functions
export async function fetchDashboardStats(): Promise<DashboardStats> {
  await delay(400);
  return mockDashboardStats;
}

export async function fetchActivityFeed(): Promise<ActivityItem[]> {
  await delay(300);
  return mockActivityFeed.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

// Settings API Functions
export async function fetchSettings(): Promise<Settings> {
  await delay(300);
  return {
    webhook_url: 'https://api.example.com/webhook/solar-agent',
    api_key: 'sk_live_••••••••••••••••',
    notification_email: 'user@example.com',
    auto_dial_enabled: true,
    double_dial_enabled: true,
    voicemail_enabled: true,
  };
}

export async function updateSettings(settings: Partial<Settings>): Promise<Settings> {
  await delay(500);
  // In real implementation, this would update the backend
  return {
    ...await fetchSettings(),
    ...settings,
  };
}
