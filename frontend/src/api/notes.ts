import { type Note } from "../types";
import useAuthStore from "../stores/authStore";
import { fetchWithAuth } from "./fetchWithAuth";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

const getAuthHeader = () => {
  const token = useAuthStore.getState().token;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const fetchNotes = async (): Promise<Note[]> => {
  const res = await fetchWithAuth(`${API_BASE}/notes`, {
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    } as HeadersInit,
  });
  if (!res.ok)
    throw new Error((await res.json()).error || "Failed to fetch notes");
  return res.json();
};

export const createNote = async (
  title: string,
  content: string
): Promise<Note> => {
  const res = await fetchWithAuth(`${API_BASE}/notes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    } as HeadersInit,
    body: JSON.stringify({ title, content }),
  });
  if (!res.ok)
    throw new Error((await res.json()).error || "Failed to create note");
  return res.json();
};

export const updateNote = async (
  id: string,
  title: string,
  content: string
): Promise<Note> => {
  const res = await fetchWithAuth(`${API_BASE}/notes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    } as HeadersInit,
    body: JSON.stringify({ title, content }),
  });
  if (!res.ok)
    throw new Error((await res.json()).error || "Failed to update note");
  return res.json();
};

export const deleteNote = async (id: string): Promise<{ message: string }> => {
  const res = await fetchWithAuth(`${API_BASE}/notes/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    } as HeadersInit,
  });
  if (!res.ok)
    throw new Error((await res.json()).error || "Failed to delete note");
  return res.json();
};

export const generateShareLink = async (
  id: string,
  readOnly = true
): Promise<string> => {
  const res = await fetchWithAuth(`${API_BASE}/notes/${id}/share`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    } as HeadersInit,
    body: JSON.stringify({ readOnly }),
  });
  if (!res.ok)
    throw new Error(
      (await res.json()).error || "Failed to generate share link"
    );
  const data = await res.json();
  return data.shareLink;
};

// Public endpoint for shared notes
export const fetchSharedNote = async (
  token: string
): Promise<{ title: string; content: string; editAccess: boolean }> => {
  const res = await fetchWithAuth(`${API_BASE}/notes/shared/${token}`);
  if (!res.ok)
    throw new Error((await res.json()).error || "Failed to fetch shared note");
  return res.json();
};
