import express from "express";
import {
    createAppointment,
    getAllAppointments
} from "../controllers/appointmentController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createAppointment);

router.get("/", authMiddleware, getAllAppointments);

export default router;