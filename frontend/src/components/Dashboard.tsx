import { useEffect, useState } from "react";
import NoteEditor from "./NoteEditor";
import useAuthStore from "../stores/authStore";
import useNoteStore from "../stores/noteStore";

const NotesDashboard = () => {
  const { logout } = useAuthStore();
  const {
    notes,
    error,
    loading,
    fetchNotes,
    addNote,
    updateNote,
    deleteNote,
    shareNote,
  } = useNoteStore();

  const [viewingNote, setViewingNote] = useState<null | (typeof notes)[0]>(
    null
  );
  const [editingNote, setEditingNote] = useState<null | (typeof notes)[0]>(
    null
  );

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
            className="p-3 border rounded flex justify-between items-center hover:bg-gray-50 cursor-pointer"
            onClick={() => setViewingNote(note)}
          >
            <span className="font-medium">{note.title}</span>
            <div className="space-x-2" onClick={(e) => e.stopPropagation()}>
              <button
                className="text-blue-500"
                onClick={() => setEditingNote(note)}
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

      {viewingNote && !editingNote && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-2">{viewingNote.title}</h2>
            <p className="text-gray-700 whitespace-pre-wrap">
              {viewingNote.content}
            </p>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setViewingNote(null)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setEditingNote(viewingNote);
                  setViewingNote(null);
                }}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Edit
              </button>
            </div>
          </div>
        </div>
      )}

      {editingNote && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-lg shadow-lg p-6">
            <NoteEditor
              note={editingNote}
              onSave={(title, content) => {
                updateNote(editingNote.id, title, content);
                setEditingNote(null);
              }}
              onCancel={() => setEditingNote(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default NotesDashboard;
