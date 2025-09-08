import { Router } from "express"
import { handleAiPrompt } from "../controllers/ai.controller";

const router = Router();

router.post("/", handleAiPrompt);

export default router;