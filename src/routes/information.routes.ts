import { Router } from "express"
import { createInformationController } from "../controllers/info.controller";

const router = Router();

router.post("/", createInformationController);

export default router;