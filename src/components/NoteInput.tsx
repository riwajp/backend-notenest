// src/components/NoteInput.tsx
import { useState } from "react";

const NoteInput = ({
  onAdd,
}: {
  onAdd: (title: string, content: string) => void;
}) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleAdd = () => {
    if (title.trim() && content.trim()) {
      onAdd(title, content);
      setTitle("");
      setContent("");
    }
  };

  return (
    <div className="space-y-2 mb-4">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Note title..."
        className="w-full p-2 border rounded"
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your note..."
        className="w-full p-2 border rounded"
      />
      <button
        onClick={handleAdd}
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Add Note
      </button>
    </div>
  );
};

export default NoteInput;
