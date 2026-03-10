import { Router } from "express";
import { protect } from "../../middleware/auth.middleware";
import { adminOnly } from "../../middleware/role.middleware";
import { createExam, getActiveExam, getAllExam } from "./exam.controller";

const router = Router();
router.post("/create-exam", protect, adminOnly, createExam);
router.get("/all-exam", protect, getAllExam);
router.get("/active-exam", protect, getActiveExam);

export default router;