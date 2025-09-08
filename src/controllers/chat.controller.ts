import type { Request, Response } from "express";
import { chatMessageSchema } from "../schemas/ai.schema";
import { processChatMessage } from "../services/chat.service";

export async function handleChatMessage(req: Request, res: Response) {
    try {
        const { message } = chatMessageSchema.parse(req.body)
        const reply = await processChatMessage(message)

        res.status(200).json({text: reply})
    } catch (error) {
        console.error("Error on handleChatMessage: ", error);
        res.status(400).json({error: error})
    }
    
}