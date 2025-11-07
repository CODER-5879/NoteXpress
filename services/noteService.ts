
import { MOCK_NOTES, MOCK_USERS } from './mockData';
import { Note, NoteStatus, User } from '../types';

let notes = [...MOCK_NOTES];

class NoteService {
    // PUBLIC: Get all approved notes
    getApprovedNotes(): Promise<Note[]> {
        return new Promise((resolve) => {
            setTimeout(() => {
                const approved = notes
                    .filter(note => note.status === NoteStatus.APPROVED)
                    .map(note => {
                        const user = MOCK_USERS.find(u => u.id === note.userId);
                        return { ...note, userName: user?.name || 'Unknown' };
                    });
                resolve(approved);
            }, 500);
        });
    }

    // STUDENT: Get notes by user ID
    getNotesByUserId(userId: number): Promise<Note[]> {
        return new Promise((resolve) => {
            setTimeout(() => {
                const userNotes = notes.filter(note => note.userId === userId);
                resolve(userNotes);
            }, 500);
        });
    }

    // STUDENT: Upload a new note
    uploadNote(noteData: Omit<Note, 'id' | 'status' | 'createdAt' | 'filePath'>, file: File): Promise<Note> {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newNote: Note = {
                    id: notes.length + 1,
                    ...noteData,
                    fileName: file.name,
                    filePath: `uploads/${file.name}`, // Simulated path
                    status: NoteStatus.PENDING,
                    createdAt: new Date().toISOString(),
                };
                notes.push(newNote);
                resolve(newNote);
            }, 500);
        });
    }
    
    // TEACHER: Get all pending notes
    getPendingNotes(): Promise<Note[]> {
        return new Promise((resolve) => {
            setTimeout(() => {
                const pending = notes
                    .filter(note => note.status === NoteStatus.PENDING)
                    .map(note => {
                        const user = MOCK_USERS.find(u => u.id === note.userId);
                        return { ...note, userName: user?.name || 'Unknown' };
                    });
                resolve(pending);
            }, 500);
        });
    }

    // TEACHER: Update note status
    updateNoteStatus(noteId: number, status: NoteStatus.APPROVED | NoteStatus.REJECTED): Promise<Note> {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const noteIndex = notes.findIndex(note => note.id === noteId);
                if (noteIndex !== -1) {
                    notes[noteIndex].status = status;
                    resolve(notes[noteIndex]);
                } else {
                    reject(new Error("Note not found"));
                }
            }, 500);
        });
    }

    // ADMIN: Get all notes
    getAllNotes(): Promise<Note[]> {
        return new Promise((resolve) => {
            setTimeout(() => {
                 const allNotesWithUser = notes.map(note => {
                    const user = MOCK_USERS.find(u => u.id === note.userId);
                    return { ...note, userName: user?.name || 'Unknown' };
                });
                resolve(allNotesWithUser);
            }, 500);
        });
    }
    
    // ADMIN: Get all users
    getAllUsers(): Promise<User[]> {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(MOCK_USERS);
            }, 500);
        });
    }
}

export const noteService = new NoteService();
