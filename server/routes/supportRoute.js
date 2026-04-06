import express from "express";
import { createIssue } from "../controllers/supportController.js";
import upload from "../configs/multer.js";
import authUser from "../middlewares/authUser.js";

const router = express.Router();

router.post("/create", authUser, upload.single("image"), createIssue);

export default router;
