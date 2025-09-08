import type { Request, Response } from "express"
import { askGemini } from "../services/ai.service";
import { aiPromptSchema } from "../schemas/ai.schema";

export async function handleAiPrompt(req: Request, res:Response) {
    try{
        const { prompt } = aiPromptSchema.parse(req.body);
        const result = await askGemini(prompt);

        res.status(200).json({text: result})
    }catch(error){
        console.log("Error on handleAiPrompt: ", error)
        res.status(400).json({error: error})
    }
}