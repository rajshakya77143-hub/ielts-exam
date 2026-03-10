import { Router } from "express";
import { protect } from "../../middleware/auth.middleware";
import { createTopic, getTopic } from "./topic.controller";
import upload from "../../middleware/upload.middleware";

const router = Router();
router.post("/create-topic", protect, upload.single("image"), createTopic);
router.get("/all-topic", protect, getTopic);

export default router;