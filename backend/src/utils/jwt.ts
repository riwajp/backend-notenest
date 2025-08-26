import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "supersecret";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "refreshsecret";
const RESET_SECRET = process.env.RESET_SECRET || "resetsecret";

export const generateToken = (userId: string) => {
  return jwt.sign({ userId }, SECRET, { expiresIn: "10s" });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, SECRET) as { userId: string };
};

export const generateRefreshToken = (userId: string) => {
  return jwt.sign({ userId }, REFRESH_SECRET, { expiresIn: "7d" });
};

export const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, REFRESH_SECRET) as { userId: string };
};

export const generateResetToken = (userId: string) => {
  return jwt.sign({ userId }, RESET_SECRET, { expiresIn: "15m" });
};

export const verifyResetToken = (token: string) => {
  return jwt.verify(token, RESET_SECRET) as { userId: string };
};
