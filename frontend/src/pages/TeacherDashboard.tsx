
import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../hooks/useAuth';
import { noteService } from '../services/noteService';
import { Note, NoteStatus } from '../types';

const TeacherDashboard: React.FC = () => {
  const { user } = useAuth();
  const [pendingNotes, setPendingNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingNoteId, setUpdatingNoteId] = useState<number | null>(null);

  const fetchPendingNotes = useCallback(async () => {
    setLoading(true);
    try {
      const notes = await noteService.getPendingNotes();
      setPendingNotes(notes);
    } catch (error) {
      console.error("Failed to fetch pending notes", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPendingNotes();
  }, [fetchPendingNotes]);

  const handleUpdateStatus = async (noteId: number, status: NoteStatus.APPROVED | NoteStatus.REJECTED) => {
    setUpdatingNoteId(noteId);
    try {
      await noteService.updateNoteStatus(noteId, status);
      fetchPendingNotes(); // Refetch to update the list
    } catch (error) {
      console.error("Failed to update note status", error);
    } finally {
      setUpdatingNoteId(null);
    }
  };

  if (!user) return null;
  
  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost/backend';

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Teacher Dashboard</h1>
      
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-5 text-slate-800 dark:text-white">Pending Note Approvals</h2>
        <div className="overflow-x-auto">
        {loading ? <p className="text-center py-4">Loading pending notes...</p> : (
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
            <thead className="bg-slate-50 dark:bg-slate-700/50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Student</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Topic</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Subject</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">File</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
              {pendingNotes.length > 0 ? pendingNotes.map(note => (
                <tr key={note.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{note.userName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">{note.topic}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{note.subject}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-600 hover:underline dark:text-indigo-400">
                    <a href={`${API_BASE_URL}/${note.filePath}`} target="_blank" rel="noopener noreferrer">{note.fileName}</a>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-4">
                    <button
                      onClick={() => handleUpdateStatus(note.id, NoteStatus.APPROVED)}
                      disabled={updatingNoteId === note.id}
                      className="text-emerald-600 hover:text-emerald-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(note.id, NoteStatus.REJECTED)}
                      disabled={updatingNoteId === note.id}
                      className="text-red-600 hover:text-red-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              )) : (
                 <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-slate-500 dark:text-slate-400">
                        No pending notes for review.
                    </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
