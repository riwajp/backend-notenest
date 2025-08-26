import { useState, useEffect } from "react";
import type { Note } from "../types";

interface NoteEditorProps {
  note?: Note;
  onSave: (title: string, content: string) => void;
  onCancel?: () => void;
}

const NoteEditor = ({ note, onSave, onCancel }: NoteEditorProps) => {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note]);

  return (
    <div className="p-2 border rounded mb-4">
      <input
        type="text"
        placeholder="Title"
        className="border p-1 w-full mb-2"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Content"
        className="border p-1 w-full mb-2"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <div className="flex justify-end space-x-2">
        {onCancel && <button onClick={onCancel}>Cancel</button>}
        <button
          className="bg-blue-500 text-white px-2 rounded"
          onClick={() => onSave(title, content)}
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default NoteEditor;
