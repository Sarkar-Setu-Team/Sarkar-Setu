export interface UserProfile {
  age?: number;
  dateOfBirth?: string;
  gender?: string;
  state?: string;
  district?: string;
  occupation?: string;
  isStudent?: boolean;
  annualIncome?: number;
  category?: string;
  familySize?: number;
}

export interface AuthenticatedUser {
  userId: string;
  role: 'citizen' | 'admin';
}