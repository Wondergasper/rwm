export type View =
  | 'home'
  | 'areas'
  | 'listings'
  | 'agents'
  | 'how-it-works'
  | 'property-details'
  | 'login'
  | 'signup'
  | 'forgot-password'
  | 'otp'
  | 'tenant-dashboard'
  | 'agent-dashboard';

export type UserRole = 'tenant' | 'agent';

export interface Session {
  isAuthenticated: boolean;
  role: UserRole;
}

export interface Property {
  id: string;
  title: string;
  price: string;
  location: string;
  beds: number;
  image: string;
  verified: boolean;
  baths?: number;
  sqft?: number;
  amenities?: string[];
  createdAt?: string;
}

export interface Area {
  name: string;
  avgRent: string;
  listings: number;
  image: string;
}

export interface AreaExtended extends Area {
  safetyRating: number;
  trafficLevel: 'Low' | 'Moderate' | 'High';
  lifestyle: 'Affordable' | 'Balanced' | 'Luxury' | 'Budget';
  bestFor: string;
  description: string;
}
