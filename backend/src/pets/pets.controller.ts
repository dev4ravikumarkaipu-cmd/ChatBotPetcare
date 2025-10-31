import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { PetsService } from "./pets.service";

@Controller('api/pets')
export class PetsController{
    constructor(private petsService:PetsService) {}


    @Get()
    async list(@Query("userId") userId?:number){
        const uid=Number(userId || 1);
        const pets=await this.petsService.listPets(uid);
        return {pets}

    }

    @Post()
    async create(@Body() body:any){
        const {userId,name,species}=body;
        if (!userId || !name || !species) {
      return { error: "userId, name, species required" };
    }
    const pet=await this.petsService.createPet(body);
    return {pet}
    }

}