import { Request } from "express";

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  role: "user" | "admin";
}

export interface Note {
  id: string;
  userId: string; // owner
  title: string;
  content: string;
  sharedToken?: string;
}

export interface AuthRequest<
  Params = {},
  ResBody = any,
  ReqBody = any,
  ReqQuery = any
> extends Request<Params, ResBody, ReqBody, ReqQuery> {
  user?: User;
}
