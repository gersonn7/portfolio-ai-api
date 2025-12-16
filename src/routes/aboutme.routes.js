import express from "express";
import { questionMe } from "../controllers/aboutme.controller.js";

const router = express.Router();

router.post("/question", questionMe);

export default router;
