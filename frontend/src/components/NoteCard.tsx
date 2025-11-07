
import React from 'react';
import { Note } from '../types';

interface NoteCardProps {
  note: Note;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost/backend';

const NoteCard: React.FC<NoteCardProps> = ({ note }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out p-6 flex flex-col">
      <div className="flex-grow">
        <h3 className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">{note.topic}</h3>
        <p className="text-slate-700 dark:text-slate-300 mb-1"><span className="font-semibold">Subject:</span> {note.subject}</p>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">By: {note.userName}</p>
      </div>
      <a
        href={`${API_BASE_URL}/${note.filePath}`}
        download={note.fileName}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center justify-center px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
        Download PDF
      </a>
    </div>
  );
};

export default NoteCard;
