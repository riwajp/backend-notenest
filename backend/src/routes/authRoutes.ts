import { Router, Request, Response } from "express";
import * as authController from "../controllers/authController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { db } from "../db";
import { verifyRefreshToken, generateToken } from "../utils/jwt";

const router = Router();

router.post("/signup", authController.signup);
router.post("/login", authController.login);

router.post("/refresh", (req: Request, res: Response) => {
  console.log("Here=====================");
  const { token } = req.body;
  try {
    const decoded = verifyRefreshToken(token);
    const valid = db.refreshTokens.find((rt) => rt.token === token);
    if (!valid) throw new Error("Invalid refresh token");

    const accessToken = generateToken(decoded.userId);
    res.json({ token: accessToken });
  } catch {
    res.status(401).json({ error: "Invalid refresh token" });
  }
});

router.post("/logout", (req: Request, res: Response) => {
  const { token } = req.body;
  db.refreshTokens = db.refreshTokens.filter((rt) => rt.token !== token);
  res.json({ message: "Logged out" });
});

router.get("/verify", authMiddleware, (req: Request, res: Response) => {
  res.json({ valid: true });
});

export default router;
