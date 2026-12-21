import { Router } from "express";
import { overview, listUsers, listAppointments, updateAppointment, createAstrologer } from "../controllers/adminController.js";
import { profile, updateProfile } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";
import { requireRole } from "../middleware/roles.js";
import { listAstrologerApplications, reviewAstrologerApplication, getAstrologerApplication } from "../controllers/adminAstrologerController.js";

const r = Router();
r.use(protect, requireRole("admin"));

// Dashboard statistics and management endpoints
r.get("/overview", overview);
r.get("/users", listUsers);
r.get("/appointments", listAppointments);
r.patch("/appointments/:id", updateAppointment);

// Admin profile
r.get("/profile", profile);
r.patch("/profile", updateProfile);

// Astrologer applications
r.get("/astrologers", listAstrologerApplications);
r.post("/astrologers", createAstrologer);
r.get("/astrologers/:id", getAstrologerApplication);
r.patch("/astrologers/:id/approval", reviewAstrologerApplication);

export default r;
