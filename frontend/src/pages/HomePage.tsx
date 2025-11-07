
import React, { useState, useEffect } from 'react';
import { Note } from '../types';
import { noteService } from '../services/noteService';
import NoteCard from '../components/NoteCard';

const HomePage: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        setLoading(true);
        const approvedNotes = await noteService.getApprovedNotes();
        setNotes(approvedNotes);
      } catch (err) {
        setError('Failed to fetch notes. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  return (
    <div className="space-y-16">
      <div className="text-center pt-8 pb-4">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent">
          Welcome to NoteXpress
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400">
          The seamless platform for students and educators to share and discover high-quality academic notes.
        </p>
      </div>

      <div>
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-8 text-center sm:text-left">Latest Approved Notes</h2>
        
        {loading && <p className="text-center text-slate-500">Loading notes...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}
        
        {!loading && !error && notes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500 dark:text-slate-400">No notes have been approved yet. Check back soon!</p>
          </div>
        )}

        {!loading && !error && notes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {notes.map(note => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
