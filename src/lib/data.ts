import type { Mother, Leader, Group, Application, Notification, CurrentUser } from './types';

const STORAGE_KEYS = {
  mothers: 'wowmom_mothers',
  leaders: 'wowmom_leaders',
  groups: 'wowmom_groups',
  applications: 'wowmom_applications',
  notifications: 'wowmom_notifications',
  currentUser: 'wowmom_currentUser',
};

// Seed data
const seedMothers: Mother[] = [
  {
    id: 'm1', email: 'sarah@example.com', password: 'password', fullName: 'Sarah Johnson',
    phone: '555-0101', address: '123 Oak St', zipCode: '90210', numberOfChildren: 2,
    childrenAges: '2, 4', preferredMeetingTimes: ['Morning', 'Afternoon'],
    preferredLocations: ['Downtown Community Center', 'Westside Library'],
    registrationDate: '2024-01-15', accountStatus: 'Active',
    createdAt: '2024-01-15', updatedAt: '2024-01-15'
  },
  {
    id: 'm2', email: 'emma@example.com', password: 'password', fullName: 'Emma Davis',
    phone: '555-0102', address: '456 Pine Ave', zipCode: '90211', numberOfChildren: 1,
    childrenAges: '1', preferredMeetingTimes: ['Evening'],
    preferredLocations: ['Eastside Church Hall'],
    registrationDate: '2024-01-20', accountStatus: 'Active',
    createdAt: '2024-01-20', updatedAt: '2024-01-20'
  }
];

const seedLeaders: Leader[] = [
  {
    id: 'l1', email: 'leader@example.com', password: 'password', fullName: 'Rebecca Wilson',
    phone: '555-0201', leaderStatus: 'Active', approvedByAdmin: true,
    createdAt: '2024-01-01', updatedAt: '2024-01-01'
  },
  {
    id: 'l2', email: 'newleader@example.com', password: 'password', fullName: 'Maria Garcia',
    phone: '555-0202', leaderStatus: 'Pending Approval', approvedByAdmin: false,
    createdAt: '2024-02-01', updatedAt: '2024-02-01'
  }
];

const seedGroups: Group[] = [
  {
    id: 'g1', name: 'Morning Grace Circle', description: 'A supportive group for new mothers to study scripture and share experiences.',
    leaderId: 'l1', meetingTime: 'Morning', meetingLocation: 'Downtown Community Center, 100 Main St',
    meetingZipCode: '90210', maxCapacity: 8, meetingFrequency: 'Weekly',
    groupStatus: 'Active', createdAt: '2024-01-01', updatedAt: '2024-01-01'
  },
  {
    id: 'g2', name: 'Evening Light Sisters', description: 'Evening bible study for working mothers seeking community and spiritual growth.',
    leaderId: 'l1', meetingTime: 'Evening', meetingLocation: 'Eastside Church Hall, 200 Elm St',
    meetingZipCode: '90211', maxCapacity: 10, meetingFrequency: 'Bi-weekly',
    groupStatus: 'Active', createdAt: '2024-01-05', updatedAt: '2024-01-05'
  },
  {
    id: 'g3', name: 'Afternoon Blessings', description: 'Afternoon gathering with childcare support available.',
    leaderId: 'l1', meetingTime: 'Afternoon', meetingLocation: 'Westside Library, 300 Maple Dr',
    meetingZipCode: '90212', maxCapacity: 6, meetingFrequency: 'Weekly',
    groupStatus: 'Active', createdAt: '2024-01-10', updatedAt: '2024-01-10'
  }
];

const seedApplications: Application[] = [
  {
    id: 'a1', motherId: 'm1', groupId: 'g1', applicationDate: '2024-01-16',
    status: 'Active', interviewDate: '2024-01-18', interviewTimeSlot: '10:00 AM',
    interviewConfirmedByMother: true, rejectionReason: null,
    acceptedDate: '2024-01-19', activatedDate: '2024-01-25',
    notesFromLeader: 'Great fit for the group', proposedTimeSlots: [],
    updatedAt: '2024-01-25'
  },
  {
    id: 'a2', motherId: 'm2', groupId: 'g2', applicationDate: '2024-01-21',
    status: 'Pending', interviewDate: null, interviewTimeSlot: null,
    interviewConfirmedByMother: false, rejectionReason: null,
    acceptedDate: null, activatedDate: null,
    notesFromLeader: null, proposedTimeSlots: [],
    updatedAt: '2024-01-21'
  }
];

