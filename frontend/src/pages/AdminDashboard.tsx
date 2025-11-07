
import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { noteService } from '../services/noteService';
import { Note, User, NoteStatus } from '../types';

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


const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'users' | 'notes'>('users');
  const [users, setUsers] = useState<User[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (activeTab === 'users') {
          const allUsers = await noteService.getAllUsers();
          setUsers(allUsers);
        } else {
          const allNotes = await noteService.getAllNotes();
          setNotes(allNotes);
        }
      } catch (error) {
        console.error("Failed to fetch data for admin", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [activeTab]);

  if (!user) return null;

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Admin Dashboard</h1>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
        <div className="border-b border-slate-200 dark:border-slate-700">
          <ul className="flex flex-wrap -mb-px text-sm font-medium text-center" role="tablist">
            <li className="me-2" role="presentation">
              <button
                className={`inline-block p-4 border-b-2 rounded-t-lg transition-colors ${activeTab === 'users' ? 'border-indigo-500 text-indigo-600' : 'border-transparent hover:text-slate-600 hover:border-slate-300 dark:hover:text-slate-300'}`}
                onClick={() => setActiveTab('users')}
                role="tab"
              >
                Manage Users
              </button>
            </li>
            <li className="me-2" role="presentation">
              <button
                 className={`inline-block p-4 border-b-2 rounded-t-lg transition-colors ${activeTab === 'notes' ? 'border-indigo-500 text-indigo-600' : 'border-transparent hover:text-slate-600 hover:border-slate-300 dark:hover:text-slate-300'}`}
                onClick={() => setActiveTab('notes')}
                role="tab"
              >
                Manage Notes
              </button>
            </li>
          </ul>
        </div>

        <div className="p-6 overflow-x-auto">
          {loading ? <p className="text-center py-4">Loading data...</p> : (
            activeTab === 'users' ? (
              <UsersTable users={users} />
            ) : (
              <NotesTable notes={notes} />
            )
          )}
        </div>
      </div>
    </div>
  );
};

const UsersTable: React.FC<{ users: User[] }> = ({ users }) => (
  <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
    <thead className="bg-slate-50 dark:bg-slate-700/50">
      <tr>
        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Name</th>
        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Email</th>
        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Role</th>
        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Joined</th>
      </tr>
    </thead>
    <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
      {users.map(u => (
        <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">{u.name}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{u.email}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{u.role}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{new Date(u.createdAt).toLocaleDateString()}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const NotesTable: React.FC<{ notes: Note[] }> = ({ notes }) => (
  <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
    <thead className="bg-slate-50 dark:bg-slate-700/50">
      <tr>
        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Topic</th>
        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Subject</th>
        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Student</th>
        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Status</th>
      </tr>
    </thead>
    <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
      {notes.map(note => (
        <tr key={note.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">{note.topic}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{note.subject}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{note.userName}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm"><StatusBadge status={note.status} /></td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default AdminDashboard;
