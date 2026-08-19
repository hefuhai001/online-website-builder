import { Router } from "express";
import { publicPageHandler } from "../controllers/public.controller.js";

const router = Router();

router.get("/:slug", publicPageHandler);

export default router;
