import { Router } from "express";
import { getAllUser, getCurrentUser, loginUser, registerUser } from "./auth.controller";
import { protect } from "../../middleware/auth.middleware";
import { adminOnly } from "../../middleware/role.middleware";

const router = Router();
router.post("/auth-register", protect, adminOnly, registerUser);
router.post("/auth-login", loginUser);
router.get("/auth-users", protect, getAllUser);

export default router;