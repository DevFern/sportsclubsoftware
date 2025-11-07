export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  verified: boolean;
  createdAt: string;
  updatedAt: string;
}

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  COACH = 'COACH',
  MEMBER = 'MEMBER',
  PARENT = 'PARENT',
  VOLUNTEER = 'VOLUNTEER',
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logo?: string;
  sport: string;
  address?: string;
  city?: string;
  state?: string;
  country: string;
  zipCode?: string;
  phone?: string;
  email?: string;
  website?: string;
  timezone: string;
  currency: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Team {
  id: string;
  organizationId: string;
  seasonId?: string;
  name: string;
  ageGroup?: string;
  division?: string;
  coachId?: string;
  logo?: string;
  color?: string;
  maxPlayers?: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Event {
  id: string;
  organizationId: string;
  title: string;
  description?: string;
  type: EventType;
  startTime: string;
  endTime: string;
  allDay: boolean;
  homeTeamId?: string;
  awayTeamId?: string;
  facilityId?: string;
  opponent?: string;
  uniform?: string;
  notes?: string;
  canceled: boolean;
  createdAt: string;
  updatedAt: string;
}

export enum EventType {
  GAME = 'GAME',
  PRACTICE = 'PRACTICE',
  TOURNAMENT = 'TOURNAMENT',
  MEETING = 'MEETING',
  FUNDRAISER = 'FUNDRAISER',
  SOCIAL = 'SOCIAL',
  OTHER = 'OTHER',
}

export interface Message {
  id: string;
  senderId: string;
  subject?: string;
  body: string;
  priority: MessagePriority;
  createdAt: string;
  updatedAt: string;
}

export enum MessagePriority {
  LOW = 'LOW',
  NORMAL = 'NORMAL',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

export interface Registration {
  id: string;
  formId: string;
  seasonId?: string;
  userId: string;
  status: RegistrationStatus;
  data: any;
  waiverSigned: boolean;
  waiverSignedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export enum RegistrationStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  WAITLISTED = 'WAITLISTED',
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: any;
}
