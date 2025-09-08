import type { Request, Response } from "express"
import { askInformationSchema } from "../schemas/ai.schema";
import { requestInfoService } from "../services/requesInfo.service";

export async function requestInfoController(req: Request, res: Response) {
    try {
        const { requested } = askInformationSchema.parse(req.body);
        const reply = await requestInfoService(requested);

        res.status(200).json({text: reply})
    } catch (error) {
        console.error("Error on requestInfoController: ", error)
        res.status(400).json({error: error})
    }
}