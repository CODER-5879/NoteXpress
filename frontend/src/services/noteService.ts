
import { Note, NoteStatus, User } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost/backend';

const handleResponse = async (response: Response) => {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred' }));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    return response.json();
}

class NoteService {
    // PUBLIC
    getApprovedNotes(): Promise<Note[]> {
        return fetch(`${API_BASE_URL}/api/notes.php?action=get_approved`).then(handleResponse);
    }

    // STUDENT
    getNotesByUserId(): Promise<Note[]> {
        return fetch(`${API_BASE_URL}/api/notes.php?action=get_by_user`, { credentials: 'include' }).then(handleResponse);
    }

    uploadNote(formData: FormData): Promise<any> {
        return fetch(`${API_BASE_URL}/api/notes.php?action=upload`, {
            method: 'POST',
            credentials: 'include',
            body: formData,
        }).then(handleResponse);
    }
    
    // TEACHER
    getPendingNotes(): Promise<Note[]> {
        return fetch(`${API_BASE_URL}/api/notes.php?action=get_pending`, { credentials: 'include' }).then(handleResponse);
    }

    updateNoteStatus(noteId: number, status: NoteStatus.APPROVED | NoteStatus.REJECTED): Promise<any> {
        return fetch(`${API_BASE_URL}/api/notes.php?action=update_status`, {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ noteId, status }),
        }).then(handleResponse);
    }

    // ADMIN
    getAllNotes(): Promise<Note[]> {
        return fetch(`${API_BASE_URL}/api/notes.php?action=get_all`, { credentials: 'include' }).then(handleResponse);
    }
    
    getAllUsers(): Promise<User[]> {
        return fetch(`${API_BASE_URL}/api/users.php`, { credentials: 'include' }).then(handleResponse);
    }
}

export const noteService = new NoteService();
