import { useEffect } from "react";
import NoteEditor from "./NoteEditor";
import useAuthStore from "../stores/authStore";
import useNoteStore from "../stores/noteStore";

const NotesDashboard = () => {
  const { logout } = useAuthStore();

  const {
    notes,
    selected,
    error,
    loading,
    fetchNotes,
    addNote,
    updateNote,
    deleteNote,
    shareNote,
    setSelected,
  } = useNoteStore();

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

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

      <NoteEditor onSave={addNote} />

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
                onClick={() => deleteNote(note.id)}
              >
                Delete
              </button>
              <button
                className="text-green-500"
                onClick={() => shareNote(note.id)}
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
            updateNote(selected.id, title, content);
            setSelected(null);
          }}
          onCancel={() => setSelected(null)}
        />
      )}
    </div>
  );
};

export default NotesDashboard;
