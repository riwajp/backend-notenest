import { Router } from "express";
import * as noteController from "../controllers/noteController";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.use(authMiddleware);

router.get("/", noteController.getNotes);
router.post("/", noteController.createNote);
router.put("/:id", noteController.updateNote);
router.delete("/:id", noteController.deleteNote);
router.post("/:id/share", noteController.generateShareLink);
router.get("/shared/:token", noteController.viewSharedNote);

export default router;
