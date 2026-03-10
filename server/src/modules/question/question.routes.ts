import { Router } from "express";
import { protect } from "../../middleware/auth.middleware";
import { getQuestion, questionCreate } from "./question.controller";

const router = Router();
router.get("/all-question", protect, getQuestion);
router.post("/create-question", protect, questionCreate);
// router.get("/:section", protect, getQuestionBySection);

export default router;
