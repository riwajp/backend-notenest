import express from "express";
import { db } from "../db";
import sendMail from "../services/emailService";
import bcrypt from "bcryptjs";
import { generateResetToken, verifyResetToken } from "../utils/jwt";

const router = express.Router();

router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;
  const user = db.users.find((u) => u.email === email);
  if (!user) return res.status(400).json({ error: "No user with that email" });

  const token = generateResetToken(user.id);
  await sendMail(
    user.email,
    "Reset your password",
    `Click here: http://localhost:5173/reset-password/${token}`
  );
  res.json({ message: "Password reset email sent" });
});

router.post("/reset-password", async (req, res) => {
  const { token, password } = req.body;
  try {
    const decoded = verifyResetToken(token);
    const user = db.users.find((u) => u.id === decoded.userId);
    if (!user) throw new Error();

    user.passwordHash = await bcrypt.hash(password, 10);
    res.json({ message: "Password reset successful" });
  } catch {
    res.status(400).json({ error: "Invalid or expired reset link" });
  }
});

export default router;
