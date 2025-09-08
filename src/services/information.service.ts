import prisma from "../lib/prisma";

export async function createInformation(information:string){
    try{
        if(!information || typeof information !== 'string'){
            throw new TypeError("information tiene que ser un string no vacio")
        }
        const info = await prisma.info.create({
            data: { information }
        })

        return info;
    }catch(error){
        console.error("Error on createInformation: ", error);
        throw new Error("Internal Server Error");
    }
}