const seedNotifications: Notification[] = [];

function getItem<T>(key: string, defaultValue: T): T {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : defaultValue;
}

function setItem<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export function initData(): void {
  if (!localStorage.getItem(STORAGE_KEYS.mothers)) {
    setItem(STORAGE_KEYS.mothers, seedMothers);
  }
  if (!localStorage.getItem(STORAGE_KEYS.leaders)) {
    setItem(STORAGE_KEYS.leaders, seedLeaders);
  }
  if (!localStorage.getItem(STORAGE_KEYS.groups)) {
    setItem(STORAGE_KEYS.groups, seedGroups);
  }
  if (!localStorage.getItem(STORAGE_KEYS.applications)) {
    setItem(STORAGE_KEYS.applications, seedApplications);
  }
  if (!localStorage.getItem(STORAGE_KEYS.notifications)) {
    setItem(STORAGE_KEYS.notifications, seedNotifications);
  }
}

// Mothers
export function getMothers(): Mother[] { return getItem(STORAGE_KEYS.mothers, []); }
export function saveMothers(mothers: Mother[]): void { setItem(STORAGE_KEYS.mothers, mothers); }
export function getMotherById(id: string): Mother | undefined { return getMothers().find(m => m.id === id); }
export function getMotherByEmail(email: string): Mother | undefined { return getMothers().find(m => m.email === email); }

// Leaders
export function getLeaders(): Leader[] { return getItem(STORAGE_KEYS.leaders, []); }
export function saveLeaders(leaders: Leader[]): void { setItem(STORAGE_KEYS.leaders, leaders); }
export function getLeaderById(id: string): Leader | undefined { return getLeaders().find(l => l.id === id); }
export function getLeaderByEmail(email: string): Leader | undefined { return getLeaders().find(l => l.email === email); }

// Groups
export function getGroups(): Group[] { return getItem(STORAGE_KEYS.groups, []); }
export function saveGroups(groups: Group[]): void { setItem(STORAGE_KEYS.groups, groups); }
export function getGroupById(id: string): Group | undefined { return getGroups().find(g => g.id === id); }
export function getGroupsByLeader(leaderId: string): Group[] { return getGroups().filter(g => g.leaderId === leaderId); }

// Applications
export function getApplications(): Application[] { return getItem(STORAGE_KEYS.applications, []); }
export function saveApplications(apps: Application[]): void { setItem(STORAGE_KEYS.applications, apps); }
export function getApplicationsByMother(motherId: string): Application[] { return getApplications().filter(a => a.motherId === motherId); }
export function getApplicationsByGroup(groupId: string): Application[] { return getApplications().filter(a => a.groupId === groupId); }
export function getApplicationById(id: string): Application | undefined { return getApplications().find(a => a.id === id); }

// Notifications
export function getNotifications(): Notification[] { return getItem(STORAGE_KEYS.notifications, []); }
export function saveNotifications(notifications: Notification[]): void { setItem(STORAGE_KEYS.notifications, notifications); }
export function getNotificationsByUser(userId: string): Notification[] { return getNotifications().filter(n => n.userId === userId); }

// Current User
export function getCurrentUser(): CurrentUser | null { return getItem(STORAGE_KEYS.currentUser, null); }
export function setCurrentUser(user: CurrentUser | null): void { 
  if (user) setItem(STORAGE_KEYS.currentUser, user);
  else localStorage.removeItem(STORAGE_KEYS.currentUser);
}

// Helpers
export function getActiveMemberCount(groupId: string): number {
  return getApplications().filter(a => a.groupId === groupId && a.status === 'Active').length;
}

export function getAcceptedCount(groupId: string): number {
  return getApplications().filter(a => a.groupId === groupId && (a.status === 'Accepted' || a.status === 'Active')).length;
}

export function canMotherApply(motherId: string): boolean {
  const activeApps = getApplicationsByMother(motherId).filter(a => 
    ['Pending', 'Interview Scheduled', 'Accepted'].includes(a.status)
  );
  return activeApps.length < 3;
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function createNotification(userId: string, userType: 'Mother' | 'Leader', type: string, message: string): Notification {
  const notification: Notification = {
    id: generateId(),
    userId,
    userType,
    type,
    message,
    emailSent: false,
    read: false,
    createdAt: new Date().toISOString(),
  };
  const notifications = getNotifications();
  notifications.push(notification);
  saveNotifications(notifications);
  return notification;
}