import { db } from "../db";
import { v4 as uuidv4 } from "uuid";
import { Note } from "../types";

export const createNote = (userId: string, title: string, content: string) => {
  const note = { id: uuidv4(), userId, title, content } as Note;
  db.notes.push(note);
  return note;
};

export const getNotes = (userId: string) =>
  db.notes.filter((n) => n.userId === userId);

export const getNoteById = (userId: string, noteId: string) => {
  const note = db.notes.find((n) => n.id === noteId && n.userId === userId);
  if (!note) throw new Error("Note not found");
  return note;
};

export const updateNote = (
  userId: string,
  noteId: string,
  title: string,
  content: string
) => {
  const note = getNoteById(userId, noteId);
  note.title = title;
  note.content = content;
  return note;
};

export const deleteNote = (userId: string, noteId: string) => {
  const index = db.notes.findIndex(
    (n) => n.id === noteId && n.userId === userId
  );
  if (index === -1) throw new Error("Note not found");
  db.notes.splice(index, 1);
  return { message: "Deleted successfully" };
};

// Shareable link
export const generateShareLink = (userId: string, noteId: string) => {
  const note = getNoteById(userId, noteId);
  note.sharedToken = uuidv4();
  return note.sharedToken;
};

// Get note by share token
export const getNoteByShareToken = (token: string) => {
  const note = db.notes.find((n) => n.sharedToken === token);
  if (!note) throw new Error("Note not found");
  return note;
};
