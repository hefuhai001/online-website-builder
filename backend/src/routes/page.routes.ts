import { Router } from "express";
import {
  createPageHandler,
  deletePageHandler,
  getPageHandler,
  listPagesHandler,
  updatePageHandler,
} from "../controllers/page.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router();

router.use(authMiddleware);

router.post("/", createPageHandler);
router.get("/", listPagesHandler);
router.get("/:id", getPageHandler);
router.put("/:id", updatePageHandler);
router.delete("/:id", deletePageHandler);

export default router;
