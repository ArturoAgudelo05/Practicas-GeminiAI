import type { Request, Response } from "express"
import { infoSchema } from "../schemas/info.schema";
import { createInformation } from "../services/information.service";

export async function createInformationController(req: Request, res: Response) {
    try {
        const { information } = infoSchema.parse(req.body);
        await createInformation(information)
        res.status(201).json({message: "Informacion agregada con exito"})
    } catch (error) {
        console.error("Error on createInformationController: ", error)
        res.status(400).json({error: error})
    }
}