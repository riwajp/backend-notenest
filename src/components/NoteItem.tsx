import { useState } from "react";
import type { Note } from "../types";

const NoteItem = ({
  note,
  onUpdate,
  onDelete,
}: {
  note: Note;
  onUpdate: (id: string, title: string, content: string) => void;
  onDelete: (id: string) => void;
}) => {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const handleSave = () => {
    onUpdate(note.id, title, content);
    setEditing(false);
  };

  return (
    <div className="border p-3 rounded">
      {editing ? (
        <div className="space-y-2">
          <input
            className="w-full border p-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="w-full border p-2"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              Save
            </button>
            <button onClick={() => setEditing(false)} className="text-gray-500">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <h3 className="font-semibold">{note.title}</h3>
          <p className="text-gray-700">{note.content}</p>
          <div className="flex gap-4 mt-2">
            <button
              onClick={() => setEditing(true)}
              className="text-blue-500 text-sm"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(note.id)}
              className="text-red-500 text-sm"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default NoteItem;
