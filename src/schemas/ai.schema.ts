import { z } from "zod"

export const aiPromptSchema = z.object({
    prompt: z.string().min(1, "Prompt is required")
})

export const chatMessageSchema = z.object({
    message: z.string().min(1, "Message is required")
})

export const askInformationSchema = z.object({
    requested: z.string().min(1, "Request is required")
})