import { useEffect, useState } from "react";
import * as noteApi from "../api/notes";
import NoteEditor from "./NoteEditor";
import type { Note } from "../types";
import useAuthStore from "../stores/authStore";

const NotesDashboard = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selected, setSelected] = useState<Note | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const logout = useAuthStore((s) => s.logout);

  const fetchAllNotes = async () => {
    setLoading(true);
    try {
      const data = await noteApi.fetchNotes();
      setNotes(data);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllNotes();
  }, []);

  const handleAdd = async (title: string, content: string) => {
    try {
      const note = await noteApi.createNote(title, content);
      setNotes((prev) => [note, ...prev]);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleUpdate = async (id: string, title: string, content: string) => {
    try {
      const note = await noteApi.updateNote(id, title, content);
      setNotes((prev) => prev.map((n) => (n.id === id ? note : n)));
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await noteApi.deleteNote(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleShare = async (id: string) => {
    try {
      const link = await noteApi.generateShareLink(id);
      alert(`Shareable link: ${link}`);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Notes</h1>
        <button
          onClick={logout}
          className="px-4 py-2 rounded-lg bg-red-500 text-white font-medium shadow-sm hover:bg-red-600 transition-colors"
        >
          Logout
        </button>
      </div>

      {error && <p className="text-red-500">{error}</p>}
      {loading && <p>Loading...</p>}

      <NoteEditor onSave={handleAdd} />

      <div className="space-y-2 mt-4">
        {notes.map((note) => (
          <div
            key={note.id}
            className="p-2 border rounded flex justify-between items-center"
          >
            <span>{note.title}</span>
            <div className="space-x-2">
              <button
                className="text-blue-500"
                onClick={() => setSelected(note)}
              >
                Edit
              </button>
              <button
                className="text-red-500"
                onClick={() => handleDelete(note.id)}
              >
                Delete
              </button>
              <button
                className="text-green-500"
                onClick={() => handleShare(note.id)}
              >
                Share
              </button>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <NoteEditor
          note={selected}
          onSave={(title, content) => {
            handleUpdate(selected.id, title, content);
            setSelected(null);
          }}
          onCancel={() => setSelected(null)}
        />
      )}
    </div>
  );
};

export default NotesDashboard;
