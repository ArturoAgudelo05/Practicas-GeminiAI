import prisma from "../lib/prisma";
import { gemini } from "../lib/gemini";

export async function processChatMessage(message: string) {
  try {
    if (!message || typeof message !== "string") {
      throw new TypeError("message debe ser un string no vacio");
    }
    await prisma.message.create({
      data: { role: "USER", content: message },
    });

    const historial = await prisma.message.findMany({
      orderBy: { createdAt: "asc" },
      take: 5,
    });

    const contents = historial.map((m) => ({
      role: m.role === "USER" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    contents.push({ role: "user", parts: [{ text: message }] });

    const respuesta = await gemini.models.generateContent({
      model: "gemini-1.5-flash",
      contents,
    });

    const reply = respuesta?.text ?? "No response";

    await prisma.message.create({
      data: { role: "ASSISTANT", content: reply },
    });

    return reply;

  } catch (error) {
    console.error("Error on processChatMessage: ", error);
    throw new Error("Internal Server Error");
  }
}
