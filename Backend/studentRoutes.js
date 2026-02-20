import express from "express";
import { validateStudent } from "./studentController.js";

const router = express.Router();

router.post("/validate", validateStudent);

export default router;
