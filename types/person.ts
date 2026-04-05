
export type UserRole =
  | "admin"
  | "staff"
  | "donor"
  | "foster_parent"
  | "adoption_applicant"
  | "visitor"; 

export interface User {
  id: string;

  fullName: string;
  email: string;
  passwordHash?: string; 

  role: UserRole;

  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}



export interface Person {
  fullName: string;
  dateOfBirth?: string;
}


export type ChildStatus = "active" | "adopted" | "fostered" | "transferred";

export interface Child extends Person {
  id: string;

  gender: "male" | "female" | "other";

  admissionDate: string;
  status: ChildStatus;

  guardianUserId?: string;

  medicalInfo?: string;
  educationLevel?: string;
}



export type StaffType =
  | "caretaker"
  | "doctor"
  | "nurse"
  | "teacher"
  | "security"
  | "cook";

export interface StaffProfile {
  userId: string;

  staffType: StaffType;

  shift?: "morning" | "evening" | "night";

  assignedChildrenIds?: string[];

  specialization?: string; // doctor/nurse
  licenseNo?: string; // medical staff
  subjects?: string[]; // teachers
}



export type AdminLevel = "super_admin" | "manager" | "accountant";

export interface AdminProfile {
  userId: string;

  adminLevel: AdminLevel;

  permissions?: string[]; // optional fine control
}



export interface Donation {
  id: string;
  donorId: string;

  amount?: number;

  type: "money" | "food" | "clothes" | "medical";

  message?: string;

  date: string;
}

export interface DonorProfile {
  userId: string;

  donationHistoryIds: string[];
}



export interface FosterParentProfile {
  userId: string;

  address: string;

  approved: boolean;

  childrenIds: string[];

  startDate?: string;
  expectedEndDate?: string;
}



export type AdoptionStatus = "pending" | "approved" | "rejected";

export interface AdoptionApplication {
  id: string;

  userId: string;

  childId: string;

  status: AdoptionStatus;

  documents?: string[];

  appliedAt: string;
}



export interface Visitor {
  sessionId: string;

  ip?: string;

  visitedAt: string;
}



