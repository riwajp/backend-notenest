/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";
import * as noteApi from "../api/notes";
import type { Note } from "../types";

interface NoteStore {
  notes: Note[];
  selected: Note | null;
  error: string | null;
  loading: boolean;
  fetchNotes: () => Promise<void>;
  addNote: (title: string, content: string) => Promise<void>;
  updateNote: (id: string, title: string, content: string) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  shareNote: (id: string) => Promise<void>;
  setSelected: (note: Note | null) => void;
}

const useNoteStore = create<NoteStore>((set, get) => ({
  notes: [],
  selected: null,
  error: null,
  loading: false,

  fetchNotes: async () => {
    set({ loading: true, error: null });
    try {
      const data = await noteApi.fetchNotes();
      set({ notes: data });
    } catch (err: any) {
      set({ error: err.message });
    } finally {
      set({ loading: false });
    }
  },

  addNote: async (title, content) => {
    try {
      const note = await noteApi.createNote(title, content);
      set({ notes: [note, ...get().notes] });
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  updateNote: async (id, title, content) => {
    try {
      const updated = await noteApi.updateNote(id, title, content);
      set({
        notes: get().notes.map((n) => (n.id === id ? updated : n)),
      });
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  deleteNote: async (id) => {
    try {
      await noteApi.deleteNote(id);
      set({ notes: get().notes.filter((n) => n.id !== id) });
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  shareNote: async (id) => {
    try {
      const link = await noteApi.generateShareLink(id);
      alert(`Shareable link: ${link}`);
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  setSelected: (note) => set({ selected: note }),
}));

export default useNoteStore;
