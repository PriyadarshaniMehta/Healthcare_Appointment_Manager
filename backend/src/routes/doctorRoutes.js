import express from "express";
import {addDoctor,getDoctors} from "../controllers/doctorController.js";
import authMiddleware from "../middleware/authMiddleware.js";

import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getDoctors);


router.post(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN"),
  addDoctor
);

export default router;