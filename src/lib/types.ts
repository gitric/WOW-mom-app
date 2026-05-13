export interface Mother {
  id: string;
  email: string;
  password: string;
  fullName: string;
  phone: string;
  address: string;
  zipCode: string;
  numberOfChildren: number;
  childrenAges: string;
  preferredMeetingTimes: string[];
  preferredLocations: string[];
  registrationDate: string;
  accountStatus: 'Active' | 'Inactive' | 'Suspended';
  createdAt: string;
  updatedAt: string;
}

export interface Leader {
  id: string;
  email: string;
  password: string;
  fullName: string;
  phone: string;
  leaderStatus: 'Active' | 'Inactive' | 'Pending Approval';
  approvedByAdmin: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  leaderId: string;
  meetingTime: 'Morning' | 'Afternoon' | 'Evening';
  meetingLocation: string;
  meetingZipCode: string;
  maxCapacity: number;
  meetingFrequency: 'Weekly' | 'Bi-weekly' | 'Monthly';
  groupStatus: 'Active' | 'Inactive' | 'Full';
  createdAt: string;
  updatedAt: string;
}

export interface Application {
  id: string;
  motherId: string;
  groupId: string;
  applicationDate: string;
  status: 'Pending' | 'Interview Scheduled' | 'Accepted' | 'Rejected' | 'Active';
  interviewDate: string | null;
  interviewTimeSlot: string | null;
  interviewConfirmedByMother: boolean;
  rejectionReason: string | null;
  acceptedDate: string | null;
  activatedDate: string | null;
  notesFromLeader: string | null;
  proposedTimeSlots: string[];
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  userType: 'Mother' | 'Leader';
  type: string;
  message: string;
  emailSent: boolean;
  read: boolean;
  createdAt: string;
}

export type UserRole = 'mother' | 'leader' | 'admin';

export interface CurrentUser {
  id: string;
  role: UserRole;
  email: string;
  name: string;
}