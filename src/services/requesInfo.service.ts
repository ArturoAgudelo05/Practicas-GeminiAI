import prisma from "../lib/prisma";
import { gemini } from "../lib/gemini";

export async function requestInfoService(requested:string) {
    try{
        if ( !requested || typeof requested !== 'string'){
            throw new TypeError("requested tiene que ser un string no vacio")
        }

        const search = await prisma.info.findMany({
            where: {
                information: {
                    contains: requested,
                    mode: "insensitive",
                }
            },
            take: 10,
        })

        const contexto = search.map(s => s.information).join("\n")

        const proptSistema = `
            Eres un asistente que responde SOLO basándote en la información dada de la base de datos.
            Información de la DB:
            ${contexto || "No hay datos en la base de datos."}

            Pregunta del usuario: "${requested}"

            Responde de forma clara y breve.
            `
        const respuesta = await gemini.models.generateContent({
            model: "gemini-1.5-flash",
            contents: proptSistema,
        })

        return respuesta?.text ?? "No response";
    }catch(error){
        console.error("Error on requestInfoService: ", error)
        throw new Error("Internal Server Error")
    }
}