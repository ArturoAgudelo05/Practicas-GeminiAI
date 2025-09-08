import { Router } from "express"
import { requestInfoController } from "../controllers/requestesInfo.controller"

const router = Router();

router.post("/", requestInfoController);

export default router