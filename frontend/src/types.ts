
export enum Role {
  STUDENT = 'Student',
  TEACHER = 'Teacher',
  ADMIN = 'Admin',
}

export enum NoteStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  createdAt?: string;
}

export interface Note {
  id: number;
  userId: number;
  userName?: string; 
  subject: string;
  topic: string;
  fileName: string;
  filePath: string;
  status: NoteStatus;
  createdAt: string;
}
