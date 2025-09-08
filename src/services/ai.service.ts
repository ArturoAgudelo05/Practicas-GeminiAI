import { gemini } from "../lib/gemini";

export async function  askGemini(prompt:string):Promise<string>{
    if (!prompt || typeof prompt !== 'string'){
        throw new TypeError("propt debe ser un string no vacio");
    }

    const resp = await gemini.models.generateContent({
        model: "gemini-1.5-flash",
        contents: [{
            role: "user",
            parts: [{ text: prompt}]
        }]
    });

    return resp?.text ?? "No response";
}