import { useState, useEffect } from "react";
import { z } from "zod";
import type { Note } from "../types";

interface NoteEditorProps {
  note?: Note;
  onSave: (title: string, content: string) => void;
  onCancel?: () => void;
}

const noteSchema = z.object({
  title: z.string().min(1, "Title is required").max(100, "Title too long"),
  content: z.string().min(1, "Content is required"),
});

export type NoteInput = z.infer<typeof noteSchema>;

const NoteEditor = ({ note, onSave, onCancel }: NoteEditorProps) => {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [errors, setErrors] = useState<{ title?: string; content?: string }>(
    {}
  );

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note]);

  const handleSave = () => {
    const result = noteSchema.safeParse({ title, content });

    if (!result.success) {
      const fieldErrors: { title?: string; content?: string } = {};
      result.error.issues.forEach((err) => {
        if (err.path[0] === "title") fieldErrors.title = err.message;
        if (err.path[0] === "content") fieldErrors.content = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    onSave(title, content);
  };

  return (
    <div className="p-2 border rounded mb-4">
      <input
        type="text"
        placeholder="Title"
        className="border p-1 w-full mb-1"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}

      <textarea
        placeholder="Content"
        className="border p-1 w-full mb-1"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      {errors.content && (
        <p className="text-red-500 text-sm">{errors.content}</p>
      )}

      <div className="flex justify-end space-x-2 mt-2">
        {onCancel && (
          <button className="px-2 py-1 rounded border" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button
          className="bg-blue-500 text-white px-2 py-1 rounded"
          onClick={handleSave}
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default NoteEditor;
