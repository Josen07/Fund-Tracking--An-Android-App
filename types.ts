
export interface Member {
  id: string;
  name: string;
  contact: string;
  monthlyAmount: number;
  joinDate: string;
}

export interface Payment {
  id: string;
  memberId: string;
  month: string; // Format: YYYY-MM
  status: 'paid' | 'unpaid';
  paymentDate?: string;
}

export type ViewType = 'dashboard' | 'members' | 'payments' | 'reports' | 'settings';

export interface UserProfile {
  name: string;
  role: string;
  email: string;
  avatarColor: string;
}

export interface DashboardStats {
  totalMembers: number;
  totalCollectedThisMonth: number;
  pendingDuesThisMonth: number;
  collectionEfficiency: number;
}
