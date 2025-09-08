import { z } from "zod"

export const infoSchema = z.object({
    information: z.string().min(1, "Information is required"),
})