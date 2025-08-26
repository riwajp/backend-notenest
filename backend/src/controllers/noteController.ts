import { Response } from "express";
import * as noteService from "../services/noteService";
import { AuthRequest } from "../types";

export const createNote = (req: AuthRequest, res: Response) => {
  const { title, content } = req.body;
  const note = noteService.createNote(req.user!.id, title, content);
  res.json(note);
};

export const getNotes = (req: AuthRequest, res: Response) => {
  res.json(noteService.getNotes(req.user!.id));
};

export const updateNote = (req: AuthRequest<{ id: string }>, res: Response) => {
  const { title, content } = req.body;
  const note = noteService.updateNote(
    req.user!.id,
    req.params.id,
    title,
    content
  );
  res.json(note);
};

export const deleteNote = (req: AuthRequest<{ id: string }>, res: Response) => {
  const result = noteService.deleteNote(req.user!.id, req.params.id);
  res.json(result);
};

// Share endpoints
export const generateShareLink = (
  req: AuthRequest<{ id: string }>,
  res: Response
) => {
  const token = noteService.generateShareLink(req.user!.id, req.params.id);
  res.json({ shareLink: `http://localhost:5173/shared/${token}` });
};

export const viewSharedNote = (
  req: AuthRequest<{ token: string }>,
  res: Response
) => {
  const note = noteService.getNoteByShareToken(req.params.token);
  res.json({
    title: note.title,
    content: note.content,
    editAccess: note.userId === req.user?.id,
  });
};
