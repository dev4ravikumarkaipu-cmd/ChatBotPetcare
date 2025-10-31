import { PrismaClient } from "@prisma/client";
import logger from "src/common/dto/logger/winston-logger";

const prisma=new PrismaClient();

async function main(){
    const user=await prisma.user.upsert({
        where:{email:"dev4ravikumar.kaipu@gmail.com"},
        update:{},
        create:{
            email:"dev4ravikumar.kaipu@gmail.com",
            name:"Ravi Kumar",
            pets:{
                create:[
                    { name: "Mango", species: "dog", breed: "Labrador", weightKg: 6.5 },
                    { name: "Whiskers", species: "cat", breed: "Siamese", weightKg: 3.2 }
                ]
            }
        }
    });
    logger.info("Seeded user id:", user.id);
}

main().catch(e => { logger.error(e); process.exit(1); }).finally(() => prisma.$disconnect());