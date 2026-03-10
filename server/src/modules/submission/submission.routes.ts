import { Router } from "express";
import { protect } from "../../middleware/auth.middleware";
import { saveAnswer } from "./submission.controller";

const router = Router();
router.post("/save-answer", protect, saveAnswer);

export default router;