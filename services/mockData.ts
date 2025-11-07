
import { User, Note, Role, NoteStatus } from '../types';

export const MOCK_USERS: User[] = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@example.com',
    role: Role.ADMIN,
    createdAt: '2023-01-01T10:00:00Z',
  },
  {
    id: 2,
    name: 'Teacher Doe',
    email: 'teacher@example.com',
    role: Role.TEACHER,
    createdAt: '2023-01-02T11:00:00Z',
  },
  {
    id: 3,
    name: 'Student Smith',
    email: 'student@example.com',
    role: Role.STUDENT,
    createdAt: '2023-01-03T12:00:00Z',
  },
  {
    id: 4,
    name: 'Alice Johnson',
    email: 'alice@example.com',
    role: Role.STUDENT,
    createdAt: '2023-01-04T13:00:00Z',
  },
];

export const MOCK_NOTES: Note[] = [
  {
    id: 1,
    userId: 3,
    subject: 'Computer Science',
    topic: 'Data Structures',
    fileName: 'data_structures_intro.pdf',
    filePath: 'uploads/data_structures_intro.pdf',
    status: NoteStatus.APPROVED,
    createdAt: '2023-09-10T14:00:00Z',
  },
  {
    id: 2,
    userId: 4,
    subject: 'Physics',
    topic: 'Quantum Mechanics',
    fileName: 'quantum_basics.pdf',
    filePath: 'uploads/quantum_basics.pdf',
    status: NoteStatus.APPROVED,
    createdAt: '2023-09-11T15:00:00Z',
  },
  {
    id: 3,
    userId: 3,
    subject: 'Mathematics',
    topic: 'Calculus II',
    fileName: 'calculus_notes.pdf',
    filePath: 'uploads/calculus_notes.pdf',
    status: NoteStatus.PENDING,
    createdAt: '2023-09-12T16:00:00Z',
  },
  {
    id: 4,
    userId: 4,
    subject: 'History',
    topic: 'The Roman Empire',
    fileName: 'roman_empire.pdf',
    filePath: 'uploads/roman_empire.pdf',
    status: NoteStatus.REJECTED,
    createdAt: '2023-09-13T17:00:00Z',
  },
];
