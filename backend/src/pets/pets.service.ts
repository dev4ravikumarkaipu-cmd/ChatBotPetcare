import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma.service";



@Injectable()
export class PetsService{
        constructor(private prisma:PrismaService) {};

        async listPets(userId=1){
            return this.prisma.pet.findMany({
                where:{ownerId:userId}
            })
        }

        // src/pets/pets.service.ts
async createPet(data: { userId: number; name: string; species: string; breed?: string; weightKg?: number; birthDate?: string }) {
  // Ensure user exists
  let user = await this.prisma.user.findUnique({ where: { id: data.userId } });
  if (!user) {
    user = await this.prisma.user.create({
      data: {
        id: data.userId,
        name: `User${data.userId}`,
        email: `user${data.userId}@demo.com`
      }
    });
  }

  return this.prisma.pet.create({
    data: {
      name: data.name,
      species: data.species,
      breed: data.breed,
      weightKg: data.weightKg,
      birthDate: data.birthDate ? new Date(data.birthDate) : undefined,
      ownerId: user.id
    }
  });
}


}