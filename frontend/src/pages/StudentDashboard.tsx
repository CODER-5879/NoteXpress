
import React, { useState, useEffect, FormEvent } from 'react';
import { useAuth } from '../hooks/useAuth';
import { noteService } from '../services/noteService';
import { Note, NoteStatus } from '../types';

const StatusBadge: React.FC<{ status: NoteStatus }> = ({ status }) => {
  const baseClasses = "px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full";
  let colorClasses = "";
  switch (status) {
    case NoteStatus.APPROVED:
      colorClasses = "bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100";
      break;
    case NoteStatus.PENDING:
      colorClasses = "bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100";
      break;
    case NoteStatus.REJECTED:
      colorClasses = "bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100";
      break;
  }
  return <span className={`${baseClasses} ${colorClasses}`}>{status}</span>;
};

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchNotes = React.useCallback(async () => {
    try {
        setLoading(true);
        const userNotes = await noteService.getNotesByUserId();
        setNotes(userNotes);
    } catch(err) {
        setError("Failed to fetch your notes.");
    } finally {
        setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleUpload = async (e: FormEvent) => {
    e.preventDefault();
    if (!file || !subject || !topic) {
      setError('Please fill all fields and select a file.');
      return;
    }
    setError('');
    setSuccess('');
    setUploading(true);

    const formData = new FormData();
    formData.append('subject', subject);
    formData.append('topic', topic);
    formData.append('file', file);

    try {
      await noteService.uploadNote(formData);
      setSuccess('Note uploaded successfully! It is now pending approval.');
      // Reset form and refetch notes
      setSubject('');
      setTopic('');
      setFile(null);
      (e.target as HTMLFormElement).reset();
      fetchNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Welcome, {user.name}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Upload Form */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-5 text-slate-800 dark:text-white">Upload New Note</h2>
          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Subject</label>
              <input type="text" id="subject" value={subject} onChange={e => setSubject(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" required />
            </div>
            <div>
              <label htmlFor="topic" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Topic</label>
              <input type="text" id="topic" value={topic} onChange={e => setTopic(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" required />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="file_input">Upload PDF</label>
              <input onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)} className="block w-full text-sm text-slate-900 border border-slate-300 rounded-lg cursor-pointer bg-slate-50 dark:text-slate-400 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:placeholder-slate-400" id="file_input" type="file" accept=".pdf" required />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            {success && <p className="text-green-500 text-sm">{success}</p>}
            <button type="submit" disabled={uploading} className="w-full bg-indigo-600 text-white py-2.5 px-4 rounded-md hover:bg-indigo-700 disabled:opacity-50 transition-colors">
              {uploading ? 'Uploading...' : 'Upload Note'}
            </button>
          </form>
        </div>

        {/* My Notes Table */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-5 text-slate-800 dark:text-white">My Notes</h2>
          {loading ? <p>Loading notes...</p> : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                <thead className="bg-slate-50 dark:bg-slate-700/50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Topic</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Subject</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
                  {notes.map(note => (
                    <tr key={note.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">{note.topic}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{note.subject}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400"><StatusBadge status={note.status} /></td>
                    </tr>
                  ))}
                   {notes.length === 0 && (
                    <tr>
                        <td colSpan={3} className="px-6 py-10 text-center text-slate-500 dark:text-slate-400">
                            You haven't uploaded any notes yet.
                        </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
