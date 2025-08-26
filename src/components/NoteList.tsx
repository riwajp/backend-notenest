// src/components/NoteList.tsx
import type { Note } from "../types";
import NoteItem from "./NoteItem";

const NoteList = ({
  notes,
  onUpdate,
  onDelete,
}: {
  notes: Note[];
  onUpdate: (id: string, title: string, content: string) => void;
  onDelete: (id: string) => void;
}) => {
  if (!notes.length)
    return <p className="text-gray-500 text-center">No notes yet.</p>;

  return (
    <div className="space-y-3">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default NoteList;
