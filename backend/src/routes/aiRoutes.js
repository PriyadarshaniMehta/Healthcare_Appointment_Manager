import express from "express";
import { symptomAnalysis } from "../controllers/aiController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/symptoms",
    authMiddleware,
    symptomAnalysis
);

export default router;