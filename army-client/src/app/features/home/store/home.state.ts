export interface HomeState {
  dashboardData: DashboardData | null;
  loading: boolean;
  error: string | null;
}

export interface DashboardData {
  totalPersonnel: number;
  activeOperations: number;
  upcomingEvents: number;
  systemStatus: 'operational' | 'maintenance' | 'offline';
  recentActivity: ActivityItem[];
}

export interface ActivityItem {
  id: number;
  type: 'personnel' | 'operation' | 'event' | 'system';
  description: string;
  timestamp: Date;
  userId?: number;
  userName?: string;
}

export const initialHomeState: HomeState = {
  dashboardData: null,
  loading: false,
  error: null
};